#!/usr/bin/env python3
"""
우연 (Uyeon) - 한·일 1:1 랜덤 매칭 실시간 채팅 서버 + 관리자 모더레이션(/admin)
Python 3 표준 라이브러리만 사용하는 비동기 HTTP + RFC 6455 WebSocket 서버입니다.
"""

import asyncio
import base64
import hashlib
import hmac
import json
import mimetypes
import os
import re
import secrets
import signal
import struct
import time
import uuid
from pathlib import Path
from typing import Dict, List, Optional, Set, Tuple
from urllib.parse import parse_qs, urlparse

HOST = os.environ.get("HOST", "0.0.0.0")
PORT = int(os.environ.get("PORT", "8765"))
BASE_DIR = Path(__file__).parent
PUBLIC_DIR = BASE_DIR / "public"
ADMIN_UI_PATH = BASE_DIR / "admin.html"

# 비공개 모더레이션 저장소 (public/ 외부 — 일반 HTTP로 절대 접근 불가)
MOD_DIR = BASE_DIR / "private_moderation"
PHOTOS_DIR = MOD_DIR / "photos"
PHOTOS_INDEX = MOD_DIR / "photos.json"
REPORTS_LOG = MOD_DIR / "reports.jsonl"
BANS_FILE = MOD_DIR / "bans.json"
ADMIN_PW_FILE = MOD_DIR / ".admin_password"

PHOTO_RETENTION_HOURS = int(os.environ.get("PHOTO_RETENTION_HOURS", "72"))
MAX_STORED_PHOTOS = int(os.environ.get("MAX_STORED_PHOTOS", "500"))
# all: 모든 전송 사진 임시 보관 / reported_only: 신고 시에만 보관
SAVE_PHOTOS_MODE = os.environ.get("SAVE_PHOTOS_MODE", "all").strip().lower()

WS_GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"
MAX_FRAME_SIZE = 4 * 1024 * 1024
MAX_HTTP_BODY = 64 * 1024
MAX_TEXT_LENGTH = 2000
MAX_NICKNAME_LENGTH = 16
MAX_IMAGE_DATA_URL_LEN = 3_500_000
MAX_AUDIO_DATA_URL_LEN = 2_000_000  # 최대 30초 음성 (~1.5MB 바이너리 여유)
IMAGE_DATA_URL_RE = re.compile(
    r"^data:image/(png|jpeg|jpg|webp|gif);base64,([A-Za-z0-9+/=]+)$"
)
AUDIO_DATA_URL_RE = re.compile(
    r"^data:audio/(webm|mp4|ogg|mpeg|wav|x-m4a)(?:;[a-zA-Z0-9=,._-]+)*;base64,([A-Za-z0-9+/=]+)$"
)

AUTO_BAN_REPORT_THRESHOLD = 3
AUTO_BAN_WINDOW_SEC = 3600
AUTO_BAN_DURATION_SEC = 1800

SUPPORTED_LANGS = {"ko", "ja"}
VALID_REPORT_REASONS = {"spam", "abuse", "nsfw", "other"}

MIME_OVERRIDES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".ico": "image/x-icon",
    ".json": "application/json; charset=utf-8",
}


class WebSocketClosed(Exception):
    pass


class WebSocketProtocolError(Exception):
    pass


def hash_ip(ip: str) -> str:
    return hashlib.sha256(f"uyeon-ip:{ip}".encode("utf-8")).hexdigest()[:16]


def ensure_moderation_dirs() -> str:
    """비공개 디렉터리를 생성하고 관리자 비밀번호를 로드/초기화합니다."""
    MOD_DIR.mkdir(parents=True, exist_ok=True)
    PHOTOS_DIR.mkdir(parents=True, exist_ok=True)
    try:
        os.chmod(MOD_DIR, 0o700)
        os.chmod(PHOTOS_DIR, 0o700)
    except OSError:
        pass

    env_pw = os.environ.get("ADMIN_PASSWORD", "").strip()
    if env_pw:
        return env_pw

    if ADMIN_PW_FILE.is_file():
        saved = ADMIN_PW_FILE.read_text(encoding="utf-8").strip()
        if saved:
            return saved

    generated = secrets.token_urlsafe(12)
    ADMIN_PW_FILE.write_text(generated + "\n", encoding="utf-8")
    try:
        os.chmod(ADMIN_PW_FILE, 0o600)
    except OSError:
        pass
    return generated


class ModerationStore:
    """비공개 사진, 신고 내역, 영구/임시 IP 차단 목록을 관리합니다."""

    def __init__(self, admin_password: str) -> None:
        self.admin_password = admin_password
        self.session_secret = secrets.token_bytes(32)
        self.sessions: Dict[str, float] = {}  # token -> expires_at
        self.photos: List[dict] = self._load_json(PHOTOS_INDEX, [])
        # ip_hash -> {"until": 0 (영구) or unix_ts, "reason": str, "createdAt": int}
        self.bans: Dict[str, dict] = self._load_json(BANS_FILE, {})
        self.cleanup_expired_photos()

    @staticmethod
    def _load_json(path: Path, default):
        if not path.is_file():
            return default
        try:
            return json.loads(path.read_text(encoding="utf-8"))
        except Exception:
            return default

    @staticmethod
    def _save_json(path: Path, data) -> None:
        tmp = path.with_suffix(".tmp")
        tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        tmp.replace(path)

    # ---- 관리자 세션 인증 ----
    def verify_password(self, candidate: str) -> bool:
        return hmac.compare_digest(candidate.encode("utf-8"), self.admin_password.encode("utf-8"))

    def create_session(self) -> str:
        token = secrets.token_urlsafe(32)
        self.sessions[token] = time.time() + 12 * 3600  # 12시간 유효
        return token

    def validate_session(self, cookie_header: str) -> bool:
        if not cookie_header:
            return False
        token = None
        for part in cookie_header.split(";"):
            k, _, v = part.strip().partition("=")
            if k == "uyeon_admin_session":
                token = v.strip()
                break
        if not token:
            return False
        exp = self.sessions.get(token)
        if not exp:
            return False
        if time.time() > exp:
            self.sessions.pop(token, None)
            return False
        return True

    def revoke_session(self, cookie_header: str) -> None:
        for part in cookie_header.split(";"):
            k, _, v = part.strip().partition("=")
            if k == "uyeon_admin_session":
                self.sessions.pop(v.strip(), None)

    # ---- 차단(Ban) 관리 ----
    def is_banned(self, ip_hash: str) -> Tuple[bool, Optional[int]]:
        """(차단여부, 남은초 [None이면 영구차단]) 반환."""
        entry = self.bans.get(ip_hash)
        if not entry:
            return False, 0
        until = entry.get("until", 0)
        if until == 0:
            return True, None  # 영구 차단
        remaining = int(until - time.time())
        if remaining <= 0:
            self.bans.pop(ip_hash, None)
            self._save_json(BANS_FILE, self.bans)
            return False, 0
        return True, remaining

    def ban_ip(self, ip_hash: str, duration_sec: int = 0, reason: str = "관리자 차단") -> None:
        """duration_sec=0 이면 영구 차단, 양수면 임시 차단."""
        now = int(time.time())
        until = 0 if duration_sec <= 0 else now + duration_sec
        self.bans[ip_hash] = {
            "until": until,
            "reason": reason[:160],
            "createdAt": now,
        }
        self._save_json(BANS_FILE, self.bans)

    def unban_ip(self, ip_hash: str) -> bool:
        if ip_hash in self.bans:
            self.bans.pop(ip_hash, None)
            self._save_json(BANS_FILE, self.bans)
            return True
        return False

    def list_bans(self) -> List[dict]:
        now = time.time()
        changed = False
        result: List[dict] = []
        for ip_hash, info in list(self.bans.items()):
            until = info.get("until", 0)
            if until != 0 and until <= now:
                self.bans.pop(ip_hash, None)
                changed = True
                continue
            result.append(
                {
                    "ipHash": ip_hash,
                    "permanent": until == 0,
                    "until": until,
                    "remainingSec": None if until == 0 else max(0, int(until - now)),
                    "reason": info.get("reason", ""),
                    "createdAt": info.get("createdAt", 0),
                }
            )
        if changed:
            self._save_json(BANS_FILE, self.bans)
        result.sort(key=lambda x: x["createdAt"], reverse=True)
        return result

    # ---- 비공개 사진 보관 ----
    def save_photo(
        self,
        data_url: str,
        room_id: str,
        space: str,
        sender_ip_hash: str,
        sender_nick: str,
        caption: str = "",
    ) -> Optional[dict]:
        match = IMAGE_DATA_URL_RE.match(data_url)
        if not match:
            return None
        fmt, b64_body = match.group(1), match.group(2)
        ext = "jpg" if fmt in ("jpeg", "jpg") else fmt
        try:
            raw = base64.b64decode(b64_body, validate=True)
        except Exception:
            return None

        photo_id = uuid.uuid4().hex[:14]
        filename = f"{int(time.time())}_{photo_id}.{ext}"
        file_path = PHOTOS_DIR / filename
        file_path.write_bytes(raw)
        try:
            os.chmod(file_path, 0o600)
        except OSError:
            pass

        entry = {
            "id": photo_id,
            "filename": filename,
            "roomId": room_id or "",
            "space": space or "public",
            "senderIpHash": sender_ip_hash,
            "senderNick": sender_nick[:24],
            "caption": (caption or "")[:120],
            "size": len(raw),
            "ts": int(time.time()),
            "reported": False,
        }
        self.photos.insert(0, entry)

        # 최대 보관 개수 초과 시 가장 오래된 파일부터 정리
        while len(self.photos) > MAX_STORED_PHOTOS:
            oldest = self.photos.pop()
            self._unlink_photo_file(oldest.get("filename", ""))

        self._save_json(PHOTOS_INDEX, self.photos)
        return entry

    def mark_room_reported(self, room_id: Optional[str], target_ip_hash: Optional[str]) -> None:
        changed = False
        for item in self.photos:
            if (room_id and item.get("roomId") == room_id) or (
                target_ip_hash and item.get("senderIpHash") == target_ip_hash
            ):
                if not item.get("reported"):
                    item["reported"] = True
                    changed = True
        if changed:
            self._save_json(PHOTOS_INDEX, self.photos)

    def delete_photo(self, photo_id: str) -> bool:
        for idx, item in enumerate(self.photos):
            if item.get("id") == photo_id:
                removed = self.photos.pop(idx)
                self._unlink_photo_file(removed.get("filename", ""))
                self._save_json(PHOTOS_INDEX, self.photos)
                return True
        return False

    def get_photo_path(self, photo_id: str) -> Optional[Path]:
        for item in self.photos:
            if item.get("id") == photo_id:
                p = (PHOTOS_DIR / item["filename"]).resolve()
                if str(p).startswith(str(PHOTOS_DIR.resolve())) and p.is_file():
                    return p
        return None

    def cleanup_expired_photos(self) -> int:
        if PHOTO_RETENTION_HOURS <= 0:
            return 0
        cutoff = time.time() - PHOTO_RETENTION_HOURS * 3600
        kept: List[dict] = []
        removed_count = 0
        for item in self.photos:
            if item.get("ts", 0) < cutoff:
                self._unlink_photo_file(item.get("filename", ""))
                removed_count += 1
            else:
                kept.append(item)
        if removed_count:
            self.photos = kept
            self._save_json(PHOTOS_INDEX, self.photos)
        return removed_count

    @staticmethod
    def _unlink_photo_file(filename: str) -> None:
        if not filename:
            return
        try:
            p = (PHOTOS_DIR / filename).resolve()
            if str(p).startswith(str(PHOTOS_DIR.resolve())) and p.is_file():
                p.unlink()
        except OSError:
            pass

    # ---- 신고 내역 ----
    def append_report(self, record: dict) -> None:
        try:
            with REPORTS_LOG.open("a", encoding="utf-8") as f:
                f.write(json.dumps(record, ensure_ascii=False) + "\n")
        except OSError:
            pass

    def list_reports(self, limit: int = 100) -> List[dict]:
        if not REPORTS_LOG.is_file():
            return []
        items: List[dict] = []
        try:
            lines = REPORTS_LOG.read_text(encoding="utf-8").splitlines()
            for line in reversed(lines[-limit:]):
                if not line.strip():
                    continue
                try:
                    items.append(json.loads(line))
                except json.JSONDecodeError:
                    continue
        except OSError:
            return []
        return items


class Client:
    def __init__(
        self,
        client_id: str,
        space: str,
        lang: str,
        ip_hash: str,
        reader: asyncio.StreamReader,
        writer: asyncio.StreamWriter,
    ):
        self.id = client_id
        self.space = space
        self.lang = lang if lang in SUPPORTED_LANGS else "ko"
        self.match_pref = "same"
        self.ip_hash = ip_hash
        self.reader = reader
        self.writer = writer
        self.nickname = "낯선이" if self.lang == "ko" else "だれか"
        self.state = "idle"
        self.partner_id: Optional[str] = None
        self.last_partner_id: Optional[str] = None
        self.last_partner_ip_hash: Optional[str] = None
        self.last_room_id: Optional[str] = None
        self.room_id: Optional[str] = None
        self.blocked_client_ids: Set[str] = set()
        self.blocked_ip_hashes: Set[str] = set()
        self.closed = False
        self.last_pong = time.monotonic()
        self.msg_timestamps: List[float] = []
        self._write_lock = asyncio.Lock()

    async def send_frame(self, opcode: int, payload: bytes = b"") -> None:
        if self.closed:
            return
        header = bytearray()
        header.append(0x80 | (opcode & 0x0F))
        length = len(payload)
        if length < 126:
            header.append(length)
        elif length < 65536:
            header.append(126)
            header.extend(struct.pack("!H", length))
        else:
            header.append(127)
            header.extend(struct.pack("!Q", length))

        try:
            async with self._write_lock:
                if self.closed:
                    return
                self.writer.write(bytes(header) + payload)
                await self.writer.drain()
        except (ConnectionError, BrokenPipeError, OSError, asyncio.CancelledError):
            self.closed = True

    async def send_json(self, data: dict) -> None:
        raw = json.dumps(data, ensure_ascii=False).encode("utf-8")
        await self.send_frame(0x1, raw)

    async def send_ping(self) -> None:
        await self.send_frame(0x9, b"ping")

    async def send_pong(self, payload: bytes) -> None:
        await self.send_frame(0xA, payload[:125])

    async def close(self, code: int = 1000, reason: str = "") -> None:
        if self.closed:
            return
        try:
            payload = struct.pack("!H", code) + reason.encode("utf-8")[:120]
            await self.send_frame(0x8, payload)
        except Exception:
            pass
        self.closed = True
        try:
            self.writer.close()
            await self.writer.wait_closed()
        except Exception:
            pass

    def allow_message(self) -> bool:
        now = time.monotonic()
        self.msg_timestamps = [t for t in self.msg_timestamps if now - t < 5.0]
        if len(self.msg_timestamps) >= 12:
            return False
        self.msg_timestamps.append(now)
        return True


class ChatServer:
    def __init__(self, store: ModerationStore) -> None:
        self.store = store
        self.clients: Dict[str, Client] = {}
        self.waiting_queues: Dict[str, List[str]] = {}
        self.reports_by_ip: Dict[str, List[Tuple[float, str]]] = {}

    @staticmethod
    def _sanitize_space(raw: Optional[str]) -> str:
        if not raw:
            return "public"
        cleaned = re.sub(r"[^a-zA-Z0-9가-힣ぁ-んァ-ヶ一-龯_-]", "", raw.strip())[:24]
        return cleaned or "public"

    @staticmethod
    def _sanitize_lang(raw: Optional[str]) -> str:
        if raw and raw.lower().startswith("ja"):
            return "ja"
        return "ko"

    def get_stats(self, space: str = "public") -> dict:
        space_clients = [c for c in self.clients.values() if c.space == space and not c.closed]
        queue = self.waiting_queues.get(space, [])
        online = len(space_clients)
        waiting = len([cid for cid in queue if cid in self.clients and not self.clients[cid].closed])
        chatting = sum(1 for c in space_clients if c.state == "chatting")
        return {
            "space": space,
            "online": online,
            "waiting": waiting,
            "chatting": chatting,
        }

    async def broadcast_stats(self, space: str = "public") -> None:
        stats = self.get_stats(space)
        payload = {"type": "stats", **stats}
        dead: List[str] = []
        for cid, client in list(self.clients.items()):
            if client.space != space:
                continue
            if client.closed:
                dead.append(cid)
                continue
            await client.send_json(payload)
        for cid in dead:
            await self.cleanup_client(cid)

    def _remove_from_queue(self, client: Client) -> None:
        queue = self.waiting_queues.get(client.space)
        if not queue:
            return
        try:
            queue.remove(client.id)
        except ValueError:
            pass
        if not queue:
            self.waiting_queues.pop(client.space, None)

    @staticmethod
    def _is_blocked_pair(a: Client, b: Client) -> bool:
        if b.id in a.blocked_client_ids or a.id in b.blocked_client_ids:
            return True
        if a.ip_hash != b.ip_hash:
            if b.ip_hash in a.blocked_ip_hashes or a.ip_hash in b.blocked_ip_hashes:
                return True
        return False

    @staticmethod
    def _is_language_compatible(a: Client, b: Client) -> bool:
        a_ok = a.match_pref == "any" or a.lang == b.lang
        b_ok = b.match_pref == "any" or b.lang == a.lang
        return a_ok and b_ok

    def _format_ban_message(self, lang: str, remaining: Optional[int]) -> str:
        if remaining is None:
            return (
                "운영 정책 위반으로 서비스 이용이 제한되었습니다."
                if lang == "ko"
                else "利用規約違反によりサービスのご利用が制限されています。"
            )
        mins = max(1, (remaining + 59) // 60)
        return (
            f"신고 누적 또는 운영 제재로 약 {mins}분간 이용이 제한되었습니다."
            if lang == "ko"
            else f"通報または運営制限により、約{mins}分間ご利用が制限されています。"
        )

    async def kick_banned_ip(self, ip_hash: str) -> int:
        """관리자가 특정 IP를 차단했을 때 현재 접속 중인 해당 세션을 즉시 종료합니다."""
        kicked = 0
        for cid, client in list(self.clients.items()):
            if client.ip_hash == ip_hash:
                kicked += 1
                self._remove_from_queue(client)
                if client.partner_id:
                    await self.leave_room(client, notify_self=False, broadcast=True)
                await client.send_json(
                    {
                        "type": "error",
                        "code": "banned",
                        "message": self._format_ban_message(client.lang, None),
                    }
                )
                await self.cleanup_client(cid)
        return kicked

    async def join_queue(
        self,
        client: Client,
        nickname: Optional[str] = None,
        lang: Optional[str] = None,
        match_pref: Optional[str] = None,
    ) -> None:
        banned, remaining = self.store.is_banned(client.ip_hash)
        if banned:
            await client.send_json(
                {
                    "type": "error",
                    "code": "banned",
                    "message": self._format_ban_message(client.lang, remaining),
                }
            )
            return

        if lang is not None:
            client.lang = self._sanitize_lang(lang)
        if match_pref in ("same", "any"):
            client.match_pref = match_pref
        if nickname is not None:
            client.nickname = self._sanitize_nickname(nickname, client.lang)

        if client.state == "chatting":
            await self.leave_room(client, notify_self=False, broadcast=False)

        self._remove_from_queue(client)
        client.state = "waiting"

        partner = self._pick_partner(client)
        if partner is not None:
            self._remove_from_queue(partner)
            room_id = uuid.uuid4().hex[:10]

            client.state = "chatting"
            client.partner_id = partner.id
            client.last_partner_id = partner.id
            client.last_partner_ip_hash = partner.ip_hash
            client.room_id = room_id
            client.last_room_id = room_id

            partner.state = "chatting"
            partner.partner_id = client.id
            partner.last_partner_id = client.id
            partner.last_partner_ip_hash = client.ip_hash
            partner.room_id = room_id
            partner.last_room_id = room_id

            now_ms = int(time.time() * 1000)
            await asyncio.gather(
                client.send_json(
                    {
                        "type": "matched",
                        "roomId": room_id,
                        "partner": {"nickname": partner.nickname, "lang": partner.lang},
                        "timestamp": now_ms,
                    }
                ),
                partner.send_json(
                    {
                        "type": "matched",
                        "roomId": room_id,
                        "partner": {"nickname": client.nickname, "lang": client.lang},
                        "timestamp": now_ms,
                    }
                ),
            )
        else:
            self.waiting_queues.setdefault(client.space, []).append(client.id)
            await client.send_json({"type": "waiting"})

        await self.broadcast_stats(client.space)

    def _pick_partner(self, client: Client) -> Optional[Client]:
        raw_queue = self.waiting_queues.get(client.space, [])
        valid_ids = [
            cid
            for cid in raw_queue
            if cid != client.id
            and cid in self.clients
            and not self.clients[cid].closed
            and self.clients[cid].space == client.space
            and self.clients[cid].state == "waiting"
        ]
        if valid_ids:
            self.waiting_queues[client.space] = valid_ids
        else:
            self.waiting_queues.pop(client.space, None)
            return None

        compatible: List[Client] = []
        for cid in valid_ids:
            cand = self.clients[cid]
            if self._is_blocked_pair(client, cand):
                continue
            if not self._is_language_compatible(client, cand):
                continue
            compatible.append(cand)

        if not compatible:
            return None

        if len(compatible) > 1 and client.last_partner_id:
            for cand in compatible:
                if cand.id != client.last_partner_id:
                    return cand

        return compatible[0]

    async def cancel_search(self, client: Client) -> None:
        self._remove_from_queue(client)
        if client.state == "waiting":
            client.state = "idle"
            await client.send_json({"type": "idle"})
            await self.broadcast_stats(client.space)

    async def leave_room(
        self, client: Client, notify_self: bool = True, broadcast: bool = True
    ) -> None:
        partner_id = client.partner_id
        client.partner_id = None
        client.room_id = None
        if client.state == "chatting":
            client.state = "idle"

        if partner_id and partner_id in self.clients:
            partner = self.clients[partner_id]
            if partner.partner_id == client.id:
                partner.partner_id = None
                partner.room_id = None
                partner.state = "idle"
                await partner.send_json(
                    {"type": "partner_left", "timestamp": int(time.time() * 1000)}
                )

        if notify_self and not client.closed:
            await client.send_json({"type": "left"})

        if broadcast:
            await self.broadcast_stats(client.space)

    async def handle_report_or_block(
        self,
        client: Client,
        reason: str,
        detail: str,
        block: bool,
        report: bool,
    ) -> None:
        target_id = client.partner_id or client.last_partner_id
        target_ip_hash = client.last_partner_ip_hash
        room_id = client.room_id or client.last_room_id

        if not target_id:
            await client.send_json({"type": "report_ack", "blocked": False, "reported": False})
            return

        target_client = self.clients.get(target_id)
        if target_client:
            target_ip_hash = target_client.ip_hash

        if block:
            client.blocked_client_ids.add(target_id)
            if target_ip_hash and target_ip_hash != client.ip_hash:
                client.blocked_ip_hashes.add(target_ip_hash)

        auto_banned = False
        if report:
            clean_reason = reason if reason in VALID_REPORT_REASONS else "other"
            clean_detail = re.sub(r"\s+", " ", str(detail or "")).strip()[:200]
            now = time.time()

            record = {
                "ts": int(now),
                "roomId": room_id,
                "space": client.space,
                "reason": clean_reason,
                "detail": clean_detail,
                "reporter": client.ip_hash,
                "target": target_ip_hash or "unknown",
            }
            self.store.append_report(record)
            self.store.mark_room_reported(room_id, target_ip_hash)

            if target_ip_hash and target_ip_hash != client.ip_hash:
                recent = [
                    (ts, rid)
                    for ts, rid in self.reports_by_ip.get(target_ip_hash, [])
                    if now - ts < AUTO_BAN_WINDOW_SEC
                ]
                if not any(rid == client.id for _, rid in recent):
                    recent.append((now, client.id))
                self.reports_by_ip[target_ip_hash] = recent
                if len(recent) >= AUTO_BAN_REPORT_THRESHOLD:
                    self.store.ban_ip(
                        target_ip_hash,
                        duration_sec=AUTO_BAN_DURATION_SEC,
                        reason=f"자동 제한 (신고 {len(recent)}건 누적)",
                    )
                    auto_banned = True

        if client.state == "chatting" and (block or report):
            await self.leave_room(client, notify_self=False, broadcast=True)

        if auto_banned and target_client and not target_client.closed:
            await self.kick_banned_ip(target_ip_hash)

        await client.send_json(
            {"type": "report_ack", "blocked": bool(block), "reported": bool(report)}
        )

    async def cleanup_client(self, client_id: str) -> None:
        client = self.clients.pop(client_id, None)
        if client is None:
            return
        self._remove_from_queue(client)
        if client.partner_id:
            await self.leave_room(client, notify_self=False, broadcast=True)
        else:
            await self.broadcast_stats(client.space)
        await client.close()

    @staticmethod
    def _sanitize_nickname(raw: str, lang: str = "ko") -> str:
        cleaned = re.sub(r"\s+", " ", str(raw or "")).strip()
        if not cleaned:
            return "낯선이" if lang == "ko" else "だれか"
        return cleaned[:MAX_NICKNAME_LENGTH]

    async def handle_ws_message(self, client: Client, raw_text: str) -> None:
        try:
            msg = json.loads(raw_text)
        except json.JSONDecodeError:
            return
        if not isinstance(msg, dict):
            return

        msg_type = msg.get("type")

        if msg_type == "set_lang":
            client.lang = self._sanitize_lang(msg.get("lang"))

        elif msg_type == "find":
            await self.join_queue(
                client,
                nickname=msg.get("nickname"),
                lang=msg.get("lang"),
                match_pref=msg.get("matchPref"),
            )

        elif msg_type == "cancel":
            await self.cancel_search(client)

        elif msg_type == "leave":
            self._remove_from_queue(client)
            await self.leave_room(client, notify_self=True)

        elif msg_type == "report":
            await self.handle_report_or_block(
                client,
                reason=str(msg.get("reason") or "other"),
                detail=str(msg.get("detail") or ""),
                block=bool(msg.get("block", True)),
                report=bool(msg.get("report", True)),
            )

        elif msg_type == "typing":
            if client.state == "chatting" and client.partner_id in self.clients:
                partner = self.clients[client.partner_id]
                await partner.send_json({"type": "typing", "isTyping": bool(msg.get("isTyping"))})

        elif msg_type == "chat":
            if client.state != "chatting" or client.partner_id not in self.clients:
                await client.send_json({"type": "error", "code": "not_connected"})
                return

            banned, remaining = self.store.is_banned(client.ip_hash)
            if banned:
                await client.send_json(
                    {
                        "type": "error",
                        "code": "banned",
                        "message": self._format_ban_message(client.lang, remaining),
                    }
                )
                return

            if not client.allow_message():
                await client.send_json({"type": "error", "code": "rate_limit"})
                return

            text = str(msg.get("text") or "").strip()
            image = msg.get("image")
            audio = msg.get("audio")
            audio_duration = msg.get("audioDuration")

            if not text and not image and not audio:
                return

            if len(text) > MAX_TEXT_LENGTH:
                text = text[:MAX_TEXT_LENGTH]

            if image is not None:
                if (
                    not isinstance(image, str)
                    or len(image) > MAX_IMAGE_DATA_URL_LEN
                    or not IMAGE_DATA_URL_RE.match(image)
                ):
                    await client.send_json({"type": "error", "code": "invalid_image"})
                    return

                # 관리자 모더레이션용 비공개 저장 (public 외부)
                if SAVE_PHOTOS_MODE == "all":
                    self.store.save_photo(
                        data_url=image,
                        room_id=client.room_id or "",
                        space=client.space,
                        sender_ip_hash=client.ip_hash,
                        sender_nick=client.nickname,
                        caption=text,
                    )

            clean_duration = None
            if audio is not None:
                if (
                    not isinstance(audio, str)
                    or len(audio) > MAX_AUDIO_DATA_URL_LEN
                    or not AUDIO_DATA_URL_RE.match(audio)
                ):
                    await client.send_json({"type": "error", "code": "invalid_audio"})
                    return
                try:
                    dur = float(audio_duration or 0)
                    clean_duration = max(1, min(35, round(dur)))
                except (TypeError, ValueError):
                    clean_duration = 1

            partner = self.clients[client.partner_id]
            message_id = uuid.uuid4().hex[:12]
            ts = int(time.time() * 1000)

            outgoing = {
                "type": "message",
                "id": message_id,
                "text": text,
                "image": image,
                "audio": audio,
                "audioDuration": clean_duration,
                "timestamp": ts,
            }

            await asyncio.gather(
                partner.send_json({**outgoing, "sender": "partner"}),
                client.send_json({**outgoing, "sender": "self"}),
            )

        elif msg_type == "ping":
            client.last_pong = time.monotonic()
            await client.send_json({"type": "pong"})

    async def read_ws_message(
        self, reader: asyncio.StreamReader, client: Client
    ) -> Optional[str]:
        fragments: List[bytes] = []
        message_opcode: Optional[int] = None
        total_size = 0

        while True:
            header = await reader.readexactly(2)
            b1, b2 = header[0], header[1]
            fin = (b1 & 0x80) != 0
            opcode = b1 & 0x0F
            masked = (b2 & 0x80) != 0
            payload_len = b2 & 0x7F

            if payload_len == 126:
                ext = await reader.readexactly(2)
                payload_len = struct.unpack("!H", ext)[0]
            elif payload_len == 127:
                ext = await reader.readexactly(8)
                payload_len = struct.unpack("!Q", ext)[0]

            if payload_len > MAX_FRAME_SIZE or total_size + payload_len > MAX_FRAME_SIZE:
                raise WebSocketProtocolError("Frame too large")

            if masked:
                mask_key = await reader.readexactly(4)
            else:
                raise WebSocketProtocolError("Unmasked client frame")

            payload = await reader.readexactly(payload_len) if payload_len else b""
            if masked and payload:
                n = len(payload)
                full_mask = (mask_key * ((n // 4) + 1))[:n]
                unmasked = (
                    int.from_bytes(payload, "big") ^ int.from_bytes(full_mask, "big")
                ).to_bytes(n, "big")
            else:
                unmasked = payload

            if opcode == 0x8:
                raise WebSocketClosed()
            if opcode == 0x9:
                client.last_pong = time.monotonic()
                await client.send_pong(unmasked)
                continue
            if opcode == 0xA:
                client.last_pong = time.monotonic()
                continue

            if opcode in (0x1, 0x2):
                if message_opcode is not None:
                    raise WebSocketProtocolError("Unexpected new data frame")
                message_opcode = opcode
                fragments = [unmasked]
                total_size = len(unmasked)
            elif opcode == 0x0:
                if message_opcode is None:
                    raise WebSocketProtocolError("Unexpected continuation frame")
                fragments.append(unmasked)
                total_size += len(unmasked)
            else:
                raise WebSocketProtocolError(f"Unsupported opcode {opcode}")

            if fin:
                full = b"".join(fragments)
                if message_opcode == 0x1:
                    return full.decode("utf-8", errors="replace")
                return None

    async def handle_websocket(
        self,
        reader: asyncio.StreamReader,
        writer: asyncio.StreamWriter,
        headers: Dict[str, str],
        space: str,
        lang: str,
    ) -> None:
        ws_key = headers.get("sec-websocket-key")
        if not ws_key:
            await self._send_http_response(writer, 400, "Bad Request", b"Missing WebSocket key")
            return

        accept_raw = hashlib.sha1((ws_key.strip() + WS_GUID).encode("ascii")).digest()
        accept_key = base64.b64encode(accept_raw).decode("ascii")

        handshake = (
            "HTTP/1.1 101 Switching Protocols\r\n"
            "Upgrade: websocket\r\n"
            "Connection: Upgrade\r\n"
            f"Sec-WebSocket-Accept: {accept_key}\r\n"
            "\r\n"
        )
        writer.write(handshake.encode("ascii"))
        await writer.drain()

        forwarded = headers.get("x-forwarded-for", "").split(",")[0].strip()
        peer = writer.get_extra_info("peername")
        raw_ip = forwarded or (peer[0] if peer else "unknown")

        client_id = uuid.uuid4().hex
        client = Client(client_id, space, lang, hash_ip(raw_ip), reader, writer)
        self.clients[client_id] = client

        await client.send_json({"type": "welcome", "id": client_id, **self.get_stats(space)})
        await self.broadcast_stats(space)

        try:
            while not client.closed:
                text = await self.read_ws_message(reader, client)
                if text is not None:
                    await self.handle_ws_message(client, text)
        except (
            WebSocketClosed,
            WebSocketProtocolError,
            asyncio.IncompleteReadError,
            ConnectionError,
            OSError,
        ):
            pass
        finally:
            await self.cleanup_client(client_id)

    async def heartbeat_loop(self) -> None:
        ticks = 0
        while True:
            await asyncio.sleep(25)
            ticks += 1
            now = time.monotonic()
            for cid, client in list(self.clients.items()):
                if client.closed or (now - client.last_pong) > 75:
                    await self.cleanup_client(cid)
                else:
                    await client.send_ping()
            # 약 30분마다 만료 사진 자동 정리
            if ticks % 72 == 0:
                self.store.cleanup_expired_photos()

    # ---- 관리자 HTTP 라우트 (/admin) ----
    async def handle_admin_request(
        self,
        method: str,
        path: str,
        headers: Dict[str, str],
        body: bytes,
        writer: asyncio.StreamWriter,
    ) -> None:
        no_cache = {"Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow"}

        # 1) 관리자 페이지 HTML 자체는 표시 (내부에서 로그인 화면 렌더)
        if path in ("/admin", "/admin/") and method == "GET":
            if not ADMIN_UI_PATH.is_file():
                await self._send_http_response(writer, 404, "Not Found", b"Admin UI missing")
                return
            await self._send_http_response(
                writer,
                200,
                "OK",
                ADMIN_UI_PATH.read_bytes(),
                content_type="text/html; charset=utf-8",
                extra_headers=no_cache,
            )
            return

        # 2) 로그인 API
        if path == "/admin/api/login" and method == "POST":
            try:
                payload = json.loads(body.decode("utf-8"))
            except Exception:
                await self._send_json(writer, 400, {"error": "Invalid JSON"}, no_cache)
                return
            password = str(payload.get("password") or "")
            if not self.store.verify_password(password):
                await self._send_json(writer, 401, {"error": "비밀번호가 올바르지 않습니다."}, no_cache)
                return
            token = self.store.create_session()
            cookie = f"uyeon_admin_session={token}; HttpOnly; SameSite=Strict; Path=/admin; Max-Age=43200"
            await self._send_json(
                writer,
                200,
                {"ok": True},
                {**no_cache, "Set-Cookie": cookie},
            )
            return

        if path == "/admin/api/logout" and method == "POST":
            self.store.revoke_session(headers.get("cookie", ""))
            clear_cookie = "uyeon_admin_session=; HttpOnly; SameSite=Strict; Path=/admin; Max-Age=0"
            await self._send_json(
                writer, 200, {"ok": True}, {**no_cache, "Set-Cookie": clear_cookie}
            )
            return

        # 이하 모든 /admin/api/* 및 /admin/media/* 는 관리자 세션 필수
        if not self.store.validate_session(headers.get("cookie", "")):
            await self._send_json(writer, 401, {"error": "Unauthorized"}, no_cache)
            return

        # 3) 대시보드 요약 데이터
        if path == "/admin/api/overview" and method == "GET":
            self.store.cleanup_expired_photos()
            banned_set = {b["ipHash"] for b in self.store.list_bans()}
            photos = [
                {**p, "isBanned": p.get("senderIpHash") in banned_set}
                for p in self.store.photos
            ]
            await self._send_json(
                writer,
                200,
                {
                    "online": len(self.clients),
                    "retentionHours": PHOTO_RETENTION_HOURS,
                    "photos": photos,
                    "reports": self.store.list_reports(100),
                    "bans": self.store.list_bans(),
                },
                no_cache,
            )
            return

        # 4) 비공개 사진 서빙 (관리자 세션 검증 통과 시에만)
        if path.startswith("/admin/media/") and method == "GET":
            photo_id = path[len("/admin/media/") :].strip("/")
            p = self.store.get_photo_path(photo_id)
            if not p:
                await self._send_http_response(writer, 404, "Not Found", b"Not Found", extra_headers=no_cache)
                return
            ext = p.suffix.lower()
            ctype = MIME_OVERRIDES.get(ext, "application/octet-stream")
            await self._send_http_response(
                writer,
                200,
                "OK",
                p.read_bytes(),
                content_type=ctype,
                extra_headers=no_cache,
            )
            return

        # 5) IP 차단 / 해제
        if path == "/admin/api/ban" and method == "POST":
            try:
                payload = json.loads(body.decode("utf-8"))
            except Exception:
                await self._send_json(writer, 400, {"error": "Invalid JSON"}, no_cache)
                return
            ip_hash = str(payload.get("ipHash") or "").strip()
            if not re.match(r"^[a-f0-9]{16}$", ip_hash):
                await self._send_json(writer, 400, {"error": "유효하지 않은 IP 해시입니다."}, no_cache)
                return
            duration_sec = int(payload.get("durationSec") or 0)  # 0 = 영구 차단
            reason = str(payload.get("reason") or "관리자 차단").strip()
            self.store.ban_ip(ip_hash, duration_sec=duration_sec, reason=reason)
            kicked = await self.kick_banned_ip(ip_hash)
            await self._send_json(writer, 200, {"ok": True, "kicked": kicked}, no_cache)
            return

        if path == "/admin/api/unban" and method == "POST":
            try:
                payload = json.loads(body.decode("utf-8"))
            except Exception:
                await self._send_json(writer, 400, {"error": "Invalid JSON"}, no_cache)
                return
            ip_hash = str(payload.get("ipHash") or "").strip()
            ok = self.store.unban_ip(ip_hash)
            await self._send_json(writer, 200, {"ok": ok}, no_cache)
            return

        # 6) 사진 즉시 삭제
        if path == "/admin/api/delete-photo" and method == "POST":
            try:
                payload = json.loads(body.decode("utf-8"))
            except Exception:
                await self._send_json(writer, 400, {"error": "Invalid JSON"}, no_cache)
                return
            photo_id = str(payload.get("photoId") or "").strip()
            ok = self.store.delete_photo(photo_id)
            await self._send_json(writer, 200, {"ok": ok}, no_cache)
            return

        await self._send_json(writer, 404, {"error": "Not Found"}, no_cache)

    async def handle_connection(
        self, reader: asyncio.StreamReader, writer: asyncio.StreamWriter
    ) -> None:
        try:
            request_line_bytes = await asyncio.wait_for(reader.readline(), timeout=15)
            if not request_line_bytes:
                writer.close()
                return

            request_line = request_line_bytes.decode("latin-1").strip()
            parts = request_line.split(" ")
            if len(parts) < 2:
                await self._send_http_response(writer, 400, "Bad Request", b"Bad Request")
                return

            method, raw_target = parts[0].upper(), parts[1]
            headers: Dict[str, str] = {}
            while True:
                line = await asyncio.wait_for(reader.readline(), timeout=10)
                if line in (b"\r\n", b"\n", b""):
                    break
                decoded = line.decode("latin-1").strip()
                if ":" in decoded:
                    k, v = decoded.split(":", 1)
                    headers[k.strip().lower()] = v.strip()

            parsed = urlparse(raw_target)
            path = parsed.path
            query = parse_qs(parsed.query)
            space = self._sanitize_space(query.get("space", [None])[0])
            lang = self._sanitize_lang(query.get("lang", [None])[0])

            if path == "/ws" and headers.get("upgrade", "").lower() == "websocket":
                await self.handle_websocket(reader, writer, headers, space, lang)
                return

            # 요청 바디 읽기 (POST 등)
            body = b""
            content_length = int(headers.get("content-length") or "0")
            if content_length > 0:
                if content_length > MAX_HTTP_BODY:
                    await self._send_http_response(writer, 413, "Payload Too Large", b"Too Large")
                    return
                body = await asyncio.wait_for(reader.readexactly(content_length), timeout=10)

            # 관리자 경로 처리
            if path == "/admin" or path.startswith("/admin/"):
                await self.handle_admin_request(method, path, headers, body, writer)
                return

            if method not in ("GET", "HEAD"):
                await self._send_http_response(
                    writer, 405, "Method Not Allowed", b"Method Not Allowed"
                )
                return

            if path == "/api/stats":
                data = json.dumps(self.get_stats(space)).encode("utf-8")
                await self._send_http_response(
                    writer,
                    200,
                    "OK",
                    data if method == "GET" else b"",
                    content_type="application/json; charset=utf-8",
                    extra_headers={"Cache-Control": "no-store"},
                )
                return

            await self._serve_static(writer, path, head_only=(method == "HEAD"))

        except (asyncio.TimeoutError, ConnectionError, OSError, asyncio.IncompleteReadError):
            try:
                writer.close()
            except Exception:
                pass

    async def _serve_static(
        self, writer: asyncio.StreamWriter, req_path: str, head_only: bool = False
    ) -> None:
        if req_path == "/" or req_path == "":
            rel = "index.html"
        else:
            rel = req_path.lstrip("/")

        base = PUBLIC_DIR.resolve()
        target = (base / rel).resolve()

        if not str(target).startswith(str(base)) or not target.is_file():
            if "." not in Path(rel).name:
                target = base / "index.html"
            else:
                await self._send_http_response(writer, 404, "Not Found", b"Not Found")
                return

        if not target.is_file():
            await self._send_http_response(writer, 404, "Not Found", b"Not Found")
            return

        data = target.read_bytes()
        ext = target.suffix.lower()
        content_type = (
            MIME_OVERRIDES.get(ext)
            or mimetypes.guess_type(str(target))[0]
            or "application/octet-stream"
        )
        await self._send_http_response(
            writer,
            200,
            "OK",
            b"" if head_only else data,
            content_type=content_type,
            content_length=len(data),
            extra_headers={"Cache-Control": "no-cache"},
        )

    @classmethod
    async def _send_json(
        cls,
        writer: asyncio.StreamWriter,
        status: int,
        payload: dict,
        extra_headers: Optional[Dict[str, str]] = None,
    ) -> None:
        reasons = {200: "OK", 400: "Bad Request", 401: "Unauthorized", 404: "Not Found"}
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        await cls._send_http_response(
            writer,
            status,
            reasons.get(status, "Error"),
            raw,
            content_type="application/json; charset=utf-8",
            extra_headers=extra_headers,
        )

    @staticmethod
    async def _send_http_response(
        writer: asyncio.StreamWriter,
        status: int,
        reason: str,
        body: bytes,
        content_type: str = "text/plain; charset=utf-8",
        content_length: Optional[int] = None,
        extra_headers: Optional[Dict[str, str]] = None,
    ) -> None:
        length = len(body) if content_length is None else content_length
        lines = [
            f"HTTP/1.1 {status} {reason}",
            f"Content-Type: {content_type}",
            f"Content-Length: {length}",
            "X-Content-Type-Options: nosniff",
            "Connection: close",
        ]
        if extra_headers:
            for k, v in extra_headers.items():
                lines.append(f"{k}: {v}")
        header_bytes = ("\r\n".join(lines) + "\r\n\r\n").encode("latin-1")
        try:
            writer.write(header_bytes + body)
            await writer.drain()
        finally:
            writer.close()


async def main() -> None:
    admin_password = ensure_moderation_dirs()
    store = ModerationStore(admin_password)
    chat_server = ChatServer(store)

    server = await asyncio.start_server(chat_server.handle_connection, HOST, PORT)
    heartbeat_task = asyncio.create_task(chat_server.heartbeat_loop())

    print(f"RandomChat(랜덤챗) 한·일 랜덤 채팅 서버 실행 중: http://localhost:{PORT}/random-chat", flush=True)
    print(f"관리자 모더레이션 페이지: http://localhost:{PORT}/admin", flush=True)
    print(f"관리자 비밀번호 파일: {ADMIN_PW_FILE} (환경변수 ADMIN_PASSWORD로 변경 가능)", flush=True)

    stop_event = asyncio.Event()
    loop = asyncio.get_running_loop()
    for sig in (signal.SIGINT, signal.SIGTERM):
        try:
            loop.add_signal_handler(sig, stop_event.set)
        except NotImplementedError:
            pass

    async with server:
        await stop_event.wait()

    heartbeat_task.cancel()


if __name__ == "__main__":
    asyncio.run(main())

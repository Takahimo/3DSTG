import {
  DEFAULT_MISSION_DURATION,
  MAX_PLAYERS,
  QUICK_MISSION_DURATION,
  SEAT_CONFIG,
} from '../shared/constants.js';
import { GameSimulation } from './gameSimulation.js';

function makeRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

class Room {
  constructor(code) {
    this.code = code;
    this.status = 'lobby'; // 'lobby' | 'playing' | 'ended'
    this.players = new Map(); // clientId -> playerObj
    this.hostId = null;
    this.pilotSeat = 1;
    this.duration = DEFAULT_MISSION_DURATION;
    this.aiWingmen = true;
    this.sim = null;
    this.tickInterval = null;
    this.lastTickAt = 0;
    this.autoStartTimer = null;
  }

  getHumanCount() {
    return this.players.size;
  }

  getOccupiedSeats() {
    const s = new Set();
    for (const p of this.players.values()) s.add(p.seat);
    return s;
  }

  getPlayerBySeat(seat) {
    for (const p of this.players.values()) {
      if (p.seat === seat) return p;
    }
    return null;
  }

  allocateSeat() {
    const occupied = this.getOccupiedSeats();
    for (let s = 1; s <= MAX_PLAYERS; s++) {
      if (!occupied.has(s)) return s;
    }
    return null;
  }

  addPlayer(clientId, ws, name) {
    if (this.status !== 'lobby') {
      return { error: 'このルームはすでに戦闘中です。新しいルームを作成するか終了をお待ちください。' };
    }
    const seat = this.allocateSeat();
    if (!seat) {
      return { error: 'ルームが満員（6/6）です。' };
    }

    const cleanName = (name || '').trim().slice(0, 14) || SEAT_CONFIG[seat - 1].callsign;
    const player = {
      id: clientId,
      ws,
      seat,
      name: cleanName,
      nx: 0,
      ny: 0,
    };
    this.players.set(clientId, player);

    if (!this.hostId) {
      this.hostId = clientId;
      this.pilotSeat = seat;
    } else if (!this.getPlayerBySeat(this.pilotSeat)) {
      this.pilotSeat = seat;
    }

    this.broadcastLobby();

    // Auto-start countdown when 6 players gather!
    if (this.players.size >= MAX_PLAYERS && !this.autoStartTimer) {
      this.broadcast({
        type: 'lobby_notice',
        text: '6人全員集合！3秒後に自動発進します！',
      });
      this.autoStartTimer = setTimeout(() => {
        this.autoStartTimer = null;
        if (this.status === 'lobby' && this.players.size >= 1) {
          this.startMission();
        }
      }, 3000);
    }

    return { player };
  }

  removePlayer(clientId) {
    const removed = this.players.get(clientId);
    if (!removed) return;
    this.players.delete(clientId);

    if (this.autoStartTimer && this.players.size < MAX_PLAYERS) {
      clearTimeout(this.autoStartTimer);
      this.autoStartTimer = null;
    }

    if (this.hostId === clientId) {
      const next = this.players.values().next().value;
      this.hostId = next ? next.id : null;
    }

    if (this.pilotSeat === removed.seat) {
      const next = this.players.values().next().value;
      if (next) this.pilotSeat = next.seat;
    }

    if (this.players.size === 0) {
      this.stopLoop();
      return;
    }

    if (this.status === 'lobby') {
      this.broadcastLobby();
    }
  }

  setPilotSeat(seat) {
    if (this.status !== 'lobby') return;
    if (this.getPlayerBySeat(seat)) {
      this.pilotSeat = seat;
      this.broadcastLobby();
    }
  }

  updateSettings({ durationMode, aiWingmen }) {
    if (this.status !== 'lobby') return;
    if (durationMode === 'quick') {
      this.duration = QUICK_MISSION_DURATION;
    } else if (durationMode === 'standard') {
      this.duration = DEFAULT_MISSION_DURATION;
    }
    if (typeof aiWingmen === 'boolean') {
      this.aiWingmen = aiWingmen;
    }
    this.broadcastLobby();
  }

  startMission() {
    if (this.status === 'playing' || this.players.size === 0) return;
    if (this.autoStartTimer) {
      clearTimeout(this.autoStartTimer);
      this.autoStartTimer = null;
    }
    if (!this.getPlayerBySeat(this.pilotSeat)) {
      const first = this.players.values().next().value;
      if (first) this.pilotSeat = first.seat;
    }

    this.status = 'playing';
    this.sim = new GameSimulation(this);
    this.broadcast({
      type: 'mission_start',
      roomCode: this.code,
      duration: this.duration,
      pilotSeat: this.pilotSeat,
      aiWingmen: this.aiWingmen,
      seats: this.getLobbyState().seats,
    });

    this.lastTickAt = Date.now();
    this.stopLoop();
    this.tickInterval = setInterval(() => this.tick(), 50); // 20Hz authoritative sim & broadcast
  }

  returnToLobby() {
    this.stopLoop();
    this.sim = null;
    this.status = 'lobby';
    this.broadcastLobby();
  }

  stopLoop() {
    if (this.tickInterval) {
      clearInterval(this.tickInterval);
      this.tickInterval = null;
    }
  }

  tick() {
    if (!this.sim) return;
    const now = Date.now();
    const dt = Math.min(0.1, Math.max(0.01, (now - this.lastTickAt) / 1000));
    this.lastTickAt = now;

    this.sim.step(dt);
    const snap = this.sim.getSnapshot();
    this.broadcast(snap);

    if (this.sim.state === 'ended') {
      this.status = 'ended';
      this.stopLoop();
    }
  }

  getLobbyState() {
    const seats = SEAT_CONFIG.map((cfg) => {
      const p = this.getPlayerBySeat(cfg.seat);
      return {
        seat: cfg.seat,
        label: cfg.label,
        callsign: cfg.callsign,
        color: cfg.color,
        occupied: Boolean(p),
        name: p ? p.name : (this.aiWingmen ? `${cfg.callsign} (AI)` : 'EMPTY'),
        isHost: p ? p.id === this.hostId : false,
        isPilot: this.pilotSeat === cfg.seat && Boolean(p),
        playerId: p ? p.id : null,
      };
    });

    return {
      type: 'lobby_state',
      roomCode: this.code,
      status: this.status,
      playerCount: this.players.size,
      maxPlayers: MAX_PLAYERS,
      pilotSeat: this.pilotSeat,
      duration: this.duration,
      durationMode: this.duration === QUICK_MISSION_DURATION ? 'quick' : 'standard',
      aiWingmen: this.aiWingmen,
      seats,
    };
  }

  broadcastLobby() {
    this.broadcast(this.getLobbyState());
  }

  broadcast(msg) {
    const raw = JSON.stringify(msg);
    for (const p of this.players.values()) {
      if (p.ws && p.ws.readyState === 1) {
        p.ws.send(raw);
      }
    }
  }
}

export class RoomManager {
  constructor() {
    this.rooms = new Map();
    this.clientRoom = new Map();
  }

  createRoom() {
    let code = makeRoomCode();
    while (this.rooms.has(code)) {
      code = makeRoomCode();
    }
    const room = new Room(code);
    this.rooms.set(code, room);
    return room;
  }

  findOpenRoom() {
    for (const room of this.rooms.values()) {
      if (room.status === 'lobby' && room.players.size < MAX_PLAYERS) {
        return room;
      }
    }
    return this.createRoom();
  }

  joinRoom(clientId, ws, { roomCode, name, mode }) {
    this.leaveRoom(clientId);

    let room;
    if (mode === 'create') {
      room = this.createRoom();
    } else if (roomCode && roomCode.trim()) {
      const clean = roomCode.trim().toUpperCase();
      room = this.rooms.get(clean);
      if (!room) {
        return { error: `ルーム「${clean}」が見つかりません。` };
      }
    } else {
      room = this.findOpenRoom();
    }

    const res = room.addPlayer(clientId, ws, name);
    if (res.error) return res;

    this.clientRoom.set(clientId, room.code);
    return { room, player: res.player };
  }

  getRoomForClient(clientId) {
    const code = this.clientRoom.get(clientId);
    if (!code) return null;
    return this.rooms.get(code) || null;
  }

  leaveRoom(clientId) {
    const code = this.clientRoom.get(clientId);
    if (!code) return;
    this.clientRoom.delete(clientId);
    const room = this.rooms.get(code);
    if (!room) return;
    room.removePlayer(clientId);
    if (room.players.size === 0) {
      room.stopLoop();
      this.rooms.delete(code);
    }
  }

  listPublicRooms() {
    const list = [];
    for (const room of this.rooms.values()) {
      list.push({
        code: room.code,
        status: room.status,
        players: room.players.size,
        maxPlayers: MAX_PLAYERS,
      });
    }
    return list;
  }
}

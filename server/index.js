import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import { RoomManager } from './roomManager.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PORT = Number(process.env.PORT) || 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

const roomManager = new RoomManager();

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (urlPath === '/favicon.ico') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (urlPath === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, rooms: roomManager.listPublicRooms() }));
    return;
  }

  if (urlPath === '/api/rooms') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ rooms: roomManager.listPublicRooms() }));
    return;
  }

  // Serve built static files from dist/
  if (fs.existsSync(DIST_DIR)) {
    let safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
    if (safePath === '/' || safePath === '') safePath = '/index.html';
    let filePath = path.join(DIST_DIR, safePath);
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      filePath = path.join(DIST_DIR, 'index.html');
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
    return;
  }

  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('STAR DRAGOON 6 server running. Run "npm run build" to serve the client bundle, or use "npm run dev:client".');
});

const wss = new WebSocketServer({ server, path: '/ws' });
let nextClientId = 1;

wss.on('connection', (ws) => {
  const clientId = `c_${nextClientId++}`;

  ws.send(JSON.stringify({ type: 'welcome', clientId }));

  ws.on('message', (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw.toString());
    } catch {
      return;
    }

    if (msg.type === 'join') {
      const res = roomManager.joinRoom(clientId, ws, msg);
      if (res.error) {
        ws.send(JSON.stringify({ type: 'error', message: res.error }));
      } else {
        ws.send(JSON.stringify({
          type: 'joined',
          clientId,
          seat: res.player.seat,
          roomCode: res.room.code,
          name: res.player.name,
        }));
      }
      return;
    }

    const room = roomManager.getRoomForClient(clientId);
    if (!room) return;
    const player = room.players.get(clientId);
    if (!player) return;

    if (msg.type === 'claim_pilot') {
      room.setPilotSeat(player.seat);
    } else if (msg.type === 'update_settings') {
      room.updateSettings(msg);
    } else if (msg.type === 'start_game') {
      room.startMission();
    } else if (msg.type === 'return_lobby') {
      room.returnToLobby();
    } else if (msg.type === 'aim') {
      player.nx = Math.max(-1, Math.min(1, Number(msg.nx) || 0));
      player.ny = Math.max(-1, Math.min(1, Number(msg.ny) || 0));
    } else if (msg.type === 'steer') {
      if (room.sim && room.pilotSeat === player.seat) {
        room.sim.setPilotInput(msg.ix, msg.iy);
      }
    } else if (msg.type === 'fire') {
      if (room.sim) {
        room.sim.handlePlayerFire(player.seat, msg);
      }
    } else if (msg.type === 'leave') {
      roomManager.leaveRoom(clientId);
    }
  });

  ws.on('close', () => {
    roomManager.leaveRoom(clientId);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`STAR DRAGOON 6 server listening on http://0.0.0.0:${PORT}`);
});

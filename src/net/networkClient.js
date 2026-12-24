export class NetworkClient {
  constructor(handlers = {}) {
    this.handlers = handlers;
    this.ws = null;
    this.connected = false;
    this.reconnectTimer = null;
    this.queue = [];
  }

  connect() {
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) {
      return;
    }
    const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const url = `${proto}//${window.location.host}/ws`;
    this.ws = new WebSocket(url);

    this.ws.addEventListener('open', () => {
      this.connected = true;
      if (this.handlers.onOpen) this.handlers.onOpen();
      while (this.queue.length > 0) {
        this.ws.send(this.queue.shift());
      }
    });

    this.ws.addEventListener('message', (evt) => {
      let msg;
      try {
        msg = JSON.parse(evt.data);
      } catch {
        return;
      }
      if (this.handlers.onMessage) this.handlers.onMessage(msg);
    });

    this.ws.addEventListener('close', () => {
      this.connected = false;
      if (this.handlers.onClose) this.handlers.onClose();
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = setTimeout(() => this.connect(), 2000);
    });

    this.ws.addEventListener('error', () => {
      // Close event handles reconnect
    });
  }

  send(obj) {
    const raw = JSON.stringify(obj);
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(raw);
    } else if (this.queue.length < 30) {
      this.queue.push(raw);
    }
  }
}

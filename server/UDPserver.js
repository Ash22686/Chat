// server/udpServer.js
const dgram = require('dgram');

// Centralized state
const state = {
  server: null,
  wss: null,
  clients: new Map()
};

/**
 * Broadcasts a message to all connected UDP and WebSocket clients.
 * @param {Buffer|string} message The message to broadcast.
 */
const broadcast = (message) => {
  if (!state.server || !state.wss) {
    console.error("Servers not initialized for broadcast.");
    return;
  }

  // 1. Broadcast to all known external UDP clients
  state.clients.forEach((clientInfo, id) => {
    state.server.send(message, clientInfo.port, clientInfo.address, (err) => {
      if (err) console.error(`Error sending UDP message to ${id}:`, err);
    });
  });

  // 2. Broadcast to all connected WebSocket clients
  state.wss.clients.forEach(client => {
    if (client.readyState === 1) { // 1 means WebSocket.OPEN
      // Ensure we send a string to WebSocket clients
      client.send(message.toString());
    }
  });
};

const startUdpServer = (wssInstance) => {
  const server = dgram.createSocket('udp4');
  const UDP_PORT = process.env.UDP_PORT || 41234;

  // Store server instances in our central state
  state.server = server;
  state.wss = wssInstance;

  server.on('listening', () => {
    const address = server.address();
    console.log(`UDP Server listening on ${address.address}:${address.port}`);
  });

  // This handler is now ONLY for external UDP clients (like our test client)
  server.on('message', (msg, rinfo) => {
    const clientId = `${rinfo.address}:${rinfo.port}`;
    console.log(`Received message from external UDP client ${clientId}: ${msg.toString()}`);

    // Register the client if they are new
    if (!state.clients.has(clientId)) {
      state.clients.set(clientId, rinfo);
      console.log(`New UDP client connected: ${clientId}`);
    }

    // Now, broadcast the message to everyone
    broadcast(msg);
  });

  server.on('error', (err) => {
    console.error(`UDP Server error:\n${err.stack}`);
    server.close();
  });

  server.bind(UDP_PORT);
};

// Export the functions for use in index.js
module.exports = { startUdpServer, broadcast };
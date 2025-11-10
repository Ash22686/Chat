const express = require('express');
const http = require('http');
const mongoose = require('mongoose');
const cors = require('cors');
const { WebSocketServer } = require('ws');
const jwt = require('jsonwebtoken');
const url = require('url'); // To parse URL query parameters
require('dotenv').config();

const User = require('./models/User'); // We need the User model to get usernames

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 5000;

// --- State Management ---
// Map to store clients. Key: userId, Value: { username, ws }
const clients = new Map();
// Map to store chat rooms. Key: roomName, Value: Set of userIds
const rooms = new Map();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error(err));

// Use the updated auth routes
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

const wss = new WebSocketServer({ server });

wss.on('connection', async (ws, req) => {
    // 1. Authenticate the WebSocket connection
    const token = url.parse(req.url, true).query.token;
    if (!token) {
        return ws.terminate(); // No token provided, close the connection immediately
    }

    let userId;
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        userId = decoded.user.id;
        const user = await User.findById(userId).select('-password');
        if (!user) return ws.terminate(); // User not found in DB

        // Store the user's info along with their WebSocket connection
        clients.set(userId, { username: user.username, ws });
        ws.userId = userId; // Attach userId to the ws object for easy access on 'close' or 'message'
        console.log(`Client connected: ${user.username} (ID: ${userId})`);
    } catch (err) {
        return ws.terminate(); // Token is invalid or expired
    }

    ws.on('message', (message) => {
        const data = JSON.parse(message);
        const senderInfo = clients.get(ws.userId);
        if (!senderInfo) return; // Should not happen if connection was successful

        // Attach the sender's username to the message payload for all clients to see
        data.sender = senderInfo.username;

        // 2. Handle different message types using a switch statement
        switch (data.type) {
            case 'broadcast':
                console.log(`Broadcasting message from ${senderInfo.username}`);
                clients.forEach(client => {
                    client.ws.send(JSON.stringify(data));
                });
                break;

            case 'unicast':
                console.log(`Unicast message from ${senderInfo.username} to ${data.target}`);
                // Find the target client by iterating through our 'clients' map
                const targetClient = [...clients.values()].find(c => c.username === data.target);
                if (targetClient) {
                    targetClient.ws.send(JSON.stringify(data));
                    // Also send a copy of the message back to the sender so they can see it in their chat
                    senderInfo.ws.send(JSON.stringify(data));
                }
                break;

            case 'join_room':
                console.log(`${senderInfo.username} joining room: ${data.room}`);
                if (!rooms.has(data.room)) {
                    rooms.set(data.room, new Set()); // Create the room if it doesn't exist
                }
                rooms.get(data.room).add(ws.userId); // Add the user's ID to the room's set
                break;

            case 'multicast':
                console.log(`Multicast message from ${senderInfo.username} to room: ${data.room}`);
                if (rooms.has(data.room)) {
                    const roomMembers = rooms.get(data.room);
                    roomMembers.forEach(memberId => {
                        // Send the message to each member of the room
                        clients.get(memberId)?.ws.send(JSON.stringify(data));
                    });
                }
                break;
        }
    });

    ws.on('close', () => {
        const clientToRemove = clients.get(ws.userId);
        if (clientToRemove) {
            console.log(`Client disconnected: ${clientToRemove.username}`);
            clients.delete(ws.userId);
            // Also remove the user from all rooms they might have joined
            rooms.forEach(roomMembers => {
                roomMembers.delete(ws.userId);
            });
        }
    });
});

server.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});
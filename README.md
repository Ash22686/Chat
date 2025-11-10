# Real-Time Chat System

This project demonstrates a real-time messaging system that supports:
- **Authenticated WebSocket chat** between registered users
- **Broadcast, Unicast, and Room-based (Multicast) messaging**
- **UDP client bridging**, allowing external console-based UDP clients to join the same chat network

The system consists of:
1. A **React front-end** (created using Create React App)
2. A **Node.js / Express backend** with WebSocket communication and user authentication
3. A **UDP server** that forwards messages to WebSocket clients
4. A **UDP test client** used for external message injection/testing

---

## 🔧 Tech Stack

| Component | Technology |
|----------|------------|
| Frontend | React (CRA) |
| Backend API | Node.js + Express |
| Authentication | JWT |
| Database | MongoDB + Mongoose |
| Real-time Communication | WebSockets (`ws`) |
| UDP Messaging | Node `dgram` |

---

## 📁 Project Structure

```

/client                # React frontend (Create React App)
/server
index.js             # WebSocket + Express + Auth server
udpServer.js         # UDP broadcast server
/models/User.js      # User schema for MongoDB
/routes/auth.js      # Login/Register endpoints
testClient.js          # Standalone UDP test client

````

---

## 🚀 Running the Project

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd <project-folder>
````

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file in `/server`:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
UDP_PORT=41234
```

Start the backend:

```bash
node index.js
```

---

### 3. Start the React Client

```bash
cd client
npm install
npm start
```

Your UI will be available at:

```
http://localhost:3000
```

---

### 4. Run the UDP Test Client (optional)

This allows sending chat messages from terminal (simulates remote device).

```bash
node testClient.js
```

Type messages into terminal → they will appear in the React UI.

---

## 💬 Message Types

| Type        | Description                   | Example Payload                                                  |
| ----------- | ----------------------------- | ---------------------------------------------------------------- |
| `broadcast` | Send to all connected clients | `{ "type": "broadcast", "text": "Hello!" }`                      |
| `unicast`   | Send to a specific user       | `{ "type": "unicast", "target": "Alice", "text": "Hi" }`         |
| `join_room` | Join a named chat room        | `{ "type": "join_room", "room": "devs" }`                        |
| `multicast` | Send to members of a room     | `{ "type": "multicast", "room": "devs", "text": "Hello team!" }` |

---

## 🌐 How UDP & WebSockets Connect

```
┌───────────┐            ┌────────────────────┐            ┌─────────────┐
│ UDP Client│  <--->     │   UDP Server       │  <--->     │ WebSocket   │
│ testClient│   dgram    │ udpServer.js       │   bridge   │ React Users │
└───────────┘            └────────────────────┘            └─────────────┘
```

* Messages received from UDP are **broadcast to WebSocket users**
* Messages sent by WebSocket users are **broadcast to all UDP clients**

This allows external systems, IoT devices, or CLI clients to interact with browser chat users.

---

## 📝 Notes

* If you modify Webpack or build behavior, consider `npm run eject` carefully — this is irreversible.
* The system is ready for deployment, but ensure environment variables are configured.

---

## 📜 License

This project is open-source. Modify and adapt freely.

---

### 👨‍💻 Author

Ashish Kumar<br>
Aryan Jha<br>
Aryaa Sharma<br>
Baladitya Khantwal

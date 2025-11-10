// testClient.js
const dgram = require('dgram');
const readline = require('readline');

const client = dgram.createSocket('udp4');
const SERVER_PORT = 41234;
const SERVER_HOST = '127.0.0.1';

// Create an interface to read from the command line
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// When the client socket is ready and listening...
client.on('listening', () => {
  const address = client.address();
  console.log(`UDP Client listening on ${address.address}:${address.port}`);
  // Send a first message to register with the server
  const joinMessage = Buffer.from('Client has joined!');
  client.send(joinMessage, SERVER_PORT, SERVER_HOST, (err) => {
    if (err) console.error(err);
    console.log('Registration message sent. You can now start typing...');
  });
});

// When a message is received from the server (a broadcast)
client.on('message', (msg, rinfo) => {
  console.log(`\n<-- Message from server: ${msg.toString()}`);
  rl.prompt(true); // Show the prompt again after receiving a message
});

// Handle command-line input
rl.on('line', (input) => {
  const message = Buffer.from(input);
  client.send(message, SERVER_PORT, SERVER_HOST, (err) => {
    if (err) {
      console.error('Failed to send message:', err);
    } else {
      process.stdout.write('--> Message sent! \n> ');
    }
  });
});

// Bind the client to a random available port
client.bind();
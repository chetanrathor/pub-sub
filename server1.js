const http = require("http");
const { Server } = require("socket.io");
const Redis = require("ioredis");
const dotenv = require("dotenv");
dotenv.config()
const redisSubscriber = new Redis({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,
}); // Subscriber to listen for events
const redisPublisher = new Redis({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,
}); // Publisher to broadcast events

const server = http.createServer();
const io = new Server(server);
io.attach(server)
io.on("connection", async (socket) => {
  console.log(`Client connected: ${socket.id}`);

  // Relay events from the client to other servers via Redis
  socket.on("message", (data) => {
    console.log(`Received message from client: ${data}`);
    redisPublisher.publish("events", JSON.stringify({ from: "client", data }));
  });
try{

  await socket.join('myroom')
}catch(err){
  console.log('err :>> ', err);
}

  // Send a message to the client when they connect
  socket.emit("message", "Welcome to Server 1");
});

// Listen for events from other servers via Redis
redisSubscriber.subscribe("events");
redisSubscriber.on("message", (channel, message) => {
  const parsedMessage = JSON.parse(message);
  console.log(`Received message from ${parsedMessage.from}: ${parsedMessage.data}`);
  io.emit("broadcast", parsedMessage.data);
});

server.listen(process.env.SERVER_ONE_PORT, () => console.log("Server 1 listening on port 3001"));
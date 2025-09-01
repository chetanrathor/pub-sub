const express = require("express");
const Redis = require("ioredis");
const dotenv = require("dotenv");
const EMITTER = require('socket.io-emitter')
// setInterval(() => {

//   io.emit('time', new Date);
// }, 5000);

dotenv.config()

const app = express();
const redisPublisher = new Redis({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,
});

const io = EMITTER(redisPublisher)

app.use(express.json());

// API to trigger an event
app.post("/event", (req, res) => {
  const { message } = req.body;
  console.log(`Server 2 received event: ${message}`);

  // Publish event to Redis
  redisPublisher.publish("events", JSON.stringify({ from: "Server 2", data: message }));

  
  res.status(200).send({ success: true, message: "Event published" });
});


setInterval(async () => {
  // redisPublisher.("events", JSON.stringify({ from: "Server 2", data: 's' }));
try {
  
  const res = await io.to('myroom').emit('event',{data:'ssgga'})
} catch (error) {
  console.log('error :>> ', error);
} 
}, 1000);

// Start Express server
app.listen(process.env.SERVER_TWO_PORT, () => console.log("Server 2 running on port 3002"));

const express = require("express");
const Redis = require("ioredis");
const dotenv = require("dotenv");
dotenv.config()


const app = express();
const redisPublisher = new Redis({
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
});

app.use(express.json());

// API to trigger an event
app.post("/event", (req, res) => {
  const { message } = req.body;
  console.log(`Server 3 received event: ${message}`);

  // Publish event to Redis
  redisPublisher.publish("events", JSON.stringify({ from: "Server 3", data: message }));

  res.status(200).send({ success: true, message: "Event published" });
});

// Start Express server
app.listen(process.env.SERVER_THREE_PORT, () => console.log("Server 3 running on port 3003"));

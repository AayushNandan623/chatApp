import express from "express";
import http from "http";
import cors from "cors";
import { Server } from "socket.io";
import dotenv from "dotenv";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 4000;
app.use(cors());
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log(`User connection id : ${socket.id}`);
  socket.on("send_message", (data) => {
    console.log(`Data received `);
    socket.broadcast.emit("receive_message", data);
  });
  socket.on("disconnect", () => {
    console.log("user disconnected : ", socket.id);
  });
});

server.listen(PORT, () => {
  console.log("Server running on port : ", PORT);
});

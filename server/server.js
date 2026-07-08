import express from "express";
import dotenv from "dotenv";
import connectDB from "./Utils/dbConnection.js";
import authRoutes from "./Routes/auth.routes.js";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

await connectDB();

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "MediLink API is running",
  });
});

app.get("/", (req, res) => {
  res.send("Welcome!! You are on home screen");
});

app.use("/api/auth", authRoutes);

// ---------------- Socket.IO ----------------

const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST"],
  },
});

const emailToSocketId = new Map();
const socketIdToEmail = new Map();

io.on("connection", (socket) => {
  console.log("Socket Connected:", socket.id);

  socket.on("join-room", ({ emailId, roomId }) => {
    emailToSocketId.set(emailId, socket.id);
    socketIdToEmail.set(socket.id, emailId);

    socket.join(roomId);

    socket.emit("joined-room", { roomId });

    socket.to(roomId).emit("user-joined", {
      emailId,
      socketId: socket.id,
    });
  });

  socket.on("call-user", ({ emailId, offer }) => {
    const socketId = emailToSocketId.get(emailId);

    if (!socketId) return;

    socket.to(socketId).emit("incoming-call", {
      from: socketIdToEmail.get(socket.id),
      offer,
    });
  });

  socket.on("call-accepted", ({ emailId, answer }) => {
    const socketId = emailToSocketId.get(emailId);

    if (!socketId) return;

    socket.to(socketId).emit("call-accepted", {
      answer,
    });
  });

  socket.on("ice-candidate", ({ emailId, candidate }) => {
    const socketId = emailToSocketId.get(emailId);

    if (!socketId) return;

    socket.to(socketId).emit("ice-candidate", {
      candidate,
    });
  });

  socket.on("disconnect", () => {
    const email = socketIdToEmail.get(socket.id);

    if (email) {
      emailToSocketId.delete(email);
      socketIdToEmail.delete(socket.id);
    }

    console.log("Socket Disconnected:", socket.id);
  });
});

// ---------------- Start Server ----------------

server.listen(PORT, () => {
  console.log(`Server running on PORT ${PORT}`);
});
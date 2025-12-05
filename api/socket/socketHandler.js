const Message = require("../models/MessageModel");
const User = require("../models/UserModel");

// Store active user connections: userId -> socketId
const userSockets = new Map();

const initializeSocket = (io) => {
  io.on("connection", (socket) => {
    console.log(`New client connected: ${socket.id}`);

    // User authentication and registration
    socket.on("register", async (userId) => {
      try {
        if (userId) {
          userSockets.set(userId, socket.id);
          socket.userId = userId;
          console.log(`User ${userId} registered with socket ${socket.id}`);

          // Send online status to all connections
          io.emit("user_online", { userId, online: true });
        }
      } catch (error) {
        console.error("Error in register:", error);
      }
    });

    // Send message event
    socket.on("send_message", async (data) => {
      try {
        const { sender, receiver, content, relatedOrder } = data;

        // Create and save message to database
        const message = new Message({
          sender,
          receiver,
          content,
          relatedOrder: relatedOrder || null,
        });

        await message.save();

        // Populate sender and receiver details
        await message.populate([
          { path: "sender", select: "name email role farmerProfile" },
          { path: "receiver", select: "name email role farmerProfile" },
          { path: "relatedOrder", select: "orderNumber" },
        ]);

        // Emit to sender
        socket.emit("message_sent", {
          success: true,
          message: message.toObject(),
        });

        // Emit to receiver if they're online
        const receiverSocketId = userSockets.get(receiver);
        if (receiverSocketId) {
          io.to(receiverSocketId).emit("new_message", message.toObject());
        }

        // Emit notification to receiver
        if (receiverSocketId) {
          io.to(receiverSocketId).emit("notification", {
            type: "new_message",
            senderId: sender,
            message: "You have a new message",
          });
        }
      } catch (error) {
        console.error("Error sending message:", error);
        socket.emit("message_error", {
          error: "Failed to send message",
          details: error.message,
        });
      }
    });

    // Mark message as read
    socket.on("mark_read", async (data) => {
      try {
        const { messageId, userId } = data;

        const message = await Message.findById(messageId);
        if (message && message.receiver.toString() === userId) {
          message.isRead = true;
          await message.save();

          // Notify sender that message was read
          const senderSocketId = userSockets.get(message.sender.toString());
          if (senderSocketId) {
            io.to(senderSocketId).emit("message_read", {
              messageId,
              readBy: userId,
            });
          }
        }
      } catch (error) {
        console.error("Error marking message as read:", error);
      }
    });

    // User typing indicator
    socket.on("typing", (data) => {
      const { receiverId, senderId } = data;
      const receiverSocketId = userSockets.get(receiverId);
      if (receiverSocketId) {
        io.to(receiverSocketId).emit("user_typing", { userId: senderId });
      }
    });

    // User stopped typing
    socket.on("stop_typing", (data) => {
      const { receiverId, senderId } = data;
      const receiverSocketId = userSockets.get(receiverId);
      if (receiverSocketId) {
        io.to(receiverSocketId).emit("user_stop_typing", { userId: senderId });
      }
    });

    // Get online users
    socket.on("get_online_users", () => {
      const onlineUsers = Array.from(userSockets.keys());
      socket.emit("online_users", onlineUsers);
    });

    // Handle disconnection
    socket.on("disconnect", () => {
      console.log(`Client disconnected: ${socket.id}`);
      
      if (socket.userId) {
        userSockets.delete(socket.userId);
        // Notify all users that this user went offline
        io.emit("user_online", { userId: socket.userId, online: false });
      }
    });
  });
};

module.exports = { initializeSocket, userSockets };

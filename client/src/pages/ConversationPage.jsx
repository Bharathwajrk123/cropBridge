/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  getConversationMessages,
  sendMessage,
  markMessagesAsRead,
  addMessage,
} from "../redux/slices/messageSlice";
import Loader from "../components/Loader";
import { FaArrowLeft, FaPaperPlane } from "react-icons/fa";
import { useSocket } from "../context/SocketContext";
import { toast } from "react-toastify";

const ConversationPage = () => {
  const { userId } = useParams();
  const dispatch = useDispatch();
  const messagesEndRef = useRef(null);
  const { socket, connected, isUserOnline } = useSocket();

  const [newMessage, setNewMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const { messages, loading } = useSelector((state) => state.messages);
  const { user } = useSelector((state) => state.auth);

  const conversationMessages = messages[userId] || [];
  const otherUserOnline = isUserOnline(userId);

  useEffect(() => {
    dispatch(getConversationMessages(userId));
    dispatch(markMessagesAsRead(userId));
  }, [dispatch, userId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [conversationMessages]);

  // WebSocket listeners
  useEffect(() => {
    if (!socket) return;

    // Listen for new messages
    const handleNewMessage = (message) => {
      const messageSenderId = message.sender._id || message.sender
      const messageReceiverId = message.receiver._id || message.receiver
      
      // Check if this message belongs to current conversation
      if (
        (messageSenderId === userId && messageReceiverId === user._id) ||
        (messageSenderId === user._id && messageReceiverId === userId)
      ) {
        dispatch(addMessage(message));
        // Mark as read if it's from the other user
        if (messageSenderId === userId) {
          socket.emit("mark_read", {
            messageId: message._id,
            userId: user._id,
          });
        }
      }
    };

    // Listen for message sent confirmation
    const handleMessageSent = ({ success, message }) => {
      if (success && message) {
        dispatch(addMessage(message));
      }
    };

    // Listen for typing indicator
    const handleUserTyping = ({ userId: typingUserId }) => {
      if (typingUserId === userId) {
        setIsTyping(true);
        setTimeout(() => setIsTyping(false), 3000);
      }
    };

    const handleUserStopTyping = ({ userId: typingUserId }) => {
      if (typingUserId === userId) {
        setIsTyping(false);
      }
    };

    // Listen for errors
    const handleMessageError = ({ error }) => {
      toast.error(error);
    };

    socket.on("new_message", handleNewMessage);
    socket.on("message_sent", handleMessageSent);
    socket.on("user_typing", handleUserTyping);
    socket.on("user_stop_typing", handleUserStopTyping);
    socket.on("message_error", handleMessageError);

    return () => {
      socket.off("new_message", handleNewMessage);
      socket.off("message_sent", handleMessageSent);
      socket.off("user_typing", handleUserTyping);
      socket.off("user_stop_typing", handleUserStopTyping);
      socket.off("message_error", handleMessageError);
    };
  }, [socket, userId, user._id, dispatch]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim() === "") return;

    if (connected && socket) {
      // Send via WebSocket
      socket.emit("send_message", {
        sender: user._id,
        receiver: userId,
        content: newMessage,
      });
    } else {
      // Fallback to REST API
      dispatch(
        sendMessage({
          receiver: userId,
          content: newMessage,
        })
      );
    }
    setNewMessage("");
    // Stop typing indicator
    if (socket) {
      socket.emit("stop_typing", { receiverId: userId, senderId: user._id });
    }
  };

  const handleTyping = (e) => {
    setNewMessage(e.target.value);
    // Send typing indicator
    if (socket && connected) {
      socket.emit("typing", { receiverId: userId, senderId: user._id });
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  if (loading && conversationMessages.length === 0) {
    return <Loader />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        to="/messages"
        className="flex items-center text-green-500 hover:text-green-700 mb-6"
      >
        <FaArrowLeft className="mr-2" />
        Back to Messages
      </Link>

      <div className="glass rounded-xl overflow-hidden">
        <div className="bg-green-500 text-white p-4 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold">
              {conversationMessages.length > 0
                ? conversationMessages[0].sender._id === user._id
                  ? conversationMessages[0].receiver.name
                  : conversationMessages[0].sender.name
                : "Conversation"}
            </h2>
            <p className="text-sm text-green-100">
              {otherUserOnline ? "🟢 Online" : "⚫ Offline"}
            </p>
          </div>
          {!connected && (
            <span className="text-sm bg-yellow-500 px-2 py-1 rounded">
              Connecting...
            </span>
          )}
        </div>

        <div className="p-4 h-[60vh] overflow-y-auto bg-gray-50">
          {conversationMessages.length > 0 ? (
            <div className="space-y-4">
              {conversationMessages.map((message) => (
                <div
                  key={message._id}
                  className={`flex ${
                    message.sender._id === user._id
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[70%] rounded-lg p-3 ${
                      message.sender._id === user._id
                        ? "bg-green-500 text-white rounded-tr-none"
                        : "bg-white border border-gray-200 rounded-tl-none"
                    }`}
                  >
                    <p className="mb-1">{message.content}</p>
                    <p
                      className={`text-xs ${
                        message.sender._id === user._id
                          ? "text-green-100"
                          : "text-gray-500"
                      } text-right`}
                    >
                      {formatTime(message.createdAt)}
                    </p>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-200 rounded-lg p-3 rounded-tl-none">
                    <div className="flex space-x-1">
                      <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
                      <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-100"></span>
                      <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200"></span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          ) : (
            <div className="h-full flex items-center justify-center">
              <p className="text-gray-500">
                No messages yet. Start the conversation!
              </p>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-gray-200">
          <form onSubmit={handleSendMessage} className="flex space-x-2">
            <input
              type="text"
              value={newMessage}
              onChange={handleTyping}
              className="form-input flex-grow"
              placeholder="Type your message..."
            />
            <button
              type="submit"
              className="bg-green-500 text-white p-2 rounded-lg hover:bg-green-600 transition-colors"
              disabled={newMessage.trim() === "" || !connected}
            >
              <FaPaperPlane />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ConversationPage;

"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getConversations, addMessage } from "../redux/slices/messageSlice";
import MessageItem from "../components/MessageItem";
import Loader from "../components/Loader";
import { FaComments } from "react-icons/fa";
import { useSocket } from "../context/SocketContext";
import { toast } from "react-toastify";

const MessagesPage = () => {
  const dispatch = useDispatch();
  const { socket, connected } = useSocket();
  const { conversations, loading } = useSelector((state) => state.messages);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(getConversations());
  }, [dispatch]);

  // WebSocket listeners for real-time updates
  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (message) => {
      // Add message to Redux store
      dispatch(addMessage(message));
      
      // Refresh conversations to update last message
      dispatch(getConversations());
      
      // Show notification if not in conversation
      if (message.sender._id !== user._id) {
        toast.info(`New message from ${message.sender.name}`);
      }
    };

    const handleNotification = ({ message: notificationMessage }) => {
      toast.info(notificationMessage);
    };

    socket.on("new_message", handleNewMessage);
    socket.on("notification", handleNotification);

    return () => {
      socket.off("new_message", handleNewMessage);
      socket.off("notification", handleNotification);
    };
  }, [socket, dispatch, user._id]);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent flex items-center gap-2">
            <span>💬</span>
            My Messages
          </h1>
          <div className="flex items-center gap-2">
            {connected ? (
              <span className="text-sm text-green-600 flex items-center gap-1">
                🟢 Connected
              </span>
            ) : (
              <span className="text-sm text-gray-500 flex items-center gap-1">
                ⚫ Connecting...
              </span>
            )}
          </div>
        </div>

      {conversations.length > 0 ? (
        <div className="space-y-4">
          {conversations.map((conversation) => (
            <MessageItem
              key={conversation.user._id}
              conversation={conversation}
            />
          ))}
        </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl shadow-lg border-2 border-gray-100">
            <div className="w-24 h-24 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaComments className="text-green-600 text-5xl" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-900">No Messages Yet</h3>
            <p className="text-gray-600 text-lg max-w-md mx-auto">
              You don't have any conversations yet. Start by messaging a farmer or
              responding to customer inquiries.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessagesPage;

import { Link } from "react-router-dom"
import { FaCircle } from "react-icons/fa"

const MessageItem = ({ conversation }) => {
  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()

    // If today, show time
    if (date.toDateString() === now.toDateString()) {
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    }

    // If this year, show month and day
    if (date.getFullYear() === now.getFullYear()) {
      return date.toLocaleDateString([], { month: "short", day: "numeric" })
    }

    // Otherwise show full date
    return date.toLocaleDateString([], { year: "numeric", month: "short", day: "numeric" })
  }

  return (
    <Link to={`/messages/${conversation.user._id}`} className="block group">
      <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-100 hover:border-green-200 hover:shadow-xl transition-all duration-300 transform group-hover:scale-[1.02]">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 flex-1">
            {/* Enhanced Avatar */}
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center shadow-lg ring-4 ring-white">
                <span className="text-green-600 font-bold text-xl">{conversation.user.name.charAt(0).toUpperCase()}</span>
              </div>
              {conversation.unreadCount > 0 && (
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center border-2 border-white shadow-lg">
                  <span className="text-white text-xs font-bold">{conversation.unreadCount}</span>
                </div>
              )}
            </div>
            
            {/* Message Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <h3 className="font-bold text-gray-900 text-lg">{conversation.user.name}</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  conversation.user.role === "farmer" 
                    ? "bg-gradient-to-r from-green-100 to-green-200 text-green-700" 
                    : conversation.user.role === "consumer"
                    ? "bg-gradient-to-r from-blue-100 to-blue-200 text-blue-700"
                    : "bg-gray-100 text-gray-700"
                }`}>
                  {conversation.user.role.charAt(0).toUpperCase() + conversation.user.role.slice(1)}
                </span>
              </div>
              <p className="text-sm text-gray-600 truncate max-w-md">{conversation.lastMessage.content}</p>
            </div>
          </div>

          {/* Time Badge */}
          <div className="flex flex-col items-end ml-4">
            <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              {formatDate(conversation.lastMessage.createdAt)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default MessageItem

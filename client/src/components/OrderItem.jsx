import { Link } from "react-router-dom";
import { FaEye } from "react-icons/fa";

const OrderItem = ({ order }) => {
  // Function to get status badge color
  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "pending":
        return "badge-blue";
      case "accepted":
        return "badge-green";
      case "rejected":
        return "badge-red";
      case "completed":
        return "badge-green";
      case "cancelled":
        return "badge-red";
      default:
        return "badge-blue";
    }
  };

  // Format date
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  console.log(order);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-100 hover:border-green-200 hover:shadow-xl transition-all duration-300">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
        {/* Order ID and Date */}
        <div>
          <div className="mb-3">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wide block mb-1">Order ID</span>
            <span className="font-bold text-gray-900 text-lg">#{order._id.substring(0, 8)}</span>
          </div>
          <div>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wide block mb-1">Date</span>
            <span className="text-gray-700 font-medium">{formatDate(order.createdAt)}</span>
          </div>
        </div>

        {/* Items and Total */}
        <div>
          <div className="mb-3">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wide block mb-1">Items</span>
            <span className="font-bold text-gray-900 text-lg">{order.items.length}</span>
          </div>
          <div>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wide block mb-1">Total</span>
            <span className="font-extrabold text-green-600 text-xl">
              ₨{order.totalAmount.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Status and Customer */}
        <div>
          <div className="mb-3">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wide block mb-1">Status</span>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
              order.status === "pending" ? "bg-blue-100 text-blue-700" :
              order.status === "accepted" || order.status === "completed" ? "bg-green-100 text-green-700" :
              "bg-red-100 text-red-700"
            }`}>
              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </span>
          </div>
          <div>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wide block mb-1">Customer</span>
            <span className="text-gray-700 font-medium">{order.consumer.name}</span>
          </div>
        </div>

        {/* View Details Button */}
        <div className="flex justify-end">
          <Link
            to={`/orders/${order._id}`}
            className="bg-gradient-to-r from-green-600 to-green-500 text-white px-6 py-3 rounded-xl font-bold hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            <FaEye />
            <span>View Details</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderItem;

"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getConsumerOrders } from "../redux/slices/orderSlice";
import OrderItem from "../components/OrderItem";
import Loader from "../components/Loader";
import { FaShoppingBasket } from "react-icons/fa";

const OrdersPage = () => {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector((state) => state.orders);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    dispatch(getConsumerOrders());
  }, [dispatch]);

  const filteredOrders =
    filter === "all"
      ? orders
      : orders.filter((order) => order.status === filter);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-extrabold mb-8 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent flex items-center gap-2">
          <span>📦</span>
          My Orders
        </h1>

        <div className="mb-8 bg-white rounded-2xl p-4 shadow-lg border-2 border-gray-100">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setFilter("all")}
              className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                filter === "all"
                  ? "bg-gradient-to-r from-green-600 to-green-500 text-white shadow-lg scale-105"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("pending")}
              className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                filter === "pending"
                  ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg scale-105"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105"
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => setFilter("accepted")}
              className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                filter === "accepted"
                  ? "bg-gradient-to-r from-green-600 to-green-500 text-white shadow-lg scale-105"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105"
              }`}
            >
              Accepted
            </button>
            <button
              onClick={() => setFilter("completed")}
              className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                filter === "completed"
                  ? "bg-gradient-to-r from-green-600 to-green-500 text-white shadow-lg scale-105"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105"
              }`}
            >
              Completed
            </button>
            <button
              onClick={() => setFilter("rejected")}
              className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                filter === "rejected"
                  ? "bg-gradient-to-r from-red-600 to-red-500 text-white shadow-lg scale-105"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105"
              }`}
            >
              Rejected
            </button>
            <button
              onClick={() => setFilter("cancelled")}
              className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                filter === "cancelled"
                  ? "bg-gradient-to-r from-red-600 to-red-500 text-white shadow-lg scale-105"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105"
              }`}
            >
              Cancelled
            </button>
          </div>
        </div>

      {filteredOrders.length > 0 ? (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <OrderItem key={order._id} order={order} />
          ))}
        </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl shadow-lg border-2 border-gray-100">
            <div className="w-24 h-24 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaShoppingBasket className="text-green-600 text-5xl" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-900">No Orders Found</h3>
            <p className="text-gray-600 text-lg">
              {filter === "all"
                ? "You haven't placed any orders yet."
                : `You don't have any ${filter} orders.`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;

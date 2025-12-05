"use client";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getFarmerProducts } from "../../redux/slices/productSlice";
import { getFarmerOrders } from "../../redux/slices/orderSlice";
import { getConversations } from "../../redux/slices/messageSlice";
import { predictPrice, clearPrediction } from "../../redux/slices/priceSlice";
import Loader from "../../components/Loader";
import {
  FaBox,
  FaShoppingCart,
  FaComment,
  FaPlus,
  FaChartLine,
} from "react-icons/fa";

const DashboardPage = () => {
  const dispatch = useDispatch();
  const [selectedCrop, setSelectedCrop] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  
  const { farmerProducts, loading: productsLoading } = useSelector(
    (state) => state.products
  );
  const { farmerOrders, loading: ordersLoading } = useSelector(
    (state) => state.orders
  );
  const { conversations, loading: messagesLoading } = useSelector(
    (state) => state.messages
  );
  const { user } = useSelector((state) => state.auth);
  const { prediction, loading: priceLoading, error: priceError } = useSelector(
    (state) => state.price
  );

  useEffect(() => {
    dispatch(getFarmerProducts());
    dispatch(getFarmerOrders());
    dispatch(getConversations());
    
    return () => {
      dispatch(clearPrediction());
    };
  }, [dispatch]);

  const handlePredictPrice = () => {
    if (!selectedCrop || !selectedDistrict) {
      alert("Please select both crop and district");
      return;
    }
    dispatch(predictPrice({ crop: selectedCrop, district: selectedDistrict }));
  };

  const orderCounts = {
    pending: ordersLoading
      ? 0
      : farmerOrders.filter((order) => order.status === "pending").length,
    accepted: ordersLoading
      ? 0
      : farmerOrders.filter((order) => order.status === "accepted").length,
    completed: ordersLoading
      ? 0
      : farmerOrders.filter((order) => order.status === "completed").length,
    rejected: ordersLoading
      ? 0
      : farmerOrders.filter((order) => order.status === "rejected").length,
    cancelled: ordersLoading
      ? 0
      : farmerOrders.filter((order) => order.status === "cancelled").length,
  };

  const unreadMessages = messagesLoading
    ? 0
    : conversations.reduce(
        (total, conversation) => total + conversation.unreadCount,
        0
      );

  const totalRevenue = ordersLoading
    ? 0
    : farmerOrders
        .filter((order) => order.status === "completed")
        .reduce((total, order) => total + order.totalAmount, 0);

  if (productsLoading || ordersLoading || messagesLoading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-4xl font-extrabold mb-2 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Farmer Dashboard
            </h1>
            <p className="text-gray-600 text-lg">Welcome back, <span className="font-semibold text-gray-900">{user?.name}!</span></p>
          </div>
          <Link
            to="/farmer/products/add"
            className="mt-4 md:mt-0 bg-gradient-to-r from-green-600 to-green-500 text-white px-6 py-3 rounded-xl font-bold hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
          >
            <FaPlus />
            <span>Add New Product</span>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Products Card */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-green-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100 hover:border-green-200 transition-all duration-300 hover:shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-gray-700">Products</h3>
                <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center">
                  <FaBox className="text-green-600 text-xl" />
                </div>
              </div>
              <p className="text-4xl font-extrabold text-gray-900 mb-2">{farmerProducts.length}</p>
              <Link
                to="/farmer/products"
                className="text-green-600 hover:text-green-700 text-sm font-semibold inline-flex items-center gap-1 group"
              >
                Manage Products
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>

          {/* Pending Orders Card */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-orange-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100 hover:border-orange-200 transition-all duration-300 hover:shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-gray-700">Pending Orders</h3>
                <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl flex items-center justify-center">
                  <FaShoppingCart className="text-orange-600 text-xl" />
                </div>
              </div>
              <p className="text-4xl font-extrabold text-gray-900 mb-2">{orderCounts.pending}</p>
              <Link
                to="/farmer/orders"
                className="text-orange-600 hover:text-orange-700 text-sm font-semibold inline-flex items-center gap-1 group"
              >
                View All Orders
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>

          {/* Unread Messages Card */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100 hover:border-blue-200 transition-all duration-300 hover:shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-gray-700">Unread Messages</h3>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center">
                  <FaComment className="text-blue-600 text-xl" />
                </div>
              </div>
              <p className="text-4xl font-extrabold text-gray-900 mb-2">{unreadMessages}</p>
              <Link
                to="/messages"
                className="text-blue-600 hover:text-blue-700 text-sm font-semibold inline-flex items-center gap-1 group"
              >
                View Messages
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>

          {/* Total Revenue Card */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-blue-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100 hover:border-green-200 transition-all duration-300 hover:shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-gray-700">Total Revenue</h3>
                <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-blue-200 rounded-xl flex items-center justify-center">
                  <FaChartLine className="text-green-600 text-xl" />
                </div>
              </div>
              <p className="text-4xl font-extrabold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-2">₨{totalRevenue.toFixed(2)}</p>
              <span className="text-gray-500 text-sm font-medium">
                From completed orders
              </span>
            </div>
          </div>
        </div>

        {/* Price Prediction Section */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 shadow-lg border-2 border-blue-100 mb-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2 mb-2">
              <FaChartLine className="text-blue-600" />
              Market Price Prediction
            </h2>
            <p className="text-gray-600">Get AI-powered price predictions for your crops</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Select Crop & District
              </label>
              <select
                value={`${selectedCrop}|${selectedDistrict}`}
                onChange={(e) => {
                  const [crop, district] = e.target.value.split('|');
                  setSelectedCrop(crop);
                  setSelectedDistrict(district);
                }}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              >
                <option value="|">Choose a crop and district...</option>
                <optgroup label="Paddy (Most data available)">
                  <option value="Paddy(Dhan)(Common)|Nalgonda">Paddy - Nalgonda (45 records)</option>
                  <option value="Paddy(Dhan)(Common)|Karimnagar">Paddy - Karimnagar (41 records)</option>
                  <option value="Paddy(Dhan)(Common)|Villupuram">Paddy - Villupuram (32 records)</option>
                  <option value="Paddy(Dhan)(Common)|Madurai">Paddy - Madurai (25 records)</option>
                </optgroup>
                <optgroup label="Banana">
                  <option value="Banana|Kollam">Banana - Kollam (44 records)</option>
                  <option value="Banana|Thiruvananthapuram">Banana - Thiruvananthapuram (35 records)</option>
                  <option value="Banana|Thirssur">Banana - Thirssur (23 records)</option>
                  <option value="Banana|Alappuzha">Banana - Alappuzha (23 records)</option>
                  <option value="Banana|Ernakulam">Banana - Ernakulam (23 records)</option>
                  <option value="Banana|Idukki">Banana - Idukki (20 records)</option>
                </optgroup>
                <optgroup label="Vegetables - Pune">
                  <option value="Onion|Pune">Onion - Pune (25 records)</option>
                  <option value="Cabbage|Pune">Cabbage - Pune (23 records)</option>
                  <option value="Bhindi(Ladies Finger)|Pune">Bhindi - Pune (23 records)</option>
                  <option value="Brinjal|Pune">Brinjal - Pune (22 records)</option>
                  <option value="Green Chilli|Pune">Green Chilli - Pune (21 records)</option>
                  <option value="Tomato|Pune">Tomato - Pune (20 records)</option>
                  <option value="Cauliflower|Pune">Cauliflower - Pune (20 records)</option>
                  <option value="Bottle gourd|Pune">Bottle Gourd - Pune (20 records)</option>
                </optgroup>
                <optgroup label="Other Vegetables">
                  <option value="Potato|Bulandshahar">Potato - Bulandshahar (21 records)</option>
                  <option value="Onion|Bulandshahar">Onion - Bulandshahar (20 records)</option>
                  <option value="Onion|Nashik">Onion - Nashik (20 records)</option>
                </optgroup>
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={handlePredictPrice}
                disabled={priceLoading || !selectedCrop || !selectedDistrict}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {priceLoading ? "Predicting..." : "Predict Price"}
              </button>
            </div>
          </div>

          {priceError && (
            <div className="bg-red-100 border-2 border-red-200 text-red-700 px-4 py-3 rounded-xl mb-4">
              {priceError}
            </div>
          )}

          {prediction && (
            <div className="bg-white rounded-xl p-6 border-2 border-blue-200 shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <p className="text-sm font-semibold text-gray-600 mb-2">Predicted Price</p>
                  <p className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    ₨{prediction.predictedPrice}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">per quintal (100kg)</p>
                  <p className="text-xs text-gray-400">≈ ₨{(prediction.predictedPrice / 100).toFixed(2)}/kg</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-gray-600 mb-2">Lower Range</p>
                  <p className="text-3xl font-bold text-gray-700">₨{prediction.lower}</p>
                  <p className="text-sm text-gray-500 mt-1">per quintal (100kg)</p>
                  <p className="text-xs text-gray-400">≈ ₨{(prediction.lower / 100).toFixed(2)}/kg</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-gray-600 mb-2">Upper Range</p>
                  <p className="text-3xl font-bold text-gray-700">₨{prediction.upper}</p>
                  <p className="text-sm text-gray-500 mt-1">per quintal (100kg)</p>
                  <p className="text-xs text-gray-400">≈ ₨{(prediction.upper / 100).toFixed(2)}/kg</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t-2 border-gray-100">
                <p className="text-sm text-gray-600">
                  📊 Prediction for: <span className="font-semibold text-gray-900">{prediction.crop}</span> in{" "}
                  <span className="font-semibold text-gray-900">{prediction.district}</span>
                </p>
                <p className="text-xs text-gray-500 mt-1">Next market date: {prediction.nextDate}</p>
              </div>
            </div>
          )}
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-100 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <span>📦</span>
              Recent Orders
            </h2>
            <Link
              to="/farmer/orders"
              className="text-green-600 hover:text-green-700 font-semibold inline-flex items-center gap-1 group"
            >
              View All
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          {farmerOrders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-4 text-sm font-bold text-gray-600 uppercase tracking-wide">Order ID</th>
                    <th className="text-left py-4 text-sm font-bold text-gray-600 uppercase tracking-wide">Customer</th>
                    <th className="text-center py-4 text-sm font-bold text-gray-600 uppercase tracking-wide">Date</th>
                    <th className="text-center py-4 text-sm font-bold text-gray-600 uppercase tracking-wide">Status</th>
                    <th className="text-right py-4 text-sm font-bold text-gray-600 uppercase tracking-wide">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {farmerOrders.slice(0, 5).map((order) => (
                    <tr key={order._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="py-4">
                        <Link
                          to={`/orders/${order._id}`}
                          className="text-green-600 hover:text-green-700 font-semibold"
                        >
                          #{order._id.substring(0, 8)}
                        </Link>
                      </td>
                      <td className="py-4 font-medium text-gray-900">{order.consumer.name}</td>
                      <td className="text-center py-4 text-gray-600">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="text-center py-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                            order.status === "pending"
                              ? "bg-blue-100 text-blue-700"
                              : order.status === "accepted" ||
                                order.status === "completed"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {order.status.charAt(0).toUpperCase() +
                            order.status.slice(1)}
                        </span>
                      </td>
                      <td className="text-right py-4 font-bold text-gray-900">
                        ₨{order.totalAmount.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
            </table>
          </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No orders yet.</p>
          )}
        </div>

        {/* Low Stock Products */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <span>📊</span>
              Low Stock Products
            </h2>
            <Link
              to="/farmer/products"
              className="text-green-600 hover:text-green-700 font-semibold inline-flex items-center gap-1 group"
            >
              Manage Inventory
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          {farmerProducts.filter((product) => product.quantityAvailable < 10)
            .length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-4 text-sm font-bold text-gray-600 uppercase tracking-wide">Product</th>
                    <th className="text-center py-4 text-sm font-bold text-gray-600 uppercase tracking-wide">Price</th>
                    <th className="text-center py-4 text-sm font-bold text-gray-600 uppercase tracking-wide">Quantity Left</th>
                    <th className="text-right py-4 text-sm font-bold text-gray-600 uppercase tracking-wide">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {farmerProducts
                    .filter((product) => product.quantityAvailable < 10)
                    .slice(0, 5)
                    .map((product) => (
                      <tr key={product._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="py-4">
                          <div className="flex items-center">
                            <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl overflow-hidden mr-3 shadow-sm">
                              {product.images && product.images.length > 0 ? (
                                <img
                                  src={product.images[0] || "/placeholder.svg"}
                                  alt={product.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                  <FaBox className="text-green-500" />
                                </div>
                              )}
                            </div>
                            <span className="font-medium text-gray-900">{product.name}</span>
                          </div>
                        </td>
                        <td className="text-center py-4 font-bold text-gray-900">
                          ₨{product.price.toFixed(2)}
                        </td>
                        <td className="text-center py-4">
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                              product.quantityAvailable === 0
                                ? "bg-red-100 text-red-700"
                                : product.quantityAvailable < 5
                                ? "bg-orange-100 text-orange-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {product.quantityAvailable} {product.unit}
                          </span>
                        </td>
                        <td className="text-right py-4">
                          <Link
                            to={`/farmer/products/edit/${product._id}`}
                            className="text-green-600 hover:text-green-700 font-semibold inline-flex items-center gap-1 group"
                          >
                            Update Stock
                            <span className="group-hover:translate-x-1 transition-transform">→</span>
                          </Link>
                        </td>
                      </tr>
                    ))}
                </tbody>
            </table>
          </div>
          ) : (
            <p className="text-gray-500 text-center py-8">
              No low stock products.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;

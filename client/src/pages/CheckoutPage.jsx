"use client";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  updateCartQuantity,
  clearCart,
} from "../redux/slices/cartSlice";
import { createOrder } from "../redux/slices/orderSlice";
import { FaArrowLeft, FaLeaf, FaTrash } from "react-icons/fa";
import Loader from "../components/Loader";
import { placeholder } from "../assets";

const CheckoutPage = () => {
  const [orderType, setOrderType] = useState("pickup");
  const [orderDetails, setOrderDetails] = useState({
    pickupDetails: {
      date: "",
      time: "",
      location: "",
    },
    deliveryDetails: {
      address: {
        street: "",
        city: "",
        state: "",
        zipCode: "",
      },
      date: "",
      time: "",
    },
    paymentMethod: "cash",
    notes: "",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { cartItems, farmerId, farmerName } = useSelector(
    (state) => state.cart
  );
  const { user } = useSelector((state) => state.auth);
  const { loading, success, order } = useSelector((state) => state.orders);

  useEffect(() => {
    if (success && order) {
      navigate(`/orders/${order._id}`);
    }
  }, [success, order, navigate]);

  useEffect(() => {
    if (user && user.address) {
      setOrderDetails((prev) => ({
        ...prev,
        deliveryDetails: {
          ...prev.deliveryDetails,
          address: {
            street: user.address.street || "",
            city: user.address.city || "",
            state: user.address.state || "",
            zipCode: user.address.zipCode || "",
          },
        },
      }));
    }
  }, [user]);

  const handleRemoveItem = (productId) => {
    dispatch(removeFromCart(productId));
  };

  const handleQuantityChange = (productId, quantity) => {
    dispatch(updateCartQuantity({ productId, quantity }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name.includes(".")) {
      const [parent, child, grandchild] = name.split(".");

      if (grandchild) {
        setOrderDetails({
          ...orderDetails,
          [parent]: {
            ...orderDetails[parent],
            [child]: {
              ...orderDetails[parent][child],
              [grandchild]: value,
            },
          },
        });
      } else {
        setOrderDetails({
          ...orderDetails,
          [parent]: {
            ...orderDetails[parent],
            [child]: value,
          },
        });
      }
    } else {
      setOrderDetails({
        ...orderDetails,
        [name]: value,
      });
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      return;
    }

    const orderData = {
      farmer: farmerId,
      items: cartItems.map((item) => ({
        product: item.productId,
        quantity: item.quantity,
        price: item.price,
      })),
      notes: orderDetails.notes,
    };

    if (orderType === "pickup") {
      orderData.pickupDetails = orderDetails.pickupDetails;
    } else {
      orderData.deliveryDetails = orderDetails.deliveryDetails;
    }

    orderData.paymentMethod = orderDetails.paymentMethod;
    dispatch(createOrder(orderData));
  };

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = placeholder;
  };

  if (loading) {
    return <Loader />;
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto text-center bg-white rounded-2xl shadow-lg border-2 border-gray-100 p-12">
            <div className="w-24 h-24 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaLeaf className="text-green-600 text-5xl" />
            </div>
            <h2 className="text-3xl font-bold mb-4 text-gray-900">Your Cart is Empty</h2>
            <p className="text-gray-600 mb-8 text-lg">
              Looks like you haven't added any products to your cart yet.
            </p>
            <button
              onClick={() => navigate("/products")}
              className="bg-gradient-to-r from-green-600 to-green-500 text-white px-8 py-3 rounded-xl font-bold hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Browse Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <button
          onClick={() => navigate(-1)}
          className="group inline-flex items-center text-gray-700 hover:text-green-600 mb-6 font-semibold transition-colors"
        >
          <div className="w-10 h-10 bg-gray-100 group-hover:bg-green-100 rounded-xl flex items-center justify-center transition-colors mr-2">
            <FaArrowLeft className="group-hover:scale-110 transition-transform" />
          </div>
          <span className="text-lg">Continue Shopping</span>
        </button>

        <h1 className="text-4xl font-extrabold mb-8 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent flex items-center gap-2">
          <span>🛒</span>
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 p-8 mb-6">
              <h2 className="text-2xl font-bold mb-6 text-gray-900 flex items-center gap-2">
                <span>🛍️</span>
                Your Cart
              </h2>

              <div className="mb-6 bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-4 border-2 border-green-200">
                <div className="flex items-center text-gray-700">
                  <FaLeaf className="text-green-600 mr-3 text-xl" />
                  <span className="font-semibold">Ordering from: <span className="text-green-700">{farmerName}</span></span>
                </div>
              </div>

              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.productId}
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors border-2 border-gray-100"
                  >
                    <div className="flex items-center mb-2 sm:mb-0 flex-1">
                      <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl overflow-hidden mr-4 shadow-md">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            onError={handleImageError}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div>
                            <img
                              src={placeholder}
                              alt="placeholder"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 text-lg">{item.name}</h3>
                        <p className="text-green-600 font-semibold">₨{item.price.toFixed(2)}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div>
                        <label
                          htmlFor={`quantity-${item.productId}`}
                          className="sr-only"
                        >
                          Quantity
                        </label>
                        <input
                          type="number"
                          id={`quantity-${item.productId}`}
                          min="1"
                          value={item.quantity}
                          onChange={(e) =>
                            handleQuantityChange(
                              item.productId,
                              Number.parseInt(e.target.value)
                            )
                          }
                          className="w-20 px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 transition-colors font-semibold text-center"
                        />
                      </div>

                      <div className="text-right">
                        <p className="font-bold text-gray-900 text-xl mb-2">
                          ₨{(item.price * item.quantity).toFixed(2)}
                        </p>
                        <button
                          onClick={() => handleRemoveItem(item.productId)}
                          className="text-red-500 hover:text-red-700 font-semibold flex items-center gap-1 hover:scale-105 transition-transform"
                        >
                          <FaTrash />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center mt-8 pt-6 border-t-2 border-gray-200">
                <button
                  onClick={() => dispatch(clearCart())}
                  className="text-red-500 hover:text-red-700 font-bold flex items-center gap-2 hover:scale-105 transition-transform"
                >
                  <FaTrash />
                  Clear Cart
                </button>
                <div className="text-2xl font-extrabold text-gray-900">
                  Total: <span className="text-green-600">₨{calculateTotal().toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 p-8 sticky top-8">
              <h2 className="text-2xl font-bold mb-6 text-gray-900 flex items-center gap-2">
                <span>📋</span>
                Order Details
              </h2>

              <form onSubmit={handleSubmitOrder}>
                <div className="mb-6">
                  <label className="block text-sm font-bold text-gray-700 mb-3">
                    Order Type
                  </label>
                  <div className="flex gap-4">
                    <label className={`flex-1 flex items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      orderType === "pickup" 
                        ? "border-green-500 bg-green-50 font-bold text-green-700" 
                        : "border-gray-200 hover:border-gray-300 text-gray-700"
                    }`}>
                      <input
                        type="radio"
                        name="orderType"
                        value="pickup"
                        checked={orderType === "pickup"}
                        onChange={() => setOrderType("pickup")}
                        className="mr-2"
                      />
                      Pickup
                    </label>
                    <label className={`flex-1 flex items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      orderType === "delivery" 
                        ? "border-green-500 bg-green-50 font-bold text-green-700" 
                        : "border-gray-200 hover:border-gray-300 text-gray-700"
                    }`}>
                      <input
                        type="radio"
                        name="orderType"
                        value="delivery"
                        checked={orderType === "delivery"}
                        onChange={() => setOrderType("delivery")}
                        className="mr-2"
                      />
                      Delivery
                    </label>
                  </div>
                </div>

                {orderType === "pickup" ? (
                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="pickupDate"
                        className="block text-sm font-bold text-gray-700 mb-2"
                      >
                        Pickup Date
                      </label>
                      <input
                        type="date"
                        id="pickupDate"
                        name="pickupDetails.date"
                        value={orderDetails.pickupDetails.date}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 transition-colors font-medium"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pickupTime"
                        className="block text-sm font-bold text-gray-700 mb-2"
                      >
                        Pickup Time
                      </label>
                      <input
                        type="time"
                        id="pickupTime"
                        name="pickupDetails.time"
                        value={orderDetails.pickupDetails.time}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 transition-colors font-medium"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pickupLocation"
                        className="block text-sm font-bold text-gray-700 mb-2"
                      >
                        Pickup Location
                      </label>
                      <input
                        type="text"
                        id="pickupLocation"
                        name="pickupDetails.location"
                        value={orderDetails.pickupDetails.location}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 transition-colors font-medium"
                        placeholder="Farm address or specific pickup point"
                        required
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Delivery Address
                      </label>
                      <input
                        type="text"
                        name="deliveryDetails.address.street"
                        value={orderDetails.deliveryDetails.address.street}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 transition-colors font-medium mb-3"
                        placeholder="Street address"
                        required
                      />

                      <div className="grid grid-cols-2 gap-3 mb-3">
                        <input
                          type="text"
                          name="deliveryDetails.address.city"
                          value={orderDetails.deliveryDetails.address.city}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 transition-colors font-medium"
                          placeholder="City"
                          required
                        />
                        <input
                          type="text"
                          name="deliveryDetails.address.state"
                          value={orderDetails.deliveryDetails.address.state}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 transition-colors font-medium"
                          placeholder="State"
                          required
                        />
                      </div>

                      <input
                        type="text"
                        name="deliveryDetails.address.zipCode"
                        value={orderDetails.deliveryDetails.address.zipCode}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 transition-colors font-medium"
                        placeholder="ZIP / Postal code"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="deliveryDate"
                        className="block text-sm font-bold text-gray-700 mb-2"
                      >
                        Delivery Date
                      </label>
                      <input
                        type="date"
                        id="deliveryDate"
                        name="deliveryDetails.date"
                        value={orderDetails.deliveryDetails.date}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 transition-colors font-medium"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="deliveryTime"
                        className="block text-sm font-bold text-gray-700 mb-2"
                      >
                        Delivery Time
                      </label>
                      <input
                        type="time"
                        id="deliveryTime"
                        name="deliveryDetails.time"
                        value={orderDetails.deliveryDetails.time}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 transition-colors font-medium"
                        required
                      />
                    </div>
                  </div>
                )}

                <div className="mt-6">
                  <label
                    htmlFor="paymentMethod"
                    className="block text-sm font-bold text-gray-700 mb-2"
                  >
                    Payment Method
                  </label>
                  <select
                    id="paymentMethod"
                    name="paymentMethod"
                    value={orderDetails.paymentMethod}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 transition-colors font-medium bg-white"
                    required
                  >
                    <option value="cash">Cash on Pickup/Delivery</option>
                    <option value="bank_transfer">Bank Transfer</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="mt-6">
                  <label
                    htmlFor="notes"
                    className="block text-sm font-bold text-gray-700 mb-2"
                  >
                    Order Notes (Optional)
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows="4"
                    value={orderDetails.notes}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 transition-colors font-medium resize-none"
                    placeholder="Any special instructions or requests..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 mt-8"
                  disabled={loading}
                >
                  {loading ? "Processing..." : "Place Order"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;

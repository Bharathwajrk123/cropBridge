"use client";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/slices/authSlice";
import {
  FaLeaf,
  FaShoppingCart,
  FaBars,
  FaTimes,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <nav className="bg-white/98 backdrop-blur-xl shadow-2xl border-b-2 border-green-100 sticky top-0 z-50 transition-all duration-300">
      {/* Decorative Top Border */}
      <div className="h-1 bg-gradient-to-r from-green-600 via-green-500 to-blue-600 animate-gradient"></div>
      
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo Section */}
          <Link to="/" className="flex items-center space-x-3 group relative">
            <div className="relative">
              <div className="absolute inset-0 bg-green-100 rounded-2xl blur-lg opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative bg-white p-2 rounded-2xl group-hover:scale-110 transition-all duration-500 shadow-xl border-2 border-green-200">
                <img src="/logo.png" alt="CropBridge" className="h-12 w-12 object-contain" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-3xl font-extrabold bg-gradient-to-r from-green-600 via-green-500 to-blue-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
              CropBridge
            </span>
            <span className="text-xs text-gray-500 font-semibold tracking-wider">FRESH FROM FARM</span>
          </div>
        </Link>          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            <Link
              to="/"
              className="relative px-5 py-2.5 text-gray-700 hover:text-green-600 rounded-xl transition-all duration-300 font-semibold group overflow-hidden"
            >
              <span className="relative z-10">Home</span>
              <div className="absolute inset-0 bg-gradient-to-r from-green-50 to-green-100 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-xl"></div>
            </Link>
            <Link
              to="/products"
              className="relative px-5 py-2.5 text-gray-700 hover:text-green-600 rounded-xl transition-all duration-300 font-semibold group overflow-hidden"
            >
              <span className="relative z-10">Products</span>
              <div className="absolute inset-0 bg-gradient-to-r from-green-50 to-green-100 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-xl"></div>
            </Link>
            <Link
              to="/farmers"
              className="relative px-5 py-2.5 text-gray-700 hover:text-green-600 rounded-xl transition-all duration-300 font-semibold group overflow-hidden"
            >
              <span className="relative z-10">Farmers</span>
              <div className="absolute inset-0 bg-gradient-to-r from-green-50 to-green-100 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-xl"></div>
            </Link>
            <Link
              to="/about"
              className="relative px-5 py-2.5 text-gray-700 hover:text-green-600 rounded-xl transition-all duration-300 font-semibold group overflow-hidden"
            >
              <span className="relative z-10">About</span>
              <div className="absolute inset-0 bg-gradient-to-r from-green-50 to-green-100 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-xl"></div>
            </Link>

            {/* Shopping Cart with Animation */}
            {isAuthenticated && user?.role === "consumer" && (
              <Link to="/checkout" className="relative ml-4 group">
                <div className="relative p-3 hover:bg-gradient-to-br from-green-50 to-green-100 rounded-xl transition-all duration-300">
                  <FaShoppingCart className="text-gray-700 group-hover:text-green-600 text-2xl transition-all duration-300 group-hover:scale-110" />
                  {cartItems.length > 0 && (
                    <>
                      <span className="absolute -top-1 -right-1 bg-gradient-to-r from-green-600 to-green-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-lg animate-bounce">
                        {cartItems.length}
                      </span>
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-400 rounded-full animate-ping opacity-75"></div>
                    </>
                  )}
                </div>
              </Link>
            )}

            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={toggleProfile}
                  className="group flex items-center space-x-3 px-5 py-2.5 bg-gradient-to-r from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-green-400"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-green-400 rounded-full blur-md opacity-50 group-hover:opacity-75 transition-opacity"></div>
                    <div className="relative w-10 h-10 bg-gradient-to-br from-green-600 to-green-500 rounded-full flex items-center justify-center">
                      <FaUser className="text-white text-lg" />
                    </div>
                  </div>
                  <span className="text-gray-800 font-bold">
                    {user?.name?.split(" ")[0]}
                  </span>
                </button>

                {isProfileOpen && (
                  <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-2xl py-2 border-2 border-green-100 overflow-hidden animate-fadeIn z-50">
                    {/* Profile Header */}
                    <div className="px-5 py-4 bg-gradient-to-br from-green-50 to-blue-50 border-b border-green-100">
                      <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Your Account</p>
                      <p className="text-sm font-bold text-gray-900 truncate mt-1">{user?.email}</p>
                      <span className="inline-block mt-2 px-3 py-1 text-xs font-bold text-white bg-gradient-to-r from-green-600 to-green-500 rounded-full shadow-md">
                        {user?.role?.toUpperCase()}
                      </span>
                    </div>

                    {/* Menu Items */}
                    <div className="py-2">
                      {user?.role === "admin" && (
                        <Link
                          to="/admin/dashboard"
                          className="group flex items-center px-5 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-green-50 hover:to-green-100 hover:text-green-600 transition-all duration-300 font-semibold"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <span className="mr-3 text-lg">📊</span>
                          <span>Admin Dashboard</span>
                        </Link>
                      )}

                      {user?.role === "farmer" && (
                        <Link
                          to="/farmer/dashboard"
                          className="group flex items-center px-5 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-green-50 hover:to-green-100 hover:text-green-600 transition-all duration-300 font-semibold"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <span className="mr-3 text-lg">🌾</span>
                          <span>Farmer Dashboard</span>
                        </Link>
                      )}

                      {user?.role !== "admin" && (
                        <>
                          <Link
                            to="/profile"
                            className="group flex items-center px-5 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-green-50 hover:to-green-100 hover:text-green-600 transition-all duration-300 font-semibold"
                            onClick={() => setIsProfileOpen(false)}
                          >
                            <span className="mr-3 text-lg">👤</span>
                            <span>Profile</span>
                          </Link>

                          <Link
                            to="/orders"
                            className="group flex items-center px-5 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-green-50 hover:to-green-100 hover:text-green-600 transition-all duration-300 font-semibold"
                            onClick={() => setIsProfileOpen(false)}
                          >
                            <span className="mr-3 text-lg">📦</span>
                            <span>Orders</span>
                          </Link>
                        </>
                      )}

                      <Link
                        to="/messages"
                        className="group flex items-center px-5 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-green-50 hover:to-green-100 hover:text-green-600 transition-all duration-300 font-semibold"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <span className="mr-3 text-lg">💬</span>
                        <span>Messages</span>
                      </Link>
                    </div>

                    {/* Logout Button */}
                    <div className="border-t border-green-100 px-3 py-2">
                      <button
                        onClick={() => {
                          handleLogout();
                          setIsProfileOpen(false);
                        }}
                        className="w-full flex items-center justify-center space-x-2 px-5 py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                      >
                        <FaSignOutAlt className="text-lg" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="relative group px-6 py-2.5 text-gray-700 hover:text-green-600 font-bold transition-all duration-300 overflow-hidden rounded-xl"
                >
                  <span className="relative z-10">Login</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-green-50 to-green-100 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-xl"></div>
                </Link>
                <Link
                  to="/register"
                  className="relative group px-6 py-2.5 bg-gradient-to-r from-green-600 to-green-500 text-white font-bold rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 overflow-hidden"
                >
                  <span className="relative z-10">Register</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-green-700 to-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-3">
            {isAuthenticated && user?.role === "consumer" && (
              <Link to="/checkout" className="relative group">
                <div className="p-2">
                  <FaShoppingCart className="text-gray-700 group-hover:text-green-600 text-xl transition-colors" />
                  {cartItems.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-gradient-to-r from-green-600 to-green-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-lg">
                      {cartItems.length}
                    </span>
                  )}
                </div>
              </Link>
            )}
            <button
              onClick={toggleMenu}
              className="relative p-3 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-xl transition-all duration-300 focus:outline-none"
            >
              {isMenuOpen ? (
                <FaTimes className="text-2xl transform rotate-0 transition-transform duration-300" />
              ) : (
                <FaBars className="text-2xl transition-transform duration-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-6 pb-6 animate-fadeIn">
            <div className="flex flex-col space-y-2 bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-4 border-2 border-green-100">
              {/* Navigation Links */}
              <Link
                to="/"
                className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-green-600 hover:bg-white rounded-xl transition-all duration-300 font-semibold"
                onClick={toggleMenu}
              >
                <span>🏠</span>
                <span>Home</span>
              </Link>
              <Link
                to="/products"
                className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-green-600 hover:bg-white rounded-xl transition-all duration-300 font-semibold"
                onClick={toggleMenu}
              >
                <span>🛒</span>
                <span>Products</span>
              </Link>
              <Link
                to="/farmers"
                className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-green-600 hover:bg-white rounded-xl transition-all duration-300 font-semibold"
                onClick={toggleMenu}
              >
                <span>👨‍🌾</span>
                <span>Farmers</span>
              </Link>
              <Link
                to="/about"
                className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-green-600 hover:bg-white rounded-xl transition-all duration-300 font-semibold"
                onClick={toggleMenu}
              >
                <span>ℹ️</span>
                <span>About</span>
              </Link>
              {/* Divider */}
              {isAuthenticated && <div className="h-0.5 bg-gradient-to-r from-transparent via-green-300 to-transparent my-2"></div>}

              {isAuthenticated ? (
                <>
                  {/* User Info */}
                  <div className="px-4 py-3 bg-white rounded-xl mb-2">
                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Signed in as</p>
                    <p className="text-sm font-bold text-gray-900 truncate mt-1">{user?.name}</p>
                    <span className="inline-block mt-2 px-3 py-1 text-xs font-bold text-white bg-gradient-to-r from-green-600 to-green-500 rounded-full shadow-md">
                      {user?.role?.toUpperCase()}
                    </span>
                  </div>

                  {user?.role === "admin" && (
                    <Link
                      to="/admin/dashboard"
                      className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-green-600 hover:bg-white rounded-xl transition-all duration-300 font-semibold"
                      onClick={toggleMenu}
                    >
                      <span>📊</span>
                      <span>Admin Dashboard</span>
                    </Link>
                  )}

                  {user?.role === "farmer" && (
                    <Link
                      to="/farmer/dashboard"
                      className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-green-600 hover:bg-white rounded-xl transition-all duration-300 font-semibold"
                      onClick={toggleMenu}
                    >
                      <span>🌾</span>
                      <span>Farmer Dashboard</span>
                    </Link>
                  )}

                  <Link
                    to="/profile"
                    className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-green-600 hover:bg-white rounded-xl transition-all duration-300 font-semibold"
                    onClick={toggleMenu}
                  >
                    <span>👤</span>
                    <span>Profile</span>
                  </Link>

                  <Link
                    to="/orders"
                    className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-green-600 hover:bg-white rounded-xl transition-all duration-300 font-semibold"
                    onClick={toggleMenu}
                  >
                    <span>📦</span>
                    <span>Orders</span>
                  </Link>

                  <Link
                    to="/messages"
                    className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:text-green-600 hover:bg-white rounded-xl transition-all duration-300 font-semibold"
                    onClick={toggleMenu}
                  >
                    <span>💬</span>
                    <span>Messages</span>
                  </Link>

                  <button
                    onClick={() => {
                      handleLogout();
                      toggleMenu();
                    }}
                    className="flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl mt-2"
                  >
                    <FaSignOutAlt />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <div className="flex flex-col space-y-2 mt-2">
                  <Link
                    to="/login"
                    className="flex items-center justify-center space-x-2 px-4 py-3 text-gray-700 hover:text-green-600 hover:bg-white rounded-xl transition-all duration-300 font-bold"
                    onClick={toggleMenu}
                  >
                    <span>🔐</span>
                    <span>Login</span>
                  </Link>
                  <Link
                    to="/register"
                    className="flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                    onClick={toggleMenu}
                  >
                    <span>✨</span>
                    <span>Register</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

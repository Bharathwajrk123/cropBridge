"use client";

import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../redux/slices/productSlice";
import { getAllFarmers } from "../redux/slices/farmerSlice";
import { getCategories } from "../redux/slices/categorySlice";
import ProductCard from "../components/ProductCard";
import FarmerCard from "../components/FarmerCard";
import Loader from "../components/Loader";
import { FaLeaf, FaUsers, FaShoppingBasket, FaHandshake, FaMapMarkerAlt } from "react-icons/fa";

const HomePage = () => {
  const dispatch = useDispatch();

  const { products, loading: productLoading } = useSelector(
    (state) => state.products
  );
  const { farmers, loading: farmerLoading } = useSelector(
    (state) => state.farmers
  );
  const { categories, loading: categoryLoading } = useSelector(
    (state) => state.categories
  );

  useEffect(() => {
    dispatch(getProducts({ limit: 8 }));
    dispatch(getAllFarmers());
    dispatch(getCategories());
  }, [dispatch]);

  return (
    <div>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-green-50 via-white to-green-50">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(34,197,94,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.05) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/50 z-0" />
        <div className="relative z-10 w-full py-20">
          <div className="max-w-4xl mx-auto text-center px-4">
            <div className="inline-flex items-center bg-gradient-to-r from-green-600 to-green-500 text-white text-sm font-bold rounded-full px-6 py-2 mb-8 shadow-xl animate-bounce">
              <span className="mr-2">🌟</span>
              <span className="uppercase tracking-wide">
                Locally Grown. Freshly Delivered.
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-8 text-gray-900 leading-tight">
              Connect Directly with
              <br />
              <span className="bg-gradient-to-r from-green-600 to-green-500 bg-clip-text text-transparent">
                Local Farmers
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Get fresh, locally grown produce delivered straight from farm to your table.
              Support local agriculture and enjoy healthy, seasonal variety.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link
                to="/products"
                className="group relative inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-white bg-gradient-to-r from-green-600 to-green-500 rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 hover:shadow-green-500/50 hover:scale-105"
              >
                <span className="relative z-10">🛒 Shop Now</span>
                <div className="absolute inset-0 bg-gradient-to-r from-green-700 to-green-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              </Link>
              <Link
                to="/farmers"
                className="inline-flex items-center justify-center px-10 py-4 text-lg font-bold text-green-600 bg-white border-2 border-green-600 rounded-2xl shadow-xl hover:bg-green-600 hover:text-white transition-all duration-300 hover:scale-105"
              >
                🌾 Meet Our Farmers
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-gradient-to-b from-white via-green-50/30 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-4 border border-green-200">
              ✨ Our Features
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
              Why Choose CropBridge?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Connecting communities with fresh, sustainable, and quality produce
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group relative bg-white p-8 rounded-3xl text-center transition-all duration-500 shadow-xl hover:shadow-2xl hover:-translate-y-3 border border-gray-100 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-24 h-24 bg-gradient-to-br from-green-600 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all duration-500">
                  <FaLeaf className="text-white text-4xl transform group-hover:rotate-12 transition-transform duration-500" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-green-600 transition-colors">Fresh & Local</h3>
                <p className="text-gray-600 leading-relaxed">
                  Get the freshest produce harvested directly from local farms.
                </p>
              </div>
            </div>

            <div className="group relative bg-white p-8 rounded-3xl text-center transition-all duration-500 shadow-xl hover:shadow-2xl hover:-translate-y-3 border border-gray-100 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all duration-500">
                  <FaUsers className="text-white text-4xl transform group-hover:rotate-12 transition-transform duration-500" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-blue-600 transition-colors">
                  Support Local Farmers
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Help sustain local agriculture and support farming families in
                  your community.
                </p>
              </div>
            </div>

            <div className="group relative bg-white p-8 rounded-3xl text-center transition-all duration-500 shadow-xl hover:shadow-2xl hover:-translate-y-3 border border-gray-100 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-24 h-24 bg-gradient-to-br from-orange-600 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all duration-500">
                  <FaShoppingBasket className="text-white text-4xl transform group-hover:rotate-12 transition-transform duration-500" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-orange-600 transition-colors">Seasonal Variety</h3>
                <p className="text-gray-600 leading-relaxed">
                  Discover a wide variety of seasonal fruits, vegetables, and farm
                  products.
                </p>
              </div>
            </div>

            <div className="group relative bg-white p-8 rounded-3xl text-center transition-all duration-500 shadow-xl hover:shadow-2xl hover:-translate-y-3 border border-gray-100 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all duration-500">
                  <FaHandshake className="text-white text-4xl transform group-hover:rotate-12 transition-transform duration-500" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-purple-600 transition-colors">
                  Direct Communication
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Connect directly with farmers to learn about their growing
                  practices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800">
              Featured Products
            </h2>
            <Link
              to="/products"
              className="text-green-600 hover:text-green-800 font-medium text-lg transition-all duration-300"
            >
              View All Products →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {productLoading ? (
              <div className="col-span-full flex justify-center py-12">
                <Loader />
              </div>
            ) : products.length > 0 ? (
              products
                .slice(0, 4)
                .map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))
            ) : (
              <div className="col-span-full text-center py-12">
                <h3 className="text-2xl font-semibold text-gray-700 mb-4">
                  No Featured Products Available
                </h3>
                <p className="text-gray-500 mb-6">
                  Check back soon for new products!
                </p>
                <Link
                  to="/products"
                  className="text-green-600 hover:text-green-800 font-medium"
                >
                  Browse All Products →
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-32 relative overflow-hidden bg-gradient-to-b from-white via-gray-50 to-white">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-400/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-600 to-green-500 text-white rounded-full font-bold text-sm mb-6 shadow-xl animate-bounce">
              <span className="text-lg">🛍️</span>
              <span>EXPLORE CATEGORIES</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 relative inline-block">
              Browse By Category
              <div className="absolute -bottom-3 left-0 right-0 h-1.5 bg-gradient-to-r from-green-600 via-green-500 to-green-600 rounded-full"></div>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mt-8">
              Discover fresh, organic produce organized for your convenience
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {categoryLoading ? (
              <div className="col-span-full flex justify-center py-12">
                <Loader />
              </div>
            ) : categories.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <h3 className="text-2xl font-semibold text-gray-700 mb-4">
                  Categories Coming Soon
                </h3>
                <p className="text-gray-500">
                  We're working on organizing our products into categories.
                </p>
              </div>
            ) : (
              categories.map((category, index) => (
                <Link
                  key={category._id}
                  to={`/products?category=${category._id}`}
                  className="group relative bg-white rounded-3xl text-center transition-all duration-500 hover:scale-105 overflow-hidden"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 0.1}s backwards`,
                    boxShadow: '0 10px 40px -10px rgba(0,0,0,0.1)'
                  }}
                >
                  {/* Gradient Border Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-green-400 via-blue-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-xl"></div>
                  
                  {/* Card Content */}
                  <div className="relative bg-white rounded-3xl p-8 border-2 border-gray-100 group-hover:border-transparent transition-all duration-500">
                    {/* Animated Background Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
                    
                    {/* Icon Container */}
                    <div className="relative z-10">
                      <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-green-100 to-green-50 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg group-hover:shadow-2xl">
                        <span className="text-5xl transform group-hover:scale-125 transition-transform duration-500 filter group-hover:drop-shadow-lg">
                          {category.icon}
                        </span>
                      </div>
                      
                      {/* Category Name */}
                      <h3 className="font-bold text-xl text-gray-800 group-hover:text-green-600 transition-colors duration-300 mb-2">
                        {category.name}
                      </h3>
                      
                      {/* Hover Effect Text */}
                      <div className="overflow-hidden max-h-0 group-hover:max-h-20 transition-all duration-500">
                        <p className="text-sm text-gray-600 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                          {category.description}
                        </p>
                      </div>

                      {/* Animated Arrow */}
                      <div className="mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                        <span className="inline-flex items-center text-green-600 font-semibold text-sm">
                          Explore
                          <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>

                    {/* Corner Decoration */}
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-green-400 to-transparent opacity-0 group-hover:opacity-20 rounded-bl-full transition-opacity duration-500"></div>
                  </div>

                  {/* Floating Sparkles Effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute top-4 right-4 w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>
                    <div className="absolute bottom-4 left-4 w-1.5 h-1.5 bg-green-400 rounded-full animate-ping delay-300"></div>
                    <div className="absolute top-1/2 right-8 w-1 h-1 bg-blue-400 rounded-full animate-ping delay-500"></div>
                  </div>
                </Link>
              ))
            )}
          </div>

          {/* View All Button */}
          {categories.length > 0 && (
            <div className="text-center mt-16">
              <Link
                to="/products"
                className="group inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-green-600 via-green-500 to-green-600 bg-size-200 bg-pos-0 hover:bg-pos-100 text-white text-lg font-bold rounded-2xl shadow-2xl hover:shadow-green-500/50 transform hover:scale-105 transition-all duration-500"
              >
                <span>View All Products</span>
                <svg className="w-6 h-6 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          )}
        </div>

        <style>{`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .bg-size-200 {
            background-size: 200% auto;
          }
          .bg-pos-0 {
            background-position: 0% center;
          }
          .bg-pos-100 {
            background-position: 100% center;
          }
          .delay-300 {
            animation-delay: 300ms;
          }
          .delay-500 {
            animation-delay: 500ms;
          }
          .delay-1000 {
            animation-delay: 1000ms;
          }
        `}</style>
      </section>

      <section className="py-32 bg-gradient-to-br from-green-50 via-white to-blue-50 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-green-300 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full font-semibold text-sm mb-4 border border-green-200">
                <span>🌾</span>
                <span>MEET THE GROWERS</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 relative inline-block">
                Our Farmers
                <div className="absolute -bottom-2 left-0 w-24 h-1.5 bg-gradient-to-r from-green-600 to-blue-600 rounded-full"></div>
              </h2>
              <p className="text-xl text-gray-600 mt-4 max-w-2xl">
                Meet the dedicated farmers bringing fresh, quality produce to your table
              </p>
            </div>
            <Link
              to="/farmers"
              className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-600 to-green-500 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl hover:shadow-green-500/50 transition-all duration-500 transform hover:scale-105"
            >
              <span>View All Farmers</span>
              <svg className="w-5 h-5 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {/* Farmers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {farmerLoading ? (
              <div className="col-span-full flex justify-center py-12">
                <Loader />
              </div>
            ) : farmers.length > 0 ? (
              farmers
                .slice(0, 3)
                .map((farmer, index) => (
                  <div
                    key={farmer._id}
                    className="group relative"
                    style={{
                      animation: `fadeInUp 0.6s ease-out ${index * 0.15}s backwards`
                    }}
                  >
                    {/* Glow Effect */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 rounded-3xl blur-xl opacity-0 group-hover:opacity-70 transition-opacity duration-700"></div>
                    
                    {/* Card */}
                    <div className="relative bg-white rounded-3xl shadow-xl border-2 border-gray-100 overflow-hidden transform transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl">
                      {/* Background Pattern */}
                      <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      
                      {/* Decorative Top Bar */}
                      <div className="h-2 bg-gradient-to-r from-green-600 via-green-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
                      
                      <div className="p-8 relative z-10">
                        {/* Farmer Avatar & Info */}
                        <div className="flex items-center gap-5 mb-6">
                          {/* Avatar with Animation */}
                          <div className="relative">
                            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-green-600 to-green-500 flex items-center justify-center shadow-lg group-hover:shadow-2xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                              <FaLeaf className="text-white text-4xl transform group-hover:rotate-12 transition-transform duration-500" />
                            </div>
                            {/* Status Badge */}
                            <div className="absolute -bottom-2 -right-2 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg border-2 border-white">
                              ✓ Active
                            </div>
                          </div>
                          
                          {/* Farmer Details */}
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold text-gray-900 group-hover:text-green-600 transition-colors duration-300 mb-2">
                              {farmer.name}
                            </h3>
                            {farmer.address && (
                              <div className="flex items-center text-gray-600 font-medium">
                                <FaMapMarkerAlt className="mr-2 text-green-600" />
                                <span>{farmer.address.city}, {farmer.address.state}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Stats Row */}
                        <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 rounded-2xl group-hover:bg-gradient-to-r group-hover:from-green-50 group-hover:to-blue-50 transition-all duration-500">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-green-600">Fresh</div>
                            <div className="text-sm text-gray-600">Quality</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-blue-600">Local</div>
                            <div className="text-sm text-gray-600">Sourced</div>
                          </div>
                        </div>

                        {/* CTA Button */}
                        <Link
                          to={`/farmers/${farmer._id}`}
                          className="block w-full bg-gradient-to-r from-green-600 to-green-500 text-white text-center py-4 rounded-xl font-bold shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 relative overflow-hidden group/btn"
                        >
                          <span className="relative z-10 flex items-center justify-center gap-2">
                            View Farm
                            <svg className="w-5 h-5 transform group-hover/btn:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                          </span>
                          <div className="absolute inset-0 bg-gradient-to-r from-green-700 to-green-600 transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-300 origin-left"></div>
                        </Link>
                      </div>

                      {/* Corner Sparkle */}
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className="w-3 h-3 bg-yellow-400 rounded-full animate-ping"></div>
                      </div>
                    </div>
                  </div>
                ))
            ) : (
              <div className="col-span-full">
                <div className="text-center py-20 bg-gradient-to-br from-white to-gray-50 rounded-3xl border-2 border-dashed border-gray-300">
                  <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                    <FaLeaf className="text-gray-400 text-4xl" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-700 mb-4">
                    No Farmers Available Yet
                  </h3>
                  <p className="text-xl text-gray-500 mb-8 max-w-md mx-auto">
                    We're actively connecting with local farmers. Check back soon!
                  </p>
                  <Link
                    to="/farmers"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-600 to-green-500 text-white font-bold rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                  >
                    <span>Stay Updated</span>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-green-500 to-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-8">Ready to Get Started?</h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto">
            Join our community today and start enjoying fresh, local produce
            while supporting farmers in your area.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link
              to="/register"
              className="btn bg-white text-green-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-bold text-lg"
            >
              Sign Up Now
            </Link>
            <Link
              to="/about"
              className="btn border-2 border-white text-white hover:bg-white hover:text-green-600 px-8 py-3 rounded-lg font-bold text-lg"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

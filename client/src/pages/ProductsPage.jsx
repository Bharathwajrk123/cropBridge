"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { getProducts } from "../redux/slices/productSlice";
import { getCategories } from "../redux/slices/categorySlice";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import { FaFilter, FaSearch, FaLeaf } from "react-icons/fa";

const ProductsPage = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  const { products, loading } = useSelector((state) => state.products);
  const { categories, loading: categoryLoading } = useSelector(
    (state) => state.categories
  );

  const [filters, setFilters] = useState({
    category: "",
    search: "",
    sort: "newest",
  });

  const [showFilters, setShowFilters] = useState(false);

  // Get categories and sync URL param
  useEffect(() => {
    dispatch(getCategories());

    const params = new URLSearchParams(location.search);
    const categoryParam = params.get("category");

    if (categoryParam) {
      setFilters((prev) => ({ ...prev, category: categoryParam }));
    }
  }, [dispatch, location.search]);

  // Debounced product fetching
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      const params = {};

      if (filters.category) {
        params.category = filters.category;
      }

      if (filters.search) {
        params.search = filters.search;
      }

      dispatch(getProducts(params));
    }, 1000); // delay of 1 second

    return () => clearTimeout(delayDebounce);
  }, [dispatch, filters.category, filters.search]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
  };

  const toggleFilters = () => {
    setShowFilters(!showFilters);
  };

  const sortedProducts = [...products].sort((a, b) => {
    if (filters.sort === "newest") {
      return new Date(b.createdAt) - new Date(a.createdAt);
    } else if (filters.sort === "price-low") {
      return a.price - b.price;
    } else if (filters.sort === "price-high") {
      return b.price - a.price;
    }
    return 0;
  });

  if (loading || categoryLoading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-green-600 to-blue-600 py-20 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-green-400/20 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-10">
            <span className="bg-white/20 text-white text-sm font-bold px-6 py-2 rounded-full inline-block mb-6">
              🥕 FRESH PRODUCTS
            </span>
            <h1 className="text-6xl md:text-7xl font-extrabold text-white mb-6">
              Browse <span className="text-yellow-300">Products</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Discover fresh, organic produce directly from local farmers
            </p>
          </div>

          {/* Search & Filter Bar */}
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <form onSubmit={handleSearchSubmit} className="flex-grow">
                <div className="relative group">
                  <div className="absolute inset-0 bg-white rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity"></div>
                  <div className="relative bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden">
                    <input
                      type="text"
                      name="search"
                      value={filters.search}
                      onChange={handleFilterChange}
                      placeholder="Search products..."
                      className="w-full px-8 py-5 pl-16 text-lg bg-transparent focus:outline-none text-gray-800 placeholder-gray-500"
                    />
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-500 rounded-xl flex items-center justify-center">
                        <FaSearch className="text-white text-lg" />
                      </div>
                    </div>
                  </div>
                </div>
              </form>

              {/* Sort & Filter Buttons */}
              <div className="flex gap-4">
                <div className="relative group">
                  <div className="absolute inset-0 bg-white rounded-2xl blur-lg opacity-30"></div>
                  <select
                    name="sort"
                    value={filters.sort}
                    onChange={handleFilterChange}
                    className="relative px-6 py-5 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl focus:outline-none text-gray-800 font-semibold cursor-pointer appearance-none pr-12"
                  >
                    <option value="newest">Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                <button
                  onClick={toggleFilters}
                  className="relative group/btn px-6 py-5 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-3 text-gray-800 font-bold">
                    <FaFilter className="text-lg" />
                    <span>Filters</span>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-500 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                </button>
              </div>
            </div>

            {/* Filter Panel */}
            {showFilters && (
              <div className="mt-6 relative group">
                <div className="absolute inset-0 bg-white rounded-2xl blur-lg opacity-30"></div>
                <div className="relative bg-white/95 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border-2 border-white/50">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold text-gray-900 flex items-center">
                      <span className="mr-2 text-3xl">🎯</span>
                      Filter Products
                    </h3>
                    <button
                      onClick={() => setFilters({ category: '', search: '', sort: 'newest' })}
                      className="text-green-600 hover:text-green-700 font-semibold text-sm flex items-center gap-2 transition-colors"
                    >
                      <span>🔄</span> Clear All
                    </button>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3">
                      🌿 Category
                    </label>
                    <select
                      name="category"
                      value={filters.category}
                      onChange={handleFilterChange}
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 text-gray-800 font-medium transition-colors"
                    >
                      <option value="">All Categories</option>
                      {categories.map((category) => (
                        <option key={category._id} value={category._id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-4 py-16">
        {sortedProducts.length > 0 ? (
          <>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-4">
                {filters.search || filters.category ? `Found ${sortedProducts.length} Product${sortedProducts.length !== 1 ? 's' : ''}` : 'All Products'}
              </h2>
              <p className="text-gray-600 text-lg">
                Fresh, organic products from trusted local farmers
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {sortedProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <div className="relative inline-block mb-8">
              <div className="absolute inset-0 bg-green-200 rounded-full blur-2xl opacity-30 animate-pulse"></div>
              <div className="relative w-32 h-32 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto shadow-2xl">
                <FaLeaf className="text-white text-6xl" />
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-4 text-gray-900">No Products Found</h3>
            <p className="text-gray-600 text-xl mb-8">
              Try adjusting your search or filter criteria.
            </p>
            <button
              onClick={() => setFilters({ category: '', search: '', sort: 'newest' })}
              className="bg-gradient-to-r from-green-600 to-green-500 text-white px-8 py-4 rounded-2xl font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              🔄 Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;

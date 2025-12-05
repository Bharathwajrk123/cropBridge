"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllFarmers } from "../redux/slices/farmerSlice";
import FarmerCard from "../components/FarmerCard";
import Loader from "../components/Loader";
import { FaSearch, FaLeaf } from "react-icons/fa";

const FarmersPage = () => {
  const dispatch = useDispatch();
  const { farmers, loading } = useSelector((state) => state.farmers);

  const [searchTerm, setSearchTerm] = useState("");
  const [filteredFarmers, setFilteredFarmers] = useState([]);

  useEffect(() => {
    dispatch(getAllFarmers());
  }, [dispatch]);

  useEffect(() => {
    if (farmers) {
      setFilteredFarmers(
        farmers.filter((farmer) =>
          farmer.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
  }, [farmers, searchTerm]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-green-600 to-blue-600 py-24 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-green-400/20 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <span className="bg-white/20 text-white text-sm font-bold px-6 py-2 rounded-full inline-block mb-6">
              🌾 MEET OUR FARMERS
            </span>
            <h1 className="text-6xl md:text-7xl font-extrabold text-white mb-6">
              Our <span className="text-yellow-300">Farmers</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-12 leading-relaxed">
              Connect with local farmers growing fresh, organic produce just for you
            </p>

            {/* Enhanced Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative group">
                <div className="absolute inset-0 bg-white rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity"></div>
                <div className="relative bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={handleSearchChange}
                    placeholder="Search farmers by name..."
                    className="w-full px-8 py-6 pl-16 text-lg bg-transparent focus:outline-none text-gray-800 placeholder-gray-500"
                  />
                  <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-500 rounded-xl flex items-center justify-center">
                      <FaSearch className="text-white text-lg" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-12 flex justify-center gap-8 flex-wrap">
              <div className="bg-white/20 backdrop-blur-lg rounded-2xl px-8 py-4">
                <div className="text-3xl font-extrabold text-white">{farmers?.length || 0}</div>
                <div className="text-white/80 font-medium">Registered Farmers</div>
              </div>
              <div className="bg-white/20 backdrop-blur-lg rounded-2xl px-8 py-4">
                <div className="text-3xl font-extrabold text-white">100%</div>
                <div className="text-white/80 font-medium">Organic Certified</div>
              </div>
              <div className="bg-white/20 backdrop-blur-lg rounded-2xl px-8 py-4">
                <div className="text-3xl font-extrabold text-white">24/7</div>
                <div className="text-white/80 font-medium">Support Available</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Farmers Grid */}
      <div className="container mx-auto px-4 py-16">
        {filteredFarmers.length > 0 ? (
          <>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-4">
                {searchTerm ? `Found ${filteredFarmers.length} Farmer${filteredFarmers.length !== 1 ? 's' : ''}` : 'Browse All Farmers'}
              </h2>
              <p className="text-gray-600 text-lg">
                Click on any farmer to view their farm and available products
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredFarmers.map((farmer) => (
                <FarmerCard key={farmer._id} farmer={farmer} />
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
            <h3 className="text-3xl font-bold mb-4 text-gray-900">No Farmers Found</h3>
            <p className="text-gray-600 text-xl mb-8">Try adjusting your search criteria or browse all farmers.</p>
            <button
              onClick={() => setSearchTerm('')}
              className="bg-gradient-to-r from-green-600 to-green-500 text-white px-8 py-4 rounded-2xl font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              🔄 Clear Search
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FarmersPage;

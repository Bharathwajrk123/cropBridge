import { Link } from "react-router-dom";
import { FaMapMarkerAlt, FaLeaf } from "react-icons/fa";

const FarmerCard = ({ farmer }) => {
  return (
    <div className="relative group">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-blue-400 rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-all duration-500"></div>
      
      {/* Card Content */}
      <div className="relative bg-white backdrop-blur-lg rounded-3xl shadow-xl border-2 border-gray-100 hover:border-green-200 overflow-hidden transition-all duration-300 group-hover:scale-[1.02] group-hover:shadow-2xl">
        {/* Decorative Top Bar */}
        <div className="h-2 bg-gradient-to-r from-green-500 via-blue-500 to-green-600"></div>
        
        <div className="p-8">
          <div className="flex items-center space-x-4 mb-6">
            {/* Farmer Avatar */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl blur-md opacity-50"></div>
              <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                <FaLeaf className="text-white text-4xl" />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-2 -right-2 bg-white rounded-full px-2 py-1 shadow-lg border-2 border-green-100">
                <span className="text-lg">🌾</span>
              </div>
            </div>
            
            {/* Farmer Info */}
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                {farmer.name}
              </h3>
              {farmer.address && (
                <div className="flex items-center text-gray-600 font-medium">
                  <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center mr-2">
                    <FaMapMarkerAlt className="text-green-600 text-sm" />
                  </div>
                  <span className="text-sm">
                    {farmer.address.city}, {farmer.address.state}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* View Farm Button */}
          <Link
            to={`/farmers/${farmer._id}`}
            className="group/btn relative block w-full bg-gradient-to-r from-green-600 to-blue-600 text-white text-center py-4 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 font-bold text-lg overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center">
              <span className="mr-2 text-xl">🚜</span>
              View Farm
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-green-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FarmerCard;

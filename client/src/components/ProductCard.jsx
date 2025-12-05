import { Link } from "react-router-dom";
import { placeholder } from "../assets";

const ProductCard = ({ product }) => {
  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = placeholder;
  };

  return (
    <div className="relative group cursor-pointer">
      <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-blue-400 rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-all duration-500"></div>
      
      <div className="relative bg-white backdrop-blur-lg rounded-3xl shadow-xl border-2 border-gray-100 hover:border-green-200 overflow-hidden transition-all duration-300 group-hover:scale-[1.02] group-hover:shadow-2xl">
        <div className="relative h-64 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
          {product.images && product.images.length > 0 ? (
            <img
              src={product.images[0]}
              alt={product.name}
              onError={handleImageError}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125 group-hover:rotate-2"
            />
          ) : (
            <img
              src={placeholder}
              alt="placeholder"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125 group-hover:rotate-2"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {product.isOrganic && (
            <div className="absolute top-4 right-4 bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-full shadow-xl backdrop-blur-sm flex items-center gap-2 font-bold text-sm">
              <span className="text-lg">🌿</span>
              <span>ORGANIC</span>
            </div>
          )}
        </div>

        <div className="p-6">
          <h3 className="text-2xl font-bold mb-2 text-gray-900 truncate group-hover:text-green-600 transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center text-gray-600 text-sm mb-4 font-medium">
            <div className="w-6 h-6 bg-blue-100 rounded-lg flex items-center justify-center mr-2">
              <span>📦</span>
            </div>
            <span>{product.category?.name || "General"}</span>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-4"></div>

          <div className="flex justify-between items-center">
            <div>
              <div className="text-3xl font-extrabold text-green-600">
                ₨{product.price.toFixed(2)}
              </div>
              <div className="text-gray-500 text-sm font-medium">per {product.unit}</div>
            </div>
            <Link
              to={`/products/${product._id}`}
              className="group/btn relative px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl font-bold hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10">View Details</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-green-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

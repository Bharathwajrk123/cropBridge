import { useState } from "react";
import { Link } from "react-router-dom";
import { FaLeaf, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { toast } from "react-toastify";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(email)) {
      toast.success("Subscribed successfully!");
      setEmail("");
    } else {
      toast.error("Please enter a valid email address.");
    }
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                <FaLeaf className="text-white text-2xl" />
              </div>
              <h3 className="text-2xl font-extrabold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">CropBridge</h3>
            </div>
            <p className="text-gray-300 leading-relaxed text-base">
              Connecting local farmers with consumers for fresh, sustainable
              produce.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 pb-3 border-b-2 border-green-500/30">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {["Home", "Products", "Farmers", "About Us"].map((text, i) => (
                <li key={i}>
                  <Link
                    to={`/${text.toLowerCase().replace(" ", "")}`}
                    className="text-gray-300 hover:text-green-400 transition-all duration-300 inline-flex items-center gap-2 group"
                  >
                    <span className="w-2 h-2 bg-green-500 rounded-full group-hover:w-3 transition-all"></span>
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 pb-3 border-b-2 border-green-500/30">
              For Farmers
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/login"
                  className="text-gray-300 hover:text-green-400 transition-all duration-300 inline-flex items-center gap-2 group"
                >
                  <span className="w-2 h-2 bg-green-500 rounded-full group-hover:w-3 transition-all"></span>
                  Sell Your Produce
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className="text-gray-300 hover:text-green-400 transition-all duration-300 inline-flex items-center gap-2 group"
                >
                  <span className="w-2 h-2 bg-green-500 rounded-full group-hover:w-3 transition-all"></span>
                  Create Account
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-green-400 transition-all duration-300 inline-flex items-center gap-2 group"
                >
                  <span className="w-2 h-2 bg-green-500 rounded-full group-hover:w-3 transition-all"></span>
                  Pricing & Commissions
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-green-400 transition-all duration-300 inline-flex items-center gap-2 group"
                >
                  <span className="w-2 h-2 bg-green-500 rounded-full group-hover:w-3 transition-all"></span>
                  Farmer Resources
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 pb-3 border-b-2 border-green-500/30">
              Support
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-green-400 transition-all duration-300 inline-flex items-center gap-2 group"
                >
                  <span className="w-2 h-2 bg-green-500 rounded-full group-hover:w-3 transition-all"></span>
                  Help Center
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-green-400 transition-all duration-300 inline-flex items-center gap-2 group"
                >
                  <span className="w-2 h-2 bg-green-500 rounded-full group-hover:w-3 transition-all"></span>
                  FAQs
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-green-400 transition-all duration-300 inline-flex items-center gap-2 group"
                >
                  <span className="w-2 h-2 bg-green-500 rounded-full group-hover:w-3 transition-all"></span>
                  Shipping & Delivery
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-green-400 transition-all duration-300 inline-flex items-center gap-2 group"
                >
                  <span className="w-2 h-2 bg-green-500 rounded-full group-hover:w-3 transition-all"></span>
                  Returns Policy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 pb-3 border-b-2 border-green-500/30">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-green-500/20 transition-colors">
                  <FaMapMarkerAlt className="text-green-400" />
                </div>
                <span className="text-gray-300 pt-2">KumbaKonam , Thanjavur , TamilNadu</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-green-500/20 transition-colors">
                  <FaPhone className="text-green-400" />
                </div>
                <span className="text-gray-300">8122938891</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-green-500/20 transition-colors">
                  <FaEnvelope className="text-green-400" />
                </div>
                <span className="text-gray-300 break-all">bwaj239@gmail.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 pb-3 border-b-2 border-green-500/30">
              Newsletter
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Subscribe for updates on fresh produce and local farmers.
            </p>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full px-4 py-3 rounded-xl bg-gray-800/50 text-white border-2 border-gray-700 focus:outline-none focus:border-green-500 transition-colors placeholder-gray-500"
                required
              />
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-green-500/50 transform hover:scale-105 transition-all duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-700/50 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-400 text-base">
              &copy; {currentYear} <span className="font-bold text-green-400">CropBridge</span>. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                Privacy Policy
              </a>
              <span className="text-gray-600">|</span>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                Terms of Service
              </a>
              <span className="text-gray-600">|</span>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
          <div className="mt-6 text-center">
            <p className="text-gray-500 text-sm">
              🌾 Supporting local agriculture and sustainable farming practices 🌱
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

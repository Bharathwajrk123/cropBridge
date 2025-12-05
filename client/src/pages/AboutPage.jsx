import { Link } from "react-router-dom";
import {
  FaLeaf,
  FaUsers,
  FaHandshake,
  FaShoppingBasket,
  FaCheck,
} from "react-icons/fa";
import { member1, member2, member3, member4, member5 } from "../assets";

const teamMembers = [
  {
    id: 1,
    name: "Ahad Ali",
    pic: member1,
    linkedin: "https://www.linkedin.com/in/ahadalireach/",
  },
  {
    id: 2,
    name: "Muteeb Haider",
    pic: member2,
    linkedin: "https://www.linkedin.com/in/mateeb-haider-233b6b254/",
  },

  {
    id: 3,
    name: "Ali Mahmood Rana",
    pic: member3,
    linkedin: "https://www.linkedin.com/in/ali-mahmood-rana-7093322a7/",
  },

  {
    id: 4,
    name: "Muhammad Basit",
    pic: member4,
    linkedin: "https://www.linkedin.com/in/muhammad-basit-nazir-2aba93254/",
  },

  {
    id: 5,
    name: "Kamran Azhar",
    pic: member5,
    linkedin: "https://www.linkedin.com/in/kamranazhar/",
  },
];

const AboutPage = () => {
  return (
    <div className="bg-gradient-to-b from-green-50 via-white to-blue-50">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        {/* Grid Pattern Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(34, 197, 94, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 197, 94, 0.1) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative z-10 w-full px-4 py-20">
          <div className="max-w-5xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-block animate-fadeIn">
              <div className="bg-gradient-to-r from-green-100 to-blue-100 text-green-800 text-sm font-bold rounded-full px-6 py-2.5 mb-8 shadow-xl border-2 border-green-200 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-green-200 to-blue-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative uppercase tracking-widest flex items-center space-x-2">
                  <span>🌱</span>
                  <span>Our Story</span>
                </span>
              </div>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-8 animate-fadeIn">
              <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                About CropBridge
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl lg:text-3xl text-gray-700 mb-12 max-w-4xl mx-auto leading-relaxed font-medium animate-fadeIn">
              Connecting local farmers with consumers to promote{" "}
              <span className="text-green-600 font-bold">sustainable agriculture</span> and
              strengthen <span className="text-blue-600 font-bold">community bonds</span>.
            </p>

            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-16 animate-fadeIn">
              <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-xl border-2 border-green-100 hover:scale-105 transition-transform duration-300">
                <div className="text-4xl font-extrabold text-green-600 mb-2">1000+</div>
                <div className="text-sm text-gray-600 font-semibold">Happy Farmers</div>
              </div>
              <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-xl border-2 border-blue-100 hover:scale-105 transition-transform duration-300">
                <div className="text-4xl font-extrabold text-blue-600 mb-2">5000+</div>
                <div className="text-sm text-gray-600 font-semibold">Active Consumers</div>
              </div>
              <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-xl border-2 border-green-100 hover:scale-105 transition-transform duration-300">
                <div className="text-4xl font-extrabold text-green-600 mb-2">10K+</div>
                <div className="text-sm text-gray-600 font-semibold">Products Sold</div>
              </div>
              <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-xl border-2 border-blue-100 hover:scale-105 transition-transform duration-300">
                <div className="text-4xl font-extrabold text-blue-600 mb-2">100%</div>
                <div className="text-sm text-gray-600 font-semibold">Organic</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <div className="container mx-auto px-4 py-24">
        <section className="relative">
          <div className="max-w-7xl mx-auto">
            <div className="bg-gradient-to-br from-white via-green-50 to-blue-50 backdrop-blur-xl shadow-2xl p-12 md:p-16 rounded-3xl border-2 border-green-100 relative overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-green-200 rounded-full blur-3xl opacity-20 -mr-32 -mt-32"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-200 rounded-full blur-3xl opacity-20 -ml-32 -mb-32"></div>

              <div className="relative flex flex-col md:flex-row items-center gap-12">
                <div className="md:w-1/2 text-center md:text-left space-y-6">
                  <div className="inline-block">
                    <span className="bg-gradient-to-r from-green-600 to-green-500 text-white text-sm font-bold px-4 py-2 rounded-full">
                      🎯 OUR MISSION
                    </span>
                  </div>
                  <h2 className="text-5xl font-extrabold bg-gradient-to-r from-green-700 to-blue-600 bg-clip-text text-transparent leading-tight">
                    Connecting Communities, Growing Together
                </h2>
                <p className="text-gray-800 text-lg leading-relaxed">
                  CropBridge was founded with a <span className="font-bold text-green-600">simple yet powerful mission</span>:
                  to create a direct link between local farmers and consumers.
                  We believe everyone deserves access to <span className="font-bold">fresh, locally grown
                  produce</span> and farmers deserve <span className="font-bold text-blue-600">fair compensation</span>.
                </p>
                  <p className="text-gray-800 text-lg leading-relaxed">
                    By eliminating middlemen and creating a <span className="font-bold text-green-600">transparent
                    marketplace</span>, we're building a sustainable food system that
                    benefits both producers and consumers while <span className="font-bold">reducing
                    environmental impact</span>.
                  </p>
                  
                  {/* Quick Stats */}
                  <div className="flex flex-wrap gap-4 pt-4">
                    <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-md">
                      <span className="text-2xl">🌾</span>
                      <span className="text-sm font-bold text-gray-700">Direct Trade</span>
                    </div>
                    <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-md">
                      <span className="text-2xl">♻️</span>
                      <span className="text-sm font-bold text-gray-700">Sustainable</span>
                    </div>
                    <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-md">
                      <span className="text-2xl">🤝</span>
                      <span className="text-sm font-bold text-gray-700">Community First</span>
                    </div>
                  </div>
                </div>

                <div className="md:w-1/2 flex justify-center">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-blue-500 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity animate-pulse"></div>
                    <div className="relative w-72 h-72 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center shadow-2xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                      <FaLeaf className="text-white text-9xl transform group-hover:rotate-12 transition-transform duration-500" />
                    </div>
                    {/* Floating Icons */}
                    <div className="absolute top-0 right-0 bg-white p-3 rounded-full shadow-xl animate-bounce">
                      <FaUsers className="text-green-600 text-2xl" />
                    </div>
                    <div className="absolute bottom-0 left-0 bg-white p-3 rounded-full shadow-xl animate-bounce animation-delay-2000">
                      <FaShoppingBasket className="text-blue-600 text-2xl" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-24">
          <div className="text-center mb-16">
            <span className="bg-gradient-to-r from-blue-100 to-green-100 text-blue-800 text-sm font-bold px-6 py-2 rounded-full inline-block mb-6">
              💡 SIMPLE PROCESS
            </span>
            <h2 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Three easy steps to connect farmers with fresh food lovers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
            {/* Step 1 */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-green-200 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="relative bg-white/90 backdrop-blur-lg p-10 rounded-3xl shadow-2xl border-2 border-green-100 hover:scale-105 transition-all duration-500">
                <div className="absolute -top-6 -left-6 w-12 h-12 bg-gradient-to-br from-green-600 to-green-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-xl">
                  1
                </div>
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">
                    <FaUsers className="text-white text-4xl" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">🤝 Connect</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Farmers create profiles showcasing their farms, growing
                    practices, and available produce. Consumers browse and discover
                    local farms in their area.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative group md:mt-12">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-200 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="relative bg-white/90 backdrop-blur-lg p-10 rounded-3xl shadow-2xl border-2 border-blue-100 hover:scale-105 transition-all duration-500">
                <div className="absolute -top-6 -left-6 w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-xl">
                  2
                </div>
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">
                    <FaShoppingBasket className="text-white text-4xl" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">🛒 Order</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Consumers browse available products, select items, and place
                    orders directly with farmers. Choose between pickup or delivery
                    options.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative group md:mt-24">
              <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-blue-200 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="relative bg-white/90 backdrop-blur-lg p-10 rounded-3xl shadow-2xl border-2 border-green-100 hover:scale-105 transition-all duration-500">
                <div className="absolute -top-6 -left-6 w-12 h-12 bg-gradient-to-br from-green-600 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-xl">
                  3
                </div>
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">
                    <FaHandshake className="text-white text-4xl" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">✨ Enjoy</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Receive fresh, locally grown produce directly from farmers.
                    Build relationships with the people who grow your food and
                    support your local economy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 bg-gradient-to-br from-gray-50 to-green-50 rounded-3xl">
          <div className="text-center mb-16">
            <span className="bg-gradient-to-r from-green-100 to-blue-100 text-green-800 text-sm font-bold px-6 py-2 rounded-full inline-block mb-6">
              ⭐ WHY CHOOSE US
            </span>
            <h2 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Benefits for Everyone
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Creating value for both farmers and consumers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-7xl mx-auto">
            {/* For Consumers */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-green-600 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative bg-white backdrop-blur-lg p-10 rounded-3xl shadow-2xl border-2 border-green-100 hover:scale-[1.02] transition-all duration-300">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-500 rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-2xl">🛒</span>
                  </div>
                  <h3 className="text-3xl font-bold text-green-700">
                    For Consumers
                  </h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start group/item">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5 group-hover/item:scale-110 transition-transform">
                      <FaCheck className="text-green-600 text-xs" />
                    </div>
                    <span className="text-gray-700 leading-relaxed group-hover/item:text-green-700 transition-colors">
                      <strong>Fresher, more nutritious</strong> produce delivered from farm to table
                    </span>
                  </li>
                  <li className="flex items-start group/item">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5 group-hover/item:scale-110 transition-transform">
                      <FaCheck className="text-green-600 text-xs" />
                    </div>
                    <span className="text-gray-700 leading-relaxed group-hover/item:text-green-700 transition-colors">
                      <strong>Complete transparency</strong> about where your food comes from and how it's grown
                    </span>
                  </li>
                  <li className="flex items-start group/item">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5 group-hover/item:scale-110 transition-transform">
                      <FaCheck className="text-green-600 text-xs" />
                    </div>
                    <span className="text-gray-700 leading-relaxed group-hover/item:text-green-700 transition-colors">
                      <strong>Support local economy</strong> and sustainable farming practices
                    </span>
                  </li>
                  <li className="flex items-start group/item">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5 group-hover/item:scale-110 transition-transform">
                      <FaCheck className="text-green-600 text-xs" />
                    </div>
                    <span className="text-gray-700 leading-relaxed group-hover/item:text-green-700 transition-colors">
                      <strong>Reduced carbon footprint</strong> from shorter supply chains
                    </span>
                  </li>
                  <li className="flex items-start group/item">
                    <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5 group-hover/item:scale-110 transition-transform">
                      <FaCheck className="text-green-600 text-xs" />
                    </div>
                    <span className="text-gray-700 leading-relaxed group-hover/item:text-green-700 transition-colors">
                      <strong>Direct communication</strong> with the farmers who grow your food
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* For Farmers */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative bg-white backdrop-blur-lg p-10 rounded-3xl shadow-2xl border-2 border-blue-100 hover:scale-[1.02] transition-all duration-300">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-2xl">🌾</span>
                  </div>
                  <h3 className="text-3xl font-bold text-blue-700">
                    For Farmers
                  </h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start group/item">
                    <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5 group-hover/item:scale-110 transition-transform">
                      <FaCheck className="text-blue-600 text-xs" />
                    </div>
                    <span className="text-gray-700 leading-relaxed group-hover/item:text-blue-700 transition-colors">
                      <strong>Higher profit margins</strong> by selling directly to consumers
                    </span>
                  </li>
                  <li className="flex items-start group/item">
                    <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5 group-hover/item:scale-110 transition-transform">
                      <FaCheck className="text-blue-600 text-xs" />
                    </div>
                    <span className="text-gray-700 leading-relaxed group-hover/item:text-blue-700 transition-colors">
                      <strong>Stable local market</strong> for your fresh products
                    </span>
                  </li>
                  <li className="flex items-start group/item">
                    <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5 group-hover/item:scale-110 transition-transform">
                      <FaCheck className="text-blue-600 text-xs" />
                    </div>
                    <span className="text-gray-700 leading-relaxed group-hover/item:text-blue-700 transition-colors">
                      <strong>Reduced waste</strong> through better demand planning
                    </span>
                  </li>
                  <li className="flex items-start group/item">
                    <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5 group-hover/item:scale-110 transition-transform">
                      <FaCheck className="text-blue-600 text-xs" />
                    </div>
                    <span className="text-gray-700 leading-relaxed group-hover/item:text-blue-700 transition-colors">
                      <strong>Showcase your practices</strong> and build your farm's brand
                    </span>
                  </li>
                  <li className="flex items-start group/item">
                    <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5 group-hover/item:scale-110 transition-transform">
                      <FaCheck className="text-blue-600 text-xs" />
                    </div>
                    <span className="text-gray-700 leading-relaxed group-hover/item:text-blue-700 transition-colors">
                      <strong>Direct customer feedback</strong> to improve your offerings
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Our Team Section */}
        <section className="py-24 relative mb-32">
          <div className="text-center mb-16">
            <span className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 text-sm font-bold px-6 py-2 rounded-full inline-block mb-6">
              👥 MEET THE TEAM
            </span>
            <h2 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              The People Behind KisanBazar
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Passionate individuals working to revolutionize farming and food distribution
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl blur-lg opacity-0 group-hover:opacity-30 transition-all duration-500"></div>
                <div className="relative bg-white backdrop-blur-lg p-8 rounded-3xl shadow-xl border-2 border-gray-100 hover:border-purple-200 hover:scale-105 transition-all duration-300">
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full blur-md opacity-50"></div>
                    <img
                      src={member.pic}
                      alt={member.name}
                      className="relative w-28 h-28 rounded-full mx-auto object-cover border-4 border-white shadow-lg"
                    />
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-white rounded-full px-3 py-1 shadow-lg border-2 border-gray-100">
                      <span className="text-xl">🌾</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold mb-4 text-gray-900 text-center">
                    {member.name}
                  </h3>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-2 px-4 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300"
                  >
                    <svg
                      className="w-4 h-4 mr-2"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.28c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm13.5 10.28h-3v-4.5c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.58h-3v-9h2.89v1.23h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.59v4.72z" />
                    </svg>
                    LinkedIn
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Join Community CTA Section */}
        <section className="relative py-24 bg-gradient-to-br from-green-500 to-blue-600 rounded-3xl overflow-hidden mb-8">
          {/* Animated Background Elements */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-blob"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-green-400/20 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
          
          <div className="relative text-center px-6">
            <span className="bg-white/20 text-white text-sm font-bold px-6 py-2 rounded-full inline-block mb-6">
              🎉 JOIN US TODAY
            </span>
            <h2 className="text-5xl md:text-6xl font-extrabold mb-6 text-white">
              Become Part of the Revolution
            </h2>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-12 leading-relaxed">
              Whether you're a <span className="font-bold">🌾 farmer</span> looking to expand your customer base or a{" "}
              <span className="font-bold">🛒 consumer</span> seeking fresh, local produce, CropBridge connects you to the community.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link
                to="/register"
                className="group relative bg-white text-green-600 px-10 py-5 rounded-2xl text-xl font-bold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center">
                  <span className="mr-2 text-2xl">🚀</span>
                  Sign Up Now
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              <Link
                to="/products"
                className="group relative bg-transparent border-4 border-white text-white px-10 py-5 rounded-2xl text-xl font-bold hover:bg-white hover:text-green-600 transform hover:scale-105 transition-all duration-300"
              >
                <span className="flex items-center justify-center">
                  <span className="mr-2 text-2xl">🌿</span>
                  Browse Products
                </span>
              </Link>
            </div>
            
            {/* Stats Row */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-6">
                <div className="text-4xl font-extrabold text-white mb-2">1000+</div>
                <div className="text-white/80 font-medium">🌾 Farmers</div>
              </div>
              <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-6">
                <div className="text-4xl font-extrabold text-white mb-2">5000+</div>
                <div className="text-white/80 font-medium">🛒 Consumers</div>
              </div>
              <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-6">
                <div className="text-4xl font-extrabold text-white mb-2">10K+</div>
                <div className="text-white/80 font-medium">🥕 Products</div>
              </div>
              <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-6">
                <div className="text-4xl font-extrabold text-white mb-2">100%</div>
                <div className="text-white/80 font-medium">♻️ Organic</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;

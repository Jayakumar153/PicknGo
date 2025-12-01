import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SearchTrips = () => {
  const navigate = useNavigate();
  const [searchType, setSearchType] = useState("rides");
  const [filters, setFilters] = useState({
    from: "",
    to: "",
    date: "",
    seats: 1,
    weight: "",
    priceRange: [0, 5000],
  });

  const [searchResults, setSearchResults] = useState([
    {
      id: 1,
      type: "ride",
      driver: "Raj Kumar",
      from: "Delhi",
      to: "Jaipur",
      date: "2024-01-15",
      time: "08:00 AM",
      price: 800,
      seats: 3,
      rating: 4.8,
      car: "Toyota Innova",
      verified: true,
      carImage: "🚗",
      amenities: ["AC", "Music", "Charging"],
      duration: "6h 30m",
    },
    {
      id: 2,
      type: "delivery",
      sender: "Priya Sharma",
      from: "Mumbai",
      to: "Pune",
      date: "2024-01-15",
      time: "10:30 AM",
      price: 250,
      weight: "5kg",
      rating: 4.9,
      vehicle: "Motorcycle",
      verified: true,
      vehicleImage: "🏍️",
      deliveryType: "Express",
      estimatedDelivery: "Same day",
    },
    {
      id: 3,
      type: "ride",
      driver: "Amit Singh",
      from: "Bangalore",
      to: "Chennai",
      date: "2024-01-16",
      time: "02:15 PM",
      price: 1200,
      seats: 2,
      rating: 4.7,
      car: "Maruti Swift",
      verified: false,
      carImage: "🚙",
      amenities: ["AC", "USB Ports"],
      duration: "5h 45m",
    },
    {
      id: 4,
      type: "delivery",
      sender: "Deepak Verma",
      from: "Hyderabad",
      to: "Vijayawada",
      date: "2024-01-17",
      time: "09:00 AM",
      price: 180,
      weight: "3kg",
      rating: 4.6,
      vehicle: "Car",
      verified: true,
      vehicleImage: "🚘",
      deliveryType: "Standard",
      estimatedDelivery: "Next day",
    },
    {
      id: 5,
      type: "ride",
      driver: "Sneha Patel",
      from: "Chennai",
      to: "Bangalore",
      date: "2024-01-15",
      time: "07:00 PM",
      price: 900,
      seats: 4,
      rating: 4.9,
      car: "Honda City",
      verified: true,
      carImage: "🚗",
      amenities: ["AC", "WiFi", "Snacks"],
      duration: "6h 15m",
    },
    {
      id: 6,
      type: "delivery",
      sender: "Rohan Mehta",
      from: "Delhi",
      to: "Chandigarh",
      date: "2024-01-16",
      time: "11:00 AM",
      price: 320,
      weight: "8kg",
      rating: 4.5,
      vehicle: "SUV",
      verified: true,
      vehicleImage: "🚙",
      deliveryType: "Express",
      estimatedDelivery: "Same day",
    },
  ]);

  const popularRoutes = [
    { from: "Delhi", to: "Jaipur" },
    { from: "Mumbai", to: "Pune" },
    { from: "Bangalore", to: "Chennai" },
    { from: "Hyderabad", to: "Vijayawada" },
    { from: "Kolkata", to: "Bhubaneswar" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching with filters:", filters);
    // Implement actual filtering logic here
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const toggleSearchType = (type) => {
    setSearchType(type);
  };

  const handleBookRide = (trip) => {
    navigate("/Passenger-Verification", {
      state: {
        selectedTrip: trip,
        initialPassengers: filters.seats,
      },
    });
  };

  const clearFilters = () => {
    setFilters({
      from: "",
      to: "",
      date: "",
      seats: 1,
      weight: "",
      priceRange: [0, 5000],
    });
  };

  const swapLocations = () => {
    setFilters((prev) => ({
      ...prev,
      from: prev.to,
      to: prev.from,
    }));
  };

  // Filter results based on searchType and other filters
  const filteredResults = searchResults.filter((item) => {
    const matchesType = item.type === (searchType === "rides" ? "ride" : "delivery");
    const matchesFrom = !filters.from || item.from.toLowerCase().includes(filters.from.toLowerCase());
    const matchesTo = !filters.to || item.to.toLowerCase().includes(filters.to.toLowerCase());
    const matchesDate = !filters.date || item.date === filters.date;
    const matchesSeats = !filters.seats || item.seats >= filters.seats;
    const matchesWeight = !filters.weight || item.weight === filters.weight;
    const matchesPrice = item.price >= filters.priceRange[0] && item.price <= filters.priceRange[1];
    return matchesType && matchesFrom && matchesTo && matchesDate && matchesSeats && matchesWeight && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Hero Search Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-indigo-600 font-bold text-xl shadow-lg">
                P
              </div>
              <h1 className="text-4xl font-bold text-white">PickNGo</h1>
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">
              Share Rides & Deliver Parcels
            </h2>
            <p className="text-indigo-100 text-lg">
              Connect with travelers and send packages across India
            </p>
          </div>

          {/* Search Form */}
          <div className="bg-white rounded-2xl p-6 shadow-2xl border border-white/20 backdrop-blur-sm">
            <div className="flex gap-3 mb-6">
              <button
                onClick={() => toggleSearchType("rides")}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 ${
                  searchType === "rides"
                    ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                <span>🚗</span>
                Find Rides
              </button>
              <button
                onClick={() => toggleSearchType("deliveries")}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 ${
                  searchType === "deliveries"
                    ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                <span>📦</span>
                Parcel Delivery
              </button>
            </div>

            <form onSubmit={handleSearch} className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                {/* From Location */}
                <div className="relative">
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <div className="w-2 h-4 bg-indigo-500 rounded-full"></div>
                    From
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={filters.from}
                      onChange={(e) => handleFilterChange("from", e.target.value)}
                      placeholder="Leaving from..."
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300 bg-gray-50 hover:bg-white"
                    />
                    <span className="absolute right-3 top-3 text-gray-400 text-lg">📍</span>
                  </div>
                </div>

                {/* Swap Button */}
                <div className="flex items-end justify-center">
                  <button
                    type="button"
                    onClick={swapLocations}
                    className="bg-gray-100 hover:bg-gray-200 p-3 rounded-full transition-all duration-300 hover:scale-110"
                  >
                    <span className="text-lg">🔄</span>
                  </button>
                </div>

                {/* To Location */}
                <div className="relative">
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <div className="w-2 h-4 bg-purple-500 rounded-full"></div>
                    To
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={filters.to}
                      onChange={(e) => handleFilterChange("to", e.target.value)}
                      placeholder="Going to..."
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 bg-gray-50 hover:bg-white"
                    />
                    <span className="absolute right-3 top-3 text-gray-400 text-lg">🏁</span>
                  </div>
                </div>

                {/* Date */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <div className="w-2 h-4 bg-pink-500 rounded-full"></div>
                    {searchType === "rides" ? "Travel Date" : "Send Date"}
                  </label>
                  <input
                    type="date"
                    value={filters.date}
                    onChange={(e) => handleFilterChange("date", e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all duration-300 bg-gray-50 hover:bg-white"
                  />
                </div>

                {/* Passengers or Weight */}
                {searchType === "rides" ? (
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                      <div className="w-2 h-4 bg-blue-500 rounded-full"></div>
                      Passengers
                    </label>
                    <select
                      value={filters.seats}
                      onChange={(e) => handleFilterChange("seats", e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 bg-gray-50 hover:bg-white"
                    >
                      {[1, 2, 3, 4].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? "Passenger" : "Passengers"}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                      <div className="w-2 h-4 bg-green-500 rounded-full"></div>
                      Package Weight
                    </label>
                    <select
                      value={filters.weight}
                      onChange={(e) => handleFilterChange("weight", e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-300 bg-gray-50 hover:bg-white"
                    >
                      <option value="">Select weight</option>
                      <option value="0-2kg">0-2 kg</option>
                      <option value="2-5kg">2-5 kg</option>
                      <option value="5-10kg">5-10 kg</option>
                      <option value="10kg+">10+ kg</option>
                    </select>
                  </div>
                )}

                {/* Search Button */}
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white py-3 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                  >
                    <span className="text-xl">🔍</span>
                    Search {searchType === "rides" ? "Rides" : "Deliveries"}
                  </button>
                </div>
              </div>
            </form>

            {/* Popular Routes */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="text-sm font-semibold text-gray-600 mb-3 flex items-center gap-2">
                <span>🔥</span>
                Popular Routes:
              </h3>
              <div className="flex flex-wrap gap-2">
                {popularRoutes.map((route, index) => (
                  <button
                    key={route.from + route.to}
                    onClick={() => {
                      handleFilterChange("from", route.from);
                      handleFilterChange("to", route.to);
                    }}
                    className="bg-gradient-to-r from-indigo-100 to-purple-100 hover:from-indigo-200 hover:to-purple-200 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border border-indigo-200 hover:border-indigo-300"
                  >
                    {route.from} → {route.to}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Results Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-3">
              <div className="w-3 h-8 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full"></div>
              Available {searchType === "rides" ? "Rides" : "Deliveries"}
            </h2>
            <p className="text-gray-600 flex items-center gap-2">
              <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm font-medium">
                {filteredResults.length} options found
              </span>
              • Sort by: <span className="font-semibold text-indigo-600">Recommended</span>
            </p>
          </div>
          <div className="flex gap-3">
            <select className="px-4 py-2 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 bg-white shadow-sm">
              <option>Sort by: Recommended</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Departure Time</option>
              <option>Rating</option>
            </select>
            <button className="px-6 py-2 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-colors flex items-center gap-2">
              <span>🔄</span>
              Refresh
            </button>
          </div>
        </div>

        {/* Results Grid - Card Layout */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredResults.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="flex flex-col h-full">
                {/* Header with Image and Info */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center text-white text-2xl ${
                        item.type === "ride"
                          ? "bg-gradient-to-br from-indigo-500 to-purple-500"
                          : "bg-gradient-to-br from-green-500 to-emerald-500"
                      }`}
                    >
                      {item.type === "ride" ? item.carImage : item.vehicleImage}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 text-lg">
                        {item.type === "ride" ? item.driver : item.sender}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {item.type === "ride" ? item.car : item.vehicle}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-indigo-600 mb-1">
                      ₹{item.price}
                    </div>
                    <div className="text-xs text-gray-500">
                      per {item.type === "ride" ? "person" : "package"}
                    </div>
                  </div>
                </div>

                {/* Rating and Verification */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
                    <span>⭐</span>
                    <span>{item.rating}</span>
                  </div>
                  {item.verified && (
                    <div className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                      <span>✅</span>
                      Verified
                    </div>
                  )}
                  {item.type === "ride" ? (
                    <div
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        item.seats > 2
                          ? "bg-green-100 text-green-600"
                          : item.seats > 1
                          ? "bg-orange-100 text-orange-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {item.seats} seats left
                    </div>
                  ) : (
                    <div className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                      {item.deliveryType}
                    </div>
                  )}
                </div>

                {/* Route Information */}
                <div className="mb-4 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-center">
                      <div className="text-sm font-bold text-indigo-700">{item.from}</div>
                      <div className="text-xs text-gray-500">From</div>
                    </div>
                    <div className="flex flex-col items-center mx-2">
                      <div className="text-sm text-gray-500 font-medium">
                        {item.type === "ride" ? item.duration : item.estimatedDelivery}
                      </div>
                      <div className="w-12 h-px bg-indigo-300 my-1"></div>
                      <div className="text-xs text-indigo-500 font-semibold">
                        {item.type === "ride" ? "Travel Time" : "Delivery"}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-bold text-purple-700">{item.to}</div>
                      <div className="text-xs text-gray-500">To</div>
                    </div>
                  </div>
                  <div className="text-center text-xs text-gray-500 flex items-center justify-center gap-4">
                    <span>📅 {item.date}</span>
                    <span>⏰ {item.time}</span>
                  </div>
                </div>

                {/* Amenities or Delivery Details */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {item.type === "ride" ? (
                      item.amenities.map((amenity, index) => (
                        <span
                          key={index}
                          className="bg-white border border-gray-200 text-gray-600 text-xs px-3 py-1 rounded-lg font-medium"
                        >
                          {amenity}
                        </span>
                      ))
                    ) : (
                      <span className="bg-white border border-gray-200 text-gray-600 text-xs px-3 py-1 rounded-lg font-medium">
                        ⚖️ {item.weight}
                      </span>
                    )}
                  </div>
                </div>

                {/* Book/Send Button */}
                <div className="mt-auto">
                  <button
                    onClick={() => item.type === "ride" && handleBookRide(item)}
                    disabled={item.type !== "ride"}
                    className={`w-full py-3 rounded-xl font-bold text-white transition-all duration-300 transform group-hover:scale-105 shadow-lg group-hover:shadow-xl ${
                      item.type === "ride"
                        ? "bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600"
                        : "bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 cursor-not-allowed opacity-75"
                    }`}
                  >
                    {item.type === "ride" ? "Book This Ride" : "Send Package"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results State */}
        {filteredResults.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="w-24 h-24 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center text-4xl mb-6 mx-auto">
              🔍
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">
              No {searchType === "rides" ? "rides" : "deliveries"} found
            </h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Try adjusting your search criteria or browse popular routes
            </p>
            <button
              onClick={clearFilters}
              className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-8 py-3 rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* Features Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Why Choose <span className="text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text">PickNGo</span>?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center text-white text-2xl mb-4 mx-auto shadow-lg">
                🚗
              </div>
              <h4 className="font-bold text-gray-800 mb-3 text-lg">Ride Sharing</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                Share rides with verified travelers and split costs for affordable travel
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center text-white text-2xl mb-4 mx-auto shadow-lg">
                📦
              </div>
              <h4 className="font-bold text-gray-800 mb-3 text-lg">Parcel Delivery</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                Send packages with trusted travelers at fraction of courier costs
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center text-white text-2xl mb-4 mx-auto shadow-lg">
                🛡️
              </div>
              <h4 className="font-bold text-gray-800 mb-3 text-lg">Safe & Verified</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                All users and deliveries are verified for your safety and peace of mind
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center text-white text-2xl mb-4 mx-auto shadow-lg">
                💰
              </div>
              <h4 className="font-bold text-gray-800 mb-3 text-lg">Cost Effective</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                Save up to 70% compared to traditional travel and courier services
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchTrips;

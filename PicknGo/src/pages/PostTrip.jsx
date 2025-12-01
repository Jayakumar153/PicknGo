import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PostTrip = () => {

  const navigate = useNavigate()
  const [tripType, setTripType] = useState('rideSharing');
  const [formData, setFormData] = useState({
    startLocation: '',
    endLocation: '',
    date: '',
    time: '',
    vehicleType: '',
    seatsAvailable: '',
    parcelCapacity: '',
    notes: ''
  });

  

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleTripTypeChange = (type) => {
    setTripType(type);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      
       console.log('Trip Data:', { tripType, ...formData });
       navigate("/Driver-verification")
    } catch (error) {
      console.log("error",error);
      
    }
   
    // Handle form submission logic here
  };

  const tripTypeConfig = {
    rideSharing: {
      icon: '🚗',
      title: 'Ride Sharing',
      description: 'Share your ride with passengers',
      color: 'from-blue-500 to-cyan-500'
    },
    parcelDelivery: {
      icon: '📦',
      title: 'Parcel Delivery',
      description: 'Deliver packages and goods',
      color: 'from-green-500 to-emerald-500'
    },
    both: {
      icon: '🚗📦',
      title: 'Both',
      description: 'Combine ride sharing with parcel delivery',
      color: 'from-purple-500 to-pink-500'
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 py-8 px-4 sm:px-6 lg:px-8">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      <div className="relative max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-lg mb-4">
            <span className="text-2xl">🚀</span>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-3">
            Post a New Trip
          </h1>
          <p className="text-gray-600 text-lg max-w-md mx-auto">
            Share your travel plans and connect with the community
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Trip Type Selection */}
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-8 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full"></div>
                  <h2 className="text-2xl font-bold text-gray-800">Trip Type</h2>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  {Object.entries(tripTypeConfig).map(([key, config]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleTripTypeChange(key)}
                      className={`p-6 rounded-2xl border-2 transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                        tripType === key
                          ? `border-transparent bg-gradient-to-r ${config.color} text-white shadow-xl scale-105`
                          : 'border-gray-200 bg-white/60 text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <div className="text-center space-y-3">
                        <div className="text-3xl">{config.icon}</div>
                        <div className="font-semibold text-lg">{config.title}</div>
                        <div className={`text-sm ${
                          tripType === key ? 'text-white/90' : 'text-gray-500'
                        }`}>
                          {config.description}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Location Details */}
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-8 bg-gradient-to-b from-green-500 to-emerald-500 rounded-full"></div>
                  <h2 className="text-2xl font-bold text-gray-800">Location Details</h2>
                </div>
                
                <div className="grid grid-cols-1 gap-5">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wide">
                      Start Location
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-400">📍</span>
                      </div>
                      <input
                        type="text"
                        name="startLocation"
                        value={formData.startLocation}
                        onChange={handleInputChange}
                        placeholder="Enter pickup location"
                        required
                        className="w-full pl-10 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all duration-200"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wide">
                      End Location
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-400">🏁</span>
                      </div>
                      <input
                        type="text"
                        name="endLocation"
                        value={formData.endLocation}
                        onChange={handleInputChange}
                        placeholder="Enter destination"
                        required
                        className="w-full pl-10 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all duration-200"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Date & Time */}
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-8 bg-gradient-to-b from-orange-500 to-red-500 rounded-full"></div>
                  <h2 className="text-2xl font-bold text-gray-800">Date & Time</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wide">
                      Date
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-400">📅</span>
                      </div>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all duration-200"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wide">
                      Time
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-400">⏰</span>
                      </div>
                      <input
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all duration-200"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic Fields */}
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-8 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></div>
                  <h2 className="text-2xl font-bold text-gray-800">Trip Specifications</h2>
                </div>
                
                <div className="space-y-5">
                  {/* Vehicle Type */}
                  {(tripType === 'rideSharing' || tripType === 'both') && (
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wide">
                        Vehicle Type
                      </label>
                      <select
                        name="vehicleType"
                        value={formData.vehicleType}
                        onChange={handleInputChange}
                        required={tripType === 'rideSharing' || tripType === 'both'}
                        className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all duration-200 appearance-none"
                      >
                        <option value="">Select vehicle type</option>
                        <option value="car">🚗 Car</option>
                        <option value="suv">🚙 SUV</option>
                        <option value="van">🚐 Van</option>
                        <option value="motorcycle">🏍️ Motorcycle</option>
                        <option value="truck">🚚 Truck</option>
                      </select>
                    </div>
                  )}

                  {/* Seats Available */}
                  {(tripType === 'rideSharing' || tripType === 'both') && (
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wide">
                        Seats Available
                      </label>
                      <input
                        type="number"
                        name="seatsAvailable"
                        value={formData.seatsAvailable}
                        onChange={handleInputChange}
                        placeholder="Number of seats"
                        min="1"
                        max="20"
                        required={tripType === 'rideSharing' || tripType === 'both'}
                        className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all duration-200"
                      />
                    </div>
                  )}

                  {/* Parcel Capacity */}
                  {(tripType === 'parcelDelivery' || tripType === 'both') && (
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wide">
                        Parcel Capacity (kg)
                      </label>
                      <input
                        type="number"
                        name="parcelCapacity"
                        value={formData.parcelCapacity}
                        onChange={handleInputChange}
                        placeholder="Maximum weight in kg"
                        min="1"
                        required={tripType === 'parcelDelivery' || tripType === 'both'}
                        className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all duration-200"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-8 bg-gradient-to-b from-gray-600 to-gray-800 rounded-full"></div>
                  <h2 className="text-2xl font-bold text-gray-800">Notes & Instructions</h2>
                </div>
                
                <div className="space-y-2">
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Any special instructions, preferences, or additional information..."
                    rows="4"
                    className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all duration-200 resize-none"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-5 px-8 rounded-2xl font-bold text-lg hover:from-blue-700 hover:to-cyan-700 focus:ring-4 focus:ring-blue-300 focus:outline-none transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl shadow-lg"
              >
                🚀 Post Trip
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
};

export default PostTrip;
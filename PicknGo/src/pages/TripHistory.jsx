import React, { useState } from 'react';

const TripHistory = () => {
  const [trips, setTrips] = useState([
    {
      id: 1,
      route: "Chennai to Bangalore",
      date: "2024-01-10",
      type: "ride",
      passengers: 2,
      earnings: 1200,
      status: "completed",
      rating: 4.8,
      duration: "6h 30m"
    },
    {
      id: 2,
      route: "Delhi to Mumbai",
      date: "2024-01-08",
      type: "delivery",
      passengers: 0,
      earnings: 800,
      status: "completed",
      rating: 4.9,
      duration: "12h 15m"
    },
    {
      id: 3,
      route: "Hyderabad to Chennai",
      date: "2024-01-05",
      type: "ride",
      passengers: 3,
      earnings: 1500,
      status: "completed",
      rating: 4.7,
      duration: "7h 45m"
    },
    {
      id: 4,
      route: "Mumbai to Pune",
      date: "2024-01-03",
      type: "ride",
      passengers: 1,
      earnings: 600,
      status: "cancelled",
      rating: null,
      duration: "3h 20m"
    }
  ]);

  const [filter, setFilter] = useState('all');

  const filteredTrips = trips.filter(trip => 
    filter === 'all' || trip.type === filter || trip.status === filter
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100 px-4 py-6 pt-24">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-2 h-12 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></div>
            <div>
              <h1 className="text-4xl font-bold text-gray-800">Trip History</h1>
              <p className="text-gray-600">Your journey timeline and earnings</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-800">₹4,100</p>
            <p className="text-gray-600">Total Earnings</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          {['all', 'ride', 'delivery', 'completed', 'cancelled'].map((filterType) => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                filter === filterType
                  ? 'bg-purple-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow-sm'
              }`}
            >
              {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
            </button>
          ))}
        </div>

        {/* Trips List */}
        <div className="space-y-4">
          {filteredTrips.map((trip) => (
            <div key={trip.id} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-between">
                {/* Trip Info */}
                <div className="flex items-center gap-4 flex-1">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-white text-xl ${
                    trip.type === 'ride' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' : 'bg-gradient-to-r from-green-500 to-emerald-500'
                  }`}>
                    {trip.type === 'ride' ? '🚗' : '📦'}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 text-lg">{trip.route}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                      <span>📅 {trip.date}</span>
                      <span>⏱️ {trip.duration}</span>
                      {trip.type === 'ride' && <span>👥 {trip.passengers} passengers</span>}
                    </div>
                  </div>
                </div>

                {/* Earnings & Status */}
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-800">₹{trip.earnings}</p>
                  <div className="flex items-center gap-2 justify-end mt-1">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      trip.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {trip.status}
                    </span>
                    {trip.rating && (
                      <span className="flex items-center gap-1 text-sm text-gray-600">
                        ⭐ {trip.rating}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-4 pt-4 border-t border-gray-200">
                <button className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-xl font-medium hover:bg-gray-200 transition-colors duration-300">
                  View Details
                </button>
                <button className="flex-1 bg-blue-500 text-white py-2 rounded-xl font-medium hover:bg-blue-600 transition-colors duration-300">
                  Repeat Trip
                </button>
                {trip.rating && (
                  <button className="flex-1 bg-green-500 text-white py-2 rounded-xl font-medium hover:bg-green-600 transition-colors duration-300">
                    Rate Again
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Stats Summary */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">{trips.filter(t => t.status === 'completed').length}</div>
            <p className="text-gray-600">Completed Trips</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              ₹{trips.filter(t => t.status === 'completed').reduce((sum, t) => sum + t.earnings, 0)}
            </div>
            <p className="text-gray-600">Total Earnings</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {Math.round(trips.filter(t => t.rating).reduce((sum, t) => sum + t.rating, 0) / trips.filter(t => t.rating).length || 0)}/5
            </div>
            <p className="text-gray-600">Average Rating</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripHistory;
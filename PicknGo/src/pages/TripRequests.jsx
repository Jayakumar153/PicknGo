import React, { useState } from 'react';

const TripRequests = () => {
  const [requests, setRequests] = useState([
    {
      id: 1,
      user: "Sarah Johnson",
      trip: "Chennai to Bangalore",
      date: "2024-01-15",
      time: "08:00 AM",
      seats: 2,
      status: "pending",
      message: "Hi, I need to reach Bangalore for a meeting. Can I join your trip?",
      userRating: 4.8
    },
    {
      id: 2,
      user: "Mike Chen",
      trip: "Delhi to Mumbai",
      date: "2024-01-16",
      time: "02:00 PM",
      seats: 1,
      status: "pending",
      message: "Looking for a comfortable ride with my luggage.",
      userRating: 4.9
    },
    {
      id: 3,
      user: "Priya Sharma",
      trip: "Hyderabad to Chennai",
      date: "2024-01-14",
      time: "10:00 AM",
      seats: 3,
      status: "accepted",
      message: "Traveling with family, would appreciate your confirmation.",
      userRating: 4.7
    }
  ]);

  const handleStatusUpdate = (id, newStatus) => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, status: newStatus } : req
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100 px-4 py-6 pt-24">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-2 h-12 bg-gradient-to-b from-orange-500 to-red-500 rounded-full"></div>
            <div>
              <h1 className="text-4xl font-bold text-gray-800">Trip Requests</h1>
              <p className="text-gray-600">Manage incoming ride requests</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="px-4 py-2 bg-orange-100 text-orange-700 rounded-full font-semibold">
              {requests.filter(r => r.status === 'pending').length} Pending
            </span>
          </div>
        </div>

        {/* Requests Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {requests.map((request) => (
            <div key={request.id} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
              {/* User Info */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                  {request.user.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800">{request.user}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-500">⭐</span>
                    <span className="text-sm text-gray-600">{request.userRating}/5</span>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  request.status === 'pending' ? 'bg-orange-100 text-orange-700' :
                  request.status === 'accepted' ? 'bg-green-100 text-green-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {request.status}
                </span>
              </div>

              {/* Trip Details */}
              <div className="bg-gray-50 rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-800">{request.trip}</span>
                  <span className="text-sm text-gray-600">{request.seats} seat(s)</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>📅 {request.date}</span>
                  <span>⏰ {request.time}</span>
                </div>
              </div>

              {/* Message */}
              <p className="text-gray-600 mb-4 italic">"{request.message}"</p>

              {/* Actions */}
              {request.status === 'pending' && (
                <div className="flex gap-3">
                  <button 
                    onClick={() => handleStatusUpdate(request.id, 'accepted')}
                    className="flex-1 bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition-colors duration-300"
                  >
                    ✅ Accept
                  </button>
                  <button 
                    onClick={() => handleStatusUpdate(request.id, 'rejected')}
                    className="flex-1 bg-red-500 text-white py-3 rounded-xl font-semibold hover:bg-red-600 transition-colors duration-300"
                  >
                    ❌ Decline
                  </button>
                </div>
              )}

              {request.status !== 'pending' && (
                <button 
                  onClick={() => handleStatusUpdate(request.id, 'pending')}
                  className="w-full bg-gray-500 text-white py-3 rounded-xl font-semibold hover:bg-gray-600 transition-colors duration-300"
                >
                  Reset Status
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TripRequests;
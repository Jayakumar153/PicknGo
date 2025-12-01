import React from "react";
import { Link } from "react-router-dom";
import PostTrip from "./PostTrip";
import SearchTrips from "./SearchTrips";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 px-4 py-6 pt-24">
      {/* Hero Banner */}
      <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 rounded-3xl p-8 mb-12 overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
        
        <div className="relative z-10 text-white max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-3 h-8 bg-yellow-400 rounded-full animate-pulse"></div>
            <span className="text-blue-200 font-medium">Welcome back, Alex! 👋</span>
          </div>
          <h1 className="text-5xl font-bold mb-4 leading-tight">
            Ready for your next
            <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
              adventure?
            </span>
          </h1>
          <p className="text-blue-100 text-xl mb-8 leading-relaxed">
            Connect with travelers, share rides, and deliver packages seamlessly across the city
          </p>
          <div className="flex flex-wrap gap-4">

            <Link to={"Post-Trip"}>
              <button className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              🚗 Post a Trip
            </button>
            
            </Link>

            <Link to={"Search-Trips"}>
              <button className="border-2 border-white/50 text-white px-8 py-4 rounded-2xl font-bold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
              🔍 Find Rides
            </button>
            
            </Link>
          
          
          </div>
        </div>
        
        <div className="absolute right-8 top-1/2 transform -translate-y-1/2 hidden xl:block">
          <div className="relative">
            <div className="w-72 h-72 bg-white/10 rounded-full backdrop-blur-sm border border-white/20 animate-float"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-center">
              <div className="text-4xl mb-2">🚀</div>
              <p className="text-sm font-semibold">500+ Trips<br/>This Week</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Stats Overview */}
        {/* <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: "Active Trips", value: "3", change: "+2", icon: "🛣️", color: "blue" },
            { label: "Pending Requests", value: "5", change: "+1", icon: "⏳", color: "orange" },
            { label: "Completed", value: "24", change: "+8", icon: "✅", color: "green" },
            { label: "Earnings", value: "₹2,450", change: "+₹420", icon: "💰", color: "purple" }
          ].map((stat, index) => (
            <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300 group">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-12 h-12 bg-gradient-to-r from-${stat.color}-500 to-${stat.color}-600 rounded-xl flex items-center justify-center text-white text-lg group-hover:scale-110 transition-transform duration-300`}>
                  {stat.icon}
                </div>
                <span className={`text-sm font-semibold px-2 py-1 rounded-full bg-${stat.color}-100 text-${stat.color}-700`}>
                  {stat.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</h3>
              <p className="text-gray-600 text-sm">{stat.label}</p>
            </div>
          ))}
        </div> */}

        {/* Quick Actions */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="w-1 h-10 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
              <div>
                <h2 className="text-3xl font-bold text-gray-800">Quick Actions</h2>
                <p className="text-gray-600">Everything you need, one click away</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2 text-sm text-gray-500">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              System Online
            </div>
          </div>

          <div className="grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6">
            {[
              {
                title: "Post Trip",
                desc: "Share your travel plans and earn",
                color: "blue",
                icon: "🚗",
                gradient: "from-blue-500 to-cyan-500",
                link: "/post-trip",
                badge: "Popular"
              },
              {
                title: "Search Trips",
                desc: "Find rides or delivery partners",
                color: "green",
                icon: "🔍",
                gradient: "from-green-500 to-emerald-500",
                link: "/search-trips",
                badge: "New"
              },
              {
                title: "Trip Requests",
                desc: "Manage incoming ride requests",
                color: "orange",
                icon: "📨",
                gradient: "from-orange-500 to-red-500",
                link: "/trip-requests",
                badge: "3 New"
              },
              {
                title: "Trip History",
                desc: "View your past trips & deliveries",
                color: "purple",
                icon: "📊",
                gradient: "from-purple-500 to-pink-500",
                link: "/trip-history",
                badge: "Updated"
              },
            ].map((item, index) => (
              <Link 
                key={item.title} 
                to={item.link}
                className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 block"
              >
                {item.badge && (
                  <span className="absolute -top-2 -right-2 px-3 py-1 text-xs font-bold bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full shadow-lg">
                    {item.badge}
                  </span>
                )}
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${item.gradient} rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-md`}
                >
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{item.desc}</p>
                <div className="inline-flex items-center gap-2 text-gray-700 font-semibold hover:text-blue-600 transition-all duration-300 group-hover:gap-3">
                  Get started
                  <span className="text-lg transition-all duration-300">→</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Recent Activity */}
        <section className="mb-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-1 h-10 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full"></div>
              <div>
                <h2 className="text-3xl font-bold text-gray-800">Recent Activity</h2>
                <p className="text-gray-600">Your latest trips and interactions</p>
              </div>
            </div>
            
            <div className="space-y-4">
              {[
                { action: "Trip Request", details: "Chennai to Bangalore", time: "2 hours ago", status: "pending", icon: "⏳" },
                { action: "Trip Completed", details: "Delivered package to Mumbai", time: "1 day ago", status: "completed", icon: "✅" },
                { action: "New Message", details: "From travel partner", time: "2 days ago", status: "new", icon: "💬" },
                { action: "Payment Received", details: "₹1,200 for Chennai trip", time: "3 days ago", status: "payment", icon: "💰" }
              ].map((activity, index) => (
                <div key={index} className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors duration-300">
                  <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-xl">
                    {activity.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800">{activity.action}</h4>
                    <p className="text-gray-600 text-sm">{activity.details}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">{activity.time}</p>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      activity.status === 'pending' ? 'bg-orange-100 text-orange-700' :
                      activity.status === 'completed' ? 'bg-green-100 text-green-700' :
                      activity.status === 'new' ? 'bg-blue-100 text-blue-700' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      {activity.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl p-10 text-white text-center">
            <h2 className="text-4xl font-bold mb-4">Start Your Journey Today</h2>
            <p className="text-gray-300 text-xl mb-8 max-w-2xl mx-auto">
              Join thousands of travelers who trust PincknGo for their daily commutes and deliveries
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-white text-gray-900 px-8 py-4 rounded-2xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
                🚀 Get Started
              </button>
              <button className="border-2 border-white/30 text-white px-8 py-4 rounded-2xl font-bold hover:bg-white/10 transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
// src/components/Footer.jsx
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-indigo-600 font-bold text-lg">
                P
              </div>
              <h3 className="text-xl font-bold">PickNGo</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              India's trusted platform for ride sharing and parcel delivery.
              Connect, travel, and deliver with confidence.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4 text-lg">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Ride Sharing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Parcel Delivery
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Express Delivery
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Group Travel
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold mb-4 text-lg">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Safety Guidelines
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Download App */}
          <div>
            <h4 className="font-bold mb-4 text-lg">Download App</h4>
            <div className="space-y-3">
              <button className="w-full bg-black hover:bg-gray-800 text-white px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                <span>📱</span>
                Google Play
              </button>
              <button className="w-full bg-black hover:bg-gray-800 text-white px-4 py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                <span>🍎</span>
                App Store
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>© 2024 PickNGo. All rights reserved. | Made with ❤️ for India</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

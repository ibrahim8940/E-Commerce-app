import React from "react";
import { NavLink } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section: Logo + Links + Subscribe */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Description */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Zaptro</h2>
            <p className="text-gray-400">
              Online Shop brings you the latest electronics and gadgets with amazing
              prices. Stay connected with us!
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <NavLink to="/" className="hover:text-red-500 transition">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/products"
                  className="hover:text-red-500 transition"
                >
                  Products
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className="hover:text-red-500 transition">
                  About Us
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/contact"
                  className="hover:text-red-500 transition"
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscribe */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Subscribe to our Newsletter
            </h3>
            <p className="text-gray-400 mb-4">
              Get the latest updates and exclusive offers.
            </p>
            <form className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full sm:flex-1 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-400"
              />
              <button
                type="submit"
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md font-semibold transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom section: copyright */}
        <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Online Shop. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

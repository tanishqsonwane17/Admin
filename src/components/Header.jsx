import React, { useState } from "react";
import { FaBell, FaSearch, FaMoon, FaSun, FaBars } from "react-icons/fa";

const Header = ({ toggleSidebar }) => {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <header className="flex justify-between items-center bg-white px-4 py-3 shadow-md sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <button
          className="lg:hidden p-2 rounded-md hover:bg-gray-100"
          onClick={toggleSidebar}
        >
          <FaBars />
        </button>
        <h1 className="text-xl font-bold text-gray-800">Admin Dashboard</h1>
      </div>

      <div className="hidden md:flex flex-1 mx-6 max-w-lg">
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Search anything..."
            className="w-full border rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full hover:bg-gray-100"
        >
        </button>

        <button className="relative p-2 rounded-full hover:bg-gray-100">
          <FaBell className="text-gray-600" />
          <span className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full px-1">
          </span>
        </button>

        <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 p-2 rounded-full">
          <img
            src="https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="user avatar"
            className="w-8 h-8 rounded-full"
          />
          <span className="hidden sm:inline text-gray-700 font-medium">
            Bixi
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;

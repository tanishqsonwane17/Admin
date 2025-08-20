import React from "react";
import { NavLink } from "react-router";
import { FaUsers, FaBoxOpen, FaChartLine, FaCog, FaTachometerAlt } from "react-icons/fa";

const Sidebar = () => {
  const links = [
    { name: "Dashboard", icon: <FaTachometerAlt />, path: "/" },
    { name: "Users", icon: <FaUsers />, path: "/users" },
    { name: "Products", icon: <FaBoxOpen />, path: "/products" },
    { name: "Analytics", icon: <FaChartLine />, path: "/analytics" },
    { name: "Settings", icon: <FaCog />, path: "/settings" },
  ];

  return (
    <aside className="w-64 bg-white shadow-md flex flex-col p-4">
      <h1 className="text-2xl font-bold mb-8">AdminPanel</h1>
      <nav className="flex flex-col gap-4">
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-2 p-2 rounded hover:bg-gray-200 ${
                isActive ? "bg-blue-100 font-semibold" : ""
              }`
            }
          >
            {link.icon} <span>{link.name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;

import { NavLink } from "react-router-dom";
import sidebarConfig from "../../config/sidebarConfig";
import React from "react";
import { FaTimes } from "react-icons/fa";

const Sidebar = ({ closeSidebar, collapsed = false }) => {
  return (
    <aside
      className={`bg-gray-100  h-full p-3 shadow-lg overflow-y-auto transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Close on mobile */}
      {closeSidebar && (
        <button
          className="absolute top-4 right-4 text-white md:hidden"
          onClick={closeSidebar}
        >
          <FaTimes />
        </button>
      )}

      {/* Logo */}
      <div className={`text-2xl font-bold mb-10 tracking-wide ${collapsed ? "text-center text-xl" : ""}`}>
        🚀 {!collapsed && "MyApp"}
      </div>

      {/* Sidebar Menu */}
      <nav className="space-y-1">
        {sidebarConfig.map((item, idx) => (
          <NavLink
            key={idx}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md transition-all ${
                isActive ? "bg-gray-300 text-black" : "hover:bg-gray-300"
              } ${collapsed ? "justify-center" : ""}`
            }
            onClick={closeSidebar}
          >
            <item.icon className="text-lg" />
            {!collapsed && <span>{item.name}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;

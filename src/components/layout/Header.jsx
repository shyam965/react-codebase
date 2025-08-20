import React, { useState, useRef, useEffect } from "react";
import { FaBars, FaChevronLeft, FaChevronRight, FaUser, FaSignOutAlt, FaCog } from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useLogout } from "../../api/queries";

const Header = ({ onMobileMenuClick, onSidebarToggle, isSidebarCollapsed }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  

  const { user } = useSelector((state) => state.auth);
  

  const logoutMutation = useLogout(() => {
    navigate("/"); 
  });

 
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleProfileClick = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleProfileAction = (action) => {
    console.log(`${action} clicked`);
    setIsDropdownOpen(false);
  
  };

  const handleLogout = () => {
    setIsDropdownOpen(false);
    logoutMutation.mutate();
  };


  const userName = user?.name || user?.username || "Shyam";
  const role = user?.role || user?.role || "role";
  const userEmail = user?.email || "shyam@example.com";
  const userInitial = userName.charAt(0).toUpperCase();

  return (
    <header className="h-16 bg-gray-100 shadow-sm border-b border-gray-200 px-4 flex items-center justify-between md:px-6">
      <div className="flex items-center gap-3">
       
        <button 
          className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          onClick={onMobileMenuClick}
        >
          <FaBars className="text-lg text-gray-600" />
        </button>
        
      
        <button 
          className="hidden md:block p-2 hover:bg-gray-100 rounded-lg transition-colors"
          onClick={onSidebarToggle}
        >
          {isSidebarCollapsed ? (
            <FaChevronRight className="text-lg text-gray-600" />
          ) : (
            <FaChevronLeft className="text-lg text-gray-600" />
          )}
        </button>
        
        <div className="text-lg font-semibold text-gray-800 tracking-wide">
          Dashboard
        </div>
      </div>

  
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={handleProfileClick}
          className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
        >
        
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-sm">
            {userInitial}
          </div>
          
       
          <div className="hidden sm:block text-left">
            <div className="text-sm font-medium text-gray-800">{userName}</div>
            <div className="text-xs text-gray-500">{role}</div>
          </div>
          
    
          <svg 
            className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

   
        {isDropdownOpen && (
          <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
          
            <div className="px-4 py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                  {userInitial}
                </div>
                <div>
                  <div className="font-medium text-gray-800">{userName}</div>
                  <div className="text-sm text-gray-500">{userEmail}</div>
                </div>
              </div>
            </div>

         
            <div className="py-1">
              <button
                onClick={() => handleProfileAction('profile')}
                className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <FaUser className="text-gray-400" />
                View Profile
              </button>
              
              <button
                onClick={() => handleProfileAction('settings')}
                className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <FaCog className="text-gray-400" />
                Settings
              </button>
            </div>

            <div className="border-t border-gray-100 py-1">
              <button
                onClick={handleLogout}
                disabled={logoutMutation.isPending}
                className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FaSignOutAlt className="text-red-500" />
                {logoutMutation.isPending ? "Signing Out..." : "Sign Out"}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
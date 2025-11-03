// left navigation sidebar with main menu items
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Play, MessageCircle, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const location = useLocation();
  const { currentUser } = useAuth();

  // main navigation menu items with icons and labels
  const menuItems = [
    { path: '/', icon: Home, label: 'Dashboard' },
    { path: '/tutorials', icon: Play, label: 'Tutorials' },
    { path: '/ai-chat', icon: MessageCircle, label: 'AI Mentor' },

    { path: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <aside className="fixed left-0 top-16 h-full w-64 bg-white shadow-sm border-r border-gray-200">
      <nav className="p-4">
        <ul className="space-y-2">
          {/* render each menu item with active state styling */}
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-600 border-r-2 border-primary-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        

      </nav>
      

    </aside>
  );
};

export default Sidebar;
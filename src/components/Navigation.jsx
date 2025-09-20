import React from 'react';
import { Home, FileText, Search, Mail, LogOut, Zap } from 'lucide-react';

// Create a client-side only version that doesn't use hooks for window access
export default function Navigation() {
  const navigationItems = [
    { label: 'Home', href: '/about', icon: Home },
    { label: 'Report Issue', href: '/report', icon: FileText },
    { label: 'Status', href: '/status', icon: Search },
    { label: 'Contact', href: '/contact', icon: Mail },
  ];

  const handleNavigation = (href) => {
    window.location.href = href;
  };

  const handleLogout = () => {
    window.location.href = '/';
  };

  // Get current path safely
  const getCurrentPath = () => {
    if (typeof window === 'undefined') return '';
    return window.location.pathname;
  };

  const currentPath = getCurrentPath();

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-200/50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-100 rounded-xl animate-ping opacity-20"></div>
              <div className="relative flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg">
                <Zap className="w-6 h-6 text-white" />
              </div>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              CivicConnect
            </span>
          </div>

          {/* Navigation Items */}
          <div className="hidden md:flex items-center space-x-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.href;
              
              return (
                <button
                  key={item.label}
                  onClick={() => handleNavigation(item.href)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                      : 'text-gray-700 hover:text-gray-900 hover:bg-blue-50 hover:shadow-md'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 transition-all duration-300 transform hover:scale-105 hover:shadow-md"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden py-3 border-t border-gray-200/50">
          <div className="flex items-center justify-between">
            {navigationItems.slice(0, 4).map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.href;
              
              return (
                <button
                  key={item.label}
                  onClick={() => handleNavigation(item.href)}
                  className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg text-xs transition-all duration-300 ${
                    isActive
                      ? 'text-blue-600 bg-blue-50 rounded-xl'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
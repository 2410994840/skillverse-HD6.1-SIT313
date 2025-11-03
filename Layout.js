// main layout wrapper that includes header, sidebar and content area
import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      {/* main content area with sidebar and page content */}
      <div className="flex pt-16"> {/* add top padding for fixed header */}
        <Sidebar />
        <main className="flex-1 p-6 ml-64">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
// src/components/Layout.jsx
import React from "react";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 fixed top-0 w-full">
        <h1>My App</h1>
      </header>

      {/* Main + Sidebar */}
      <div className="flex flex-1 mt-16 mb-12">
        <main className="flex-1 p-4">
          <Outlet /> {/* здесь будут страницы */}
        </main>

        {/* Sidebar справа */}
        <aside className="w-48 bg-gray-100 border-l p-4">
          <ul>
            <li><a href="/home">🏠 Home</a></li>
            <li><a href="/about">ℹ️ About</a></li>
          </ul>
        </aside>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white p-4 fixed bottom-0 w-full">
        <p>© 2025 My App</p>
      </footer>
    </div>
  );
};

export default Layout;

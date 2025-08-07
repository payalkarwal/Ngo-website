// src/components/Header.js
import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="bg-blue-900 text-white p-4">
      <div className="flex justify-between items-center container mx-auto">
        <h1 className="text-2xl font-bold">Helping Hands NGO</h1>
        <nav className="space-x-4">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/about" className="hover:underline">About</Link>
          <Link to="/causes" className="hover:underline">Causes</Link>
          <Link to="/events" className="hover:underline">Events</Link>
          <Link to="/contact" className="hover:underline">Contact</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;

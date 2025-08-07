import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../assets/logo.png'; // ✅ Make sure logo.png is in the correct path


const Navbar = () => {
  return (
    <nav className="bg-white text-black shadow-md ">
      <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center">
        {/* Only Logo */}
        <div className="flex items-center">
          <img src={Logo} alt="Helping Hands NGO Logo" className="h-20 w-auto" />
          <h1 className="text-lg font-semibold"> Helping Hands NGO</h1>
        </div>

        {/* Navigation Links */}
        <div className="space-x-6 text-lg font-semibold">
          <Link to="/" className="hover:text-blue-700">Home</Link>
          <Link to="/about" className="hover:text-blue-700">About</Link>
          <Link to="/causes" className="hover:text-blue-700">Causes</Link>
          <Link to="/events" className="hover:text-blue-700">Events</Link>
          <Link to="/contact" className="hover:text-blue-700">Contact</Link>
          <Link to="/about">About</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

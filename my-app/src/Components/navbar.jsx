
import React, { useState } from "react";
import { Heart, ShoppingBag, Search, Menu, X } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="w-full border-b border-gray-200">
      {/* Top banner */}
      <div className="bg-stone-100 text-center text-sm py-2">
        Heard you wanted more. <span className="italic">Plus</span> Camille Rowe is{" "}
        <a href="#" className="underline">
          here
        </a>
        .
      </div>

      {/* Main navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white relative">
        {/* Logo */}
        <h1 className="text-2xl font-semibold tracking-wide">Reformation</h1>

        {/* Hamburger Button (for small screens) */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Navigation links (hidden on small devices) */}
        <ul className="hidden md:flex space-x-6 text-sm font-medium text-gray-800">
          <li><a href="https://www.thereformation.com/new" className="hover:text-gray-600">New</a></li>
          <li><a href="https://www.thereformation.com/clothing" className="hover:text-gray-600">Clothing</a></li>
          <li><a href="https://www.thereformation.com/dresses" className="hover:text-gray-600">Dresses</a></li>
          <li><a href="https://www.thereformation.com/tops" className="hover:text-gray-600">Tops</a></li>
          <li><a href="https://www.thereformation.com/jeans" className="hover:text-gray-600">Jeans</a></li>
          <li><a href="https://www.thereformation.com/sweaters" className="hover:text-gray-600">Sweaters</a></li>
          <li><a href="https://www.thereformation.com/bridal" className="hover:text-gray-600">Weddings</a></li>
          <li><a href="https://www.thereformation.com/shoes" className="hover:text-gray-600">Shoes</a></li>
          <li><a href="https://www.thereformation.com/accessories" className="hover:text-gray-600">Accessories</a></li>
          <li><a href="https://www.thereformation.com/collections/holiday-launch" className="hover:text-gray-600">Holiday</a></li>
          <li><a href="https://www.thereformation.com/featured-collections.html" className="hover:text-gray-600">Curated</a></li>
        </ul>

        {/* Right side icons */}
        <div className="hidden md:flex items-center space-x-6 text-sm text-gray-700">
          <a href="https://www.thereformation.com/sustainability.html" className="hover:underline">Sustainability</a>
          <a href="#" className="hover:underline">Our stores</a>
          <a href="https://www.thereformation.com/order-status" className="hover:underline">Sign in</a>
          <Heart className="w-5 h-5 cursor-pointer" />
          <ShoppingBag className="w-5 h-5 cursor-pointer" />
        </div>
      </nav>

      {/* Mobile Menu (appears when button is clicked) */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-6 py-4 space-y-3 text-gray-800 font-medium">
          <a href="https://www.thereformation.com/new" className="block hover:text-gray-600">New</a>
          <a href="https://www.thereformation.com/clothing" className="block hover:text-gray-600">Clothing</a>
          <a href="https://www.thereformation.com/dresses" className="block hover:text-gray-600">Dresses</a>
          <a href="https://www.thereformation.com/tops" className="block hover:text-gray-600">Tops</a>
          <a href="https://www.thereformation.com/jeans" className="block hover:text-gray-600">Jeans</a>
          <a href="https://www.thereformation.com/sweaters" className="block hover:text-gray-600">Sweaters</a>
          <a href="https://www.thereformation.com/bridal" className="block hover:text-gray-600">Weddings</a>
          <a href="https://www.thereformation.com/shoes" className="block hover:text-gray-600">Shoes</a>
          <a href="https://www.thereformation.com/accessories" className="block hover:text-gray-600">Accessories</a>
          <a href="https://www.thereformation.com/collections/holiday-launch" className="block hover:text-gray-600">Holiday</a>
          <a href="https://www.thereformation.com/featured-collections.html" className="block hover:text-gray-600">Curated</a>
          <div className="flex items-center justify-between pt-3 border-t border-gray-200">
            <div className="flex items-center space-x-3">
              <Heart className="w-5 h-5 cursor-pointer" />
              <ShoppingBag className="w-5 h-5 cursor-pointer" />
            </div>
            <a href="https://www.thereformation.com/order-status" className="hover:underline text-sm">Sign in</a>
          </div>
        </div>
      )}

      {/* Search bar */}
      <div className="flex justify-end items-center px-8 pb-3">
        <div className="flex items-center border-b border-gray-400 w-48">
          <input
            type="text"
            placeholder="Search"
            className="w-full outline-none text-sm py-1"
          />
          <Search className="w-4 h-4 text-gray-600" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;

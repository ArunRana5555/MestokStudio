import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart, Search, User } from 'lucide-react';

  /**
   * A responsive header component.
   *
   * This component renders a fixed header at the top of the page. It contains
   * a logo, navigation links, and icons for search, user profile, and shopping
   * cart. On mobile devices, the navigation links are hidden and a button is
   * displayed to toggle them. The header changes its background color and text
   * color based on the scroll position of the page.
   *
   * @return {ReactElement} The header component.
   */
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
    }`}>
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[100%]">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className={`text-2xl lg:text-3xl font-bold transition-colors duration-300 ${
              isScrolled ? 'text-amber-600' : 'text-white'
            }`}>
              MESTOK
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <a href="#home" className={`transition-colors ease-in-out duration-300 font-semibold cursor-pointer hover:text-amber-600 ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>Home</a>
            <a href="#products" className={`transition-colors ease-in-out duration-300 font-semibold cursor-pointer hover:text-amber-600 ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>Products</a>
            <a href="#about" className={`transition-colors ease-in-out duration-300 font-semibold cursor-pointer hover:text-amber-600 ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>About</a>
            <a href="#recipes" className={`transition-colors ease-in-out duration-300 font-semibold cursor-pointer hover:text-amber-600 ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>Recipes</a>
            <a href="#contact" className={`transition-colors ease-in-out duration-300 font-semibold cursor-pointer hover:text-amber-600 ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>Contact</a>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <Search className={`h-6 w-6 cursor-pointer ease-in-out transition-colors duration-300 ${
              isScrolled ? 'text-gray-700 hover:text-amber-600' : 'text-white hover:text-amber-200'
            }`} />
            <User className={`h-6 w-6 font-semibold cursor-pointer ease-in-out transition-colors duration-300 ${
              isScrolled ? 'text-gray-700 hover:text-amber-600' : 'text-white hover:text-amber-200'
            }`} />
            <div className="relative">
              <ShoppingCart className={`h-6 w-6 font-semibold cursor-pointer ease-in-out transition-colors duration-300 ${
                isScrolled ? 'text-gray-700 hover:text-amber-600' : 'text-white hover:text-amber-200'
              }`} />
              <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                0
              </span>
            </div>

            {/* Mobile menu button */}
            <button
              className={`lg:hidden transition-colors duration-300 ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="block px-3 py-2 text-gray-700 hover:text-amber-600" onClick={() => { setIsMenuOpen(false) }}>Home</a>
              <a href="#products" className="block px-3 py-2 text-gray-700 hover:text-amber-600" onClick={() => { setIsMenuOpen(false) }}>Products</a>
              <a href="#about" className="block px-3 py-2 text-gray-700 hover:text-amber-600" onClick={() => { setIsMenuOpen(false) }}>About</a>
              <a href="#recipes" className="block px-3 py-2 text-gray-700 hover:text-amber-600" onClick={() => { setIsMenuOpen(false) }}>Recipes</a>
              <a href="#contact" className="block px-3 py-2 text-gray-700 hover:text-amber-600" onClick={() => { setIsMenuOpen(false) }}>Contact</a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
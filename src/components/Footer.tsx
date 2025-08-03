import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <h3 className="text-2xl font-bold text-white mb-4">Torani</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Crafting premium syrups and flavors since 1925. Transforming ordinary moments into extraordinary experiences with every drop.
              </p>
              
              {/* Social Links */}
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-amber-600 rounded-full flex items-center justify-center transition-colors duration-300">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-amber-600 rounded-full flex items-center justify-center transition-colors duration-300">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-amber-600 rounded-full flex items-center justify-center transition-colors duration-300">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-amber-600 rounded-full flex items-center justify-center transition-colors duration-300">
                  <Youtube className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-3">
                <li><a href="#home" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">Home</a></li>
                <li><a href="#products" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">Products</a></li>
                <li><a href="#about" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">About Us</a></li>
                <li><a href="#recipes" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">Recipes</a></li>
                <li><a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">Blog</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">Contact</a></li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Categories</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">Coffee Syrups</a></li>
                <li><a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">Tea Flavors</a></li>
                <li><a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">Cocktail Mixes</a></li>
                <li><a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">Dessert Syrups</a></li>
                <li><a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">Seasonal Flavors</a></li>
                <li><a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">Sugar-Free Options</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-amber-400 mt-1 flex-shrink-0" />
                  <div className="text-gray-400">
                    <p>1255 Battery Street</p>
                    <p>San Francisco, CA 94111</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-amber-400 flex-shrink-0" />
                  <a href="tel:+1-800-775-1925" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">
                    +1 (800) 775-1925
                  </a>
                </div>
                
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-amber-400 flex-shrink-0" />
                  <a href="mailto:info@torani.com" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">
                    info@torani.com
                  </a>
                </div>
              </div>

              {/* Store Hours */}
              <div className="mt-6">
                <h5 className="text-sm font-semibold text-white mb-2">Customer Service Hours</h5>
                <p className="text-gray-400 text-sm">Monday - Friday: 9AM - 6PM PST</p>
                <p className="text-gray-400 text-sm">Saturday: 10AM - 4PM PST</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm">
              © 2025 Torani. All rights reserved.
            </div>
            
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">Shipping Info</a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors duration-300">Returns</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
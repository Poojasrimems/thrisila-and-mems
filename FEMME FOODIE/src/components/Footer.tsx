import React from 'react';
import { ChefHat, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <ChefHat className="h-8 w-8 text-orange-500" />
              <span className="text-2xl font-bold">
                <span className="text-orange-500">Femme</span> Foodie
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Discover authentic flavors from around the world. Join our community of food lovers and explore over 500+ carefully curated recipes.
            </p>
            <div className="flex space-x-4">
              <button className="p-2 bg-gray-800 hover:bg-orange-500 rounded-full transition-colors">
                <Facebook className="h-5 w-5" />
              </button>
              <button className="p-2 bg-gray-800 hover:bg-orange-500 rounded-full transition-colors">
                <Instagram className="h-5 w-5" />
              </button>
              <button className="p-2 bg-gray-800 hover:bg-orange-500 rounded-full transition-colors">
                <Twitter className="h-5 w-5" />
              </button>
              <button className="p-2 bg-gray-800 hover:bg-orange-500 rounded-full transition-colors">
                <Youtube className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'All Recipes', 'Vegetarian', 'Non-Vegetarian', 'Popular', 'New Recipes'].map((link) => (
                <li key={link}>
                  <button className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Popular Cuisines</h3>
            <ul className="space-y-2">
              {['Indian', 'Italian', 'Mexican', 'Thai', 'Mediterranean', 'Japanese'].map((cuisine) => (
                <li key={cuisine}>
                  <button className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
                    {cuisine}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Get in Touch</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-orange-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <p className="text-gray-400 text-sm">hello@femmefoodie.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-orange-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Phone</p>
                  <p className="text-gray-400 text-sm">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-orange-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Address</p>
                  <p className="text-gray-400 text-sm">123 Culinary Street<br />Food City, FC 12345</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-lg font-semibold mb-2">Subscribe to our Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">
              Get the latest recipes and cooking tips delivered to your inbox
            </p>
            <div className="flex space-x-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-white placeholder-gray-400"
              />
              <button className="px-6 py-2 bg-orange-500 hover:bg-orange-600 rounded-lg font-medium transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 Femme Foodie. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button className="text-gray-400 hover:text-orange-500 text-sm transition-colors">
              Privacy Policy
            </button>
            <button className="text-gray-400 hover:text-orange-500 text-sm transition-colors">
              Terms of Service
            </button>
            <button className="text-gray-400 hover:text-orange-500 text-sm transition-colors">
              Cookie Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
"use client";

import { Facebook, Twitter, Instagram, Youtube, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark-2 text-white pt-12 pb-6">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo & About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center border-2 border-red-500">
                <span className="text-dark-1 font-bold">SC</span>
              </div>
              <span className="font-bold text-lg">Smart Cooking with Mony</span>
            </div>
            <p className="text-gray-400 text-sm">
              Your trusted partner in culinary excellence. Learn authentic recipes from expert chefs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/" className="hover:text-primary transition">Home</a></li>
              <li><a href="/recipes" className="hover:text-primary transition">Recipes</a></li>
              <li><a href="/about" className="hover:text-primary transition">About Us</a></li>
              <li><a href="/contact" className="hover:text-primary transition">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+880 1234 567890</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@smartcookingwithmony.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Dhaka, Bangladesh</span>
              </li>
            </ul>
          </div>

          {/* Social & bKash */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Follow Us</h3>
            <div className="flex gap-3 mb-4">
              <a href="#" className="p-2 bg-dark-3 rounded-full hover:bg-primary transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-dark-3 rounded-full hover:bg-primary transition">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-dark-3 rounded-full hover:bg-primary transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-dark-3 rounded-full hover:bg-primary transition">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
            <p className="text-sm text-gray-400">
              <span className="font-semibold">bKash:</span> +880 1234 567890
            </p>
            <p className="text-sm text-gray-400 mt-1">
              <span className="font-semibold">WhatsApp:</span> +880 1234 567890
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-6 text-center text-gray-400 text-sm">
          <p>&copy; 2024 Smart Cooking with Mony. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
"use client";

import { useState } from "react";
import { Menu, ShoppingCart, Sun, Moon, Globe, User } from "lucide-react";
import { useTheme } from "next-themes";
import Button from "@/components/ui/Button";
import { useAppDispatch } from "@/store/hooks";
import { openAuthModal } from "@/store/slices/uiSlice";
import { useFirebaseAuth } from "@/context/FirebaseAuthContext";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const dispatch = useAppDispatch();
  const { user, logout } = useFirebaseAuth();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-dark-1/90 backdrop-blur-md shadow-sm">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center border-2 border-red-500">
              <span className="text-dark-1 font-bold text-lg">SC</span>
            </div>
            <span className="font-bold text-lg md:text-xl gradient-text">
              Smart Cooking with Mony
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="/" className="hover:text-primary transition">Home</a>
            <a href="/recipes" className="hover:text-primary transition">Recipes</a>
            <a href="/about" className="hover:text-primary transition">About</a>
            <a href="/contact" className="hover:text-primary transition">Contact</a>
          </nav>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-3">
            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-3 transition"
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Language Toggle */}
            <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-3 transition">
              <Globe className="w-5 h-5" />
            </button>

            {/* Cart */}
            <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-3 transition relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                0
              </span>
            </button>

            {/* User Auth */}
            {user ? (
              <div className="flex items-center space-x-2">
                <span className="text-sm hidden md:inline">{user.email?.split('@')[0]}</span>
                <Button variant="outline" size="sm" onClick={() => logout()}>
                  Logout
                </Button>
              </div>
            ) : (
              <Button size="sm" onClick={() => dispatch(openAuthModal())}>
                Sign In
              </Button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-full hover:bg-gray-100 dark:hover:bg-dark-3 transition"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-800">
            <nav className="flex flex-col space-y-3">
              <a href="/" className="hover:text-primary transition py-2">Home</a>
              <a href="/recipes" className="hover:text-primary transition py-2">Recipes</a>
              <a href="/about" className="hover:text-primary transition py-2">About</a>
              <a href="/contact" className="hover:text-primary transition py-2">Contact</a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
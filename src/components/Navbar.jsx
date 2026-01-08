import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown, MapPin, Menu, ShoppingCart, X } from "lucide-react";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";
import useLocation from "../hooks/useLocation";
import { useCart } from "../context/useCart";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { location, loading } = useLocation();

  const { cartItem } = useCart();

  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg transition font-medium ${
      isActive
        ? "text-blue-600 bg-blue-50"
        : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-2xl">
      <nav className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between relative">
        {/* Logo + Location */}
        <div className="flex gap-5 items-center">
          <NavLink to="/" className="text-2xl font-bold">
            <span className="text-red-600">Z</span>aptro
          </NavLink>

          <div className="flex items-center gap-1 text-gray-700 cursor-pointer">
            <MapPin className="w-4 h-4 text-red-500" />
            <span className="text-sm">
              {loading ? "Detecting..." : location}
            </span>
            <ChevronDown size={16} />
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-2">
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/products" className={linkClass}>
            Products
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>

          <NavLink to="/cart" className="relative px-3">
            <ShoppingCart className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1">
              {cartItem.length}
            </span>
          </NavLink>

          <SignedOut>
            <SignInButton className="bg-red-500 text-white px-3 py-1 rounded-md" />
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>

        {/* Mobile Button */}
        <button className="md:hidden z-50" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg flex flex-col gap-2 p-4 z-40">
            <NavLink
              to="/"
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/products"
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              Products
            </NavLink>
            <NavLink
              to="/about"
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              Contact
            </NavLink>

            <NavLink
              to="/cart"
              className="relative px-3"
              onClick={() => setOpen(false)}
            >
              <ShoppingCart className="w-7 h-7" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1">
                {cartItem.length}
              </span>
            </NavLink>

            <SignedOut>
              <SignInButton
                className="bg-red-500 text-white px-3 py-1 rounded-md w-full"
                onClick={() => setOpen(false)}
              />
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;

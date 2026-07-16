import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

import {
  FiHeart,
  FiShoppingCart,
  FiUser,
  FiMapPin,
  FiMenu,
  FiX,
} from "react-icons/fi";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const wishlistCount = wishlistItems.length;

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Categories", path: "/categories" },
    { name: "Offers", path: "/offers" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">

      {/* Top Bar */}

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">

        {/* Left */}

        <div className="flex items-center gap-8">

          {/* Logo */}

          <Link
            to="/"
            className="flex items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-600 text-2xl font-bold text-white">
              I
            </div>

            <div>

              <h1 className="text-3xl font-extrabold text-green-600">
                InstaMart
              </h1>

              <p className="text-xs text-gray-500">
                Fresh Grocery Delivery
              </p>

            </div>

          </Link>

          {/* Delivery */}

          <div className="hidden items-center gap-3 rounded-xl border border-green-100 bg-green-50 px-4 py-2 lg:flex">

            <FiMapPin className="text-2xl text-green-600" />

            <div>

              <p className="text-xs text-gray-500">
                Deliver to
              </p>

              <h3 className="font-semibold text-gray-800">
                Pune, Maharashtra
              </h3>

            </div>

          </div>

        </div>

        {/* Right */}

        <div className="hidden items-center gap-3 lg:flex">

          {/* Wishlist */}

          <Link
            to="/wishlist"
            className="relative rounded-xl p-3 transition-all hover:bg-red-50"
          >

            <FiHeart className="text-2xl transition hover:text-red-500" />

            {wishlistCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-semibold text-white">
                {wishlistCount}
              </span>
            )}

          </Link>

          {/* Cart */}

          <Link
            to="/cart"
            className="relative rounded-xl p-3 transition-all hover:bg-green-50"
          >

            <FiShoppingCart className="text-2xl transition hover:text-green-600" />

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-green-600 text-xs font-semibold text-white">
                {cartCount}
              </span>
            )}

          </Link>

          {/* Login */}

          <Link
            to="/login"
            className="flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-2 font-medium transition-all hover:border-green-600 hover:bg-green-600 hover:text-white"
          >

            <FiUser />

            Login

          </Link>

        </div>

        {/* Mobile Menu Button */}

        <button
          className="lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <FiX size={28} />
          ) : (
            <FiMenu size={28} />
          )}
        </button>

      </div>

      {/* Navigation */}

      <nav className="hidden border-t bg-white lg:block">

        <div className="mx-auto flex max-w-7xl gap-10 px-5 py-4">

          {navLinks.map((item) => (

            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? "font-semibold text-green-600"
                  : "font-medium text-gray-600 transition hover:text-green-600"
              }
            >
              {item.name}
            </NavLink>

          ))}

        </div>

      </nav>

      {/* Mobile Menu */}

      {menuOpen && (

        <div className="border-t bg-white lg:hidden">

          <div className="space-y-5 p-6">

            {navLinks.map((item) => (

              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className="block text-lg font-medium"
              >
                {item.name}
              </NavLink>

            ))}

            <hr />

            <div className="space-y-3">

              <Link
                to="/wishlist"
                className="block"
              >
                ❤️ Wishlist ({wishlistCount})
              </Link>

              <Link
                to="/cart"
                className="block"
              >
                🛒 Cart ({cartCount})
              </Link>

              <Link
                to="/login"
                className="block"
              >
                👤 Login
              </Link>

            </div>

          </div>

        </div>

      )}

    </header>
  );
};

export default Navbar;
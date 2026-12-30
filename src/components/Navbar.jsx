import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { IoCartOutline, IoSearchOutline } from "react-icons/io5";
import { FiMenu, FiUser, FiX } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

const navItemClass = ({ isActive }) =>
  `cursor-pointer transition-colors ${
    isActive
      ? "text-[#b62b2b]"
      : "text-[#252321] hover:text-[#b62b2b]"
  }`;

const Navbar = ({ cartItem = [] }) => {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { isLoggedIn, user } = useAuth();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    navigate(`/products?search=${encodeURIComponent(q)}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#e8e4dc] bg-[#fbfaf7]/95 backdrop-blur-md">
      <div className="hidden border-b border-[#e8e4dc] bg-[#252321] text-[#f6f1e8] md:block">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between px-4 text-[11px] font-semibold">
          <div className="flex gap-5">
            <span>सानो बजारमा स्वागत छ</span>
            <span>Delivering across Nepal</span>
          </div>
          <div className="flex gap-5">
            <Link to="/profile" className="hover:text-[#efaaa5]">My account</Link>
            <Link to="/contact" className="hover:text-[#efaaa5]">Help & support</Link>
          </div>
        </div>
      </div>
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-4">
        <Link to="/" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#b62b2b] text-lg font-black text-white">स</span>
          <span>
            <strong className="block text-xl leading-none tracking-tight">Sano Bazar</strong>
            <small className="mt-1 block text-[10px] font-bold uppercase tracking-[0.22em] text-[#9a2d2d]">Sano soch, sundar lagi</small>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          <NavLink to="/" end className={navItemClass}>Home</NavLink>
          <NavLink to="/products" className={navItemClass}>Products</NavLink>
          <NavLink to="/about" className={navItemClass}>About</NavLink>
          <NavLink to="/contact" className={navItemClass}>Contact</NavLink>

          <form onSubmit={handleSearch} className="relative">
            <div className="flex h-10 items-center rounded-full border border-[#dcd7cc] bg-white">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="text"
                placeholder="Search"
                className="w-28 rounded-l-full px-4 text-sm outline-none md:w-36"
              />
              <button type="submit" className="grid h-10 w-10 place-items-center text-[#6a625a]" aria-label="Search">
                <IoSearchOutline className="h-[18px] w-[18px]" />
              </button>
            </div>
          </form>

          <NavLink to="/cart" className={navItemClass}>
            <div className="relative">
              <IoCartOutline className="h-6 w-6" />
              <span className="absolute -right-3 -top-3 grid h-5 min-w-5 place-items-center rounded-full bg-[#b62b2b] px-1 text-[10px] font-bold text-white">
                {cartItem?.length ?? 0}
              </span>
            </div>
          </NavLink>

          {isLoggedIn ? (
            <>
              {user?.role === "admin" && (
                <NavLink to="/admin" className={navItemClass}>Admin</NavLink>
              )}
              <NavLink to="/profile" className={navItemClass}>
                <FiUser className="h-5 w-5" />
              </NavLink>
            </>
          ) : (
            <Link to="/login" className="rounded-full bg-[#252321] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#b62b2b]">Login</Link>
          )}
        </nav>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-[#dcd7cc] lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-[#e8e4dc] bg-[#fbfaf7] px-4 py-4 lg:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-6xl flex-col gap-4">
            <NavLink to="/" end className={navItemClass} onClick={() => setMenuOpen(false)}>Home</NavLink>
            <NavLink to="/products" className={navItemClass} onClick={() => setMenuOpen(false)}>Products</NavLink>
            <NavLink to="/about" className={navItemClass} onClick={() => setMenuOpen(false)}>About</NavLink>
            <NavLink to="/contact" className={navItemClass} onClick={() => setMenuOpen(false)}>Contact</NavLink>
            <div className="flex items-center gap-3 border-t border-[#e8e4dc] pt-4">
              <Link to="/cart" onClick={() => setMenuOpen(false)} className="flex items-center gap-2">
                <IoCartOutline /> Cart ({cartItem?.length ?? 0})
              </Link>
              {isLoggedIn ? (
                <Link to="/profile" onClick={() => setMenuOpen(false)} className="ml-auto">Profile</Link>
              ) : (
                <Link to="/login" onClick={() => setMenuOpen(false)} className="ml-auto rounded-full bg-[#252321] px-4 py-2 text-sm font-bold text-white">Login</Link>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
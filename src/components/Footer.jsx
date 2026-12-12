import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiMail, FiMapPin, FiPhone } from "react-icons/fi";

const Footer = () => (
  <footer className="relative isolate mt-12 overflow-hidden bg-[#0b477a] text-white">
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[112px] overflow-hidden">
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 130"
        preserveAspectRatio="none"
        focusable="false"
      >
        <g className="footer-wave-track footer-wave-back">
          <path
            fill="#a8bfd8"
            d="M-120 28 C120 82 300 82 520 32 C740 -18 890 -18 1100 32 C1300 78 1450 78 1660 28 V130 H-120 Z"
          />
        </g>
        <g className="footer-wave-track footer-wave-middle">
          <path
            fill="#4a7ca8"
            d="M-120 43 C100 91 300 91 520 48 C730 4 900 4 1110 48 C1320 90 1470 90 1660 43 V130 H-120 Z"
          />
        </g>
        <g className="footer-wave-track footer-wave-front">
          <path
            fill="#0b477a"
            d="M-120 58 C110 104 300 104 530 64 C740 24 900 24 1120 64 C1320 102 1470 102 1660 58 V130 H-120 Z"
          />
        </g>
      </svg>
    </div>

    <div className="relative mx-auto max-w-6xl px-4 pb-7 pt-28 md:pt-32">
      <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.1fr_1.2fr_0.75fr_0.75fr] lg:gap-8">
        <section>
          <h2 className="text-lg font-bold">Contact Details</h2>
          <Link to="/" className="mt-4 inline-block text-3xl font-extrabold tracking-tight">
            <span className="text-red-300">Sano</span> Bazar
          </Link>
          <p className="mt-1 text-sm text-blue-100">Everyday finds, delivered with care.</p>

          <address className="mt-5 space-y-3 not-italic text-sm text-blue-50">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Nepalgunj%2C%20Nepal"
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-3 hover:text-white"
            >
              <FiMapPin aria-hidden="true" className="mt-0.5 shrink-0" />
              <span>Nepalgunj, Nepal</span>
            </a>
            <a href="tel:+9779816559161" className="flex items-start gap-3 hover:text-white">
              <FiPhone aria-hidden="true" className="mt-0.5 shrink-0" />
              <span>+977 9816559161</span>
            </a>
            <a href="mailto:support@sanobazar.com" className="flex items-start gap-3 hover:text-white">
              <FiMail aria-hidden="true" className="mt-0.5 shrink-0" />
              <span className="break-all">support@sanobazar.com</span>
            </a>
          </address>
        </section>

        <section>
          <h2 className="text-lg font-bold">Location Map</h2>
          <div className="mt-4 overflow-hidden rounded-xl border border-white/20 bg-white/10 shadow-lg">
            <iframe
              title="Sano Bazar location in Nepalgunj"
              className="h-48 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.openstreetmap.org/export/embed.html?bbox=81.5866%2C28.0206%2C81.6466%2C28.0806&layer=mapnik&marker=28.0506%2C81.6166"
            />
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Nepalgunj%2C%20Nepal"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-100 hover:text-white"
          >
            Open map <FiArrowUpRight aria-hidden="true" />
          </a>
        </section>

        <nav aria-label="About Sano Bazar">
          <h2 className="text-lg font-bold">About Us</h2>
          <ul className="mt-4 space-y-3 text-sm text-blue-50">
            <li><Link to="/about" className="hover:text-white">Our Story</Link></li>
            <li><Link to="/about" className="hover:text-white">Why Shop With Us</Link></li>
            <li><Link to="/contact" className="hover:text-white">Customer Support</Link></li>
          </ul>
        </nav>

        <nav aria-label="Quick links">
          <h2 className="text-lg font-bold">Quick Links</h2>
          <ul className="mt-4 space-y-3 text-sm text-blue-50">
            <li><Link to="/products" className="hover:text-white">Shop All</Link></li>
            <li><Link to="/cart" className="hover:text-white">Shopping Cart</Link></li>
            <li><Link to="/profile" className="hover:text-white">My Account</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
          </ul>
        </nav>
      </div>

      <div className="mt-9 border-t border-white/20 pt-5 text-center text-xs text-blue-100 sm:flex sm:items-center sm:justify-between sm:text-left">
        <p>© {new Date().getFullYear()} Sano Bazar. All rights reserved.</p>
        <Link to="/products" className="mt-2 inline-block font-semibold hover:text-white sm:mt-0">
          Find your next favorite
        </Link>
      </div>
    </div>
  </footer>
);

export default Footer;

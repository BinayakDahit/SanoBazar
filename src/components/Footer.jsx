import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiMail, FiMapPin, FiPhone } from "react-icons/fi";

const Footer = () => (
  <footer className="mt-16 border-t border-[#dfd7c8] bg-[#252321] text-white">
    <div className="mx-auto max-w-7xl px-4 pb-6 pt-10">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1fr_1.15fr_.65fr_.65fr] lg:gap-10">
        <section>
          <Link to="/" className="inline-flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#b62b2b] text-lg font-black">स</span>
            <span>
              <strong className="block text-xl leading-none">Sano Bazar</strong>
              <small className="mt-1 block text-[9px] font-bold uppercase tracking-[0.22em] text-[#efaaa5]">Sano soch, sundar lagi</small>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-[#bbb4aa]">
            Everyday finds, honest prices, and simple delivery across Nepal.
          </p>

          <address className="mt-5 space-y-3 not-italic text-sm text-[#dcd7cf]">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Nepalgunj%2C%20Nepal"
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-3 transition hover:text-[#efaaa5]"
            >
              <FiMapPin aria-hidden="true" className="mt-0.5 shrink-0 text-[#efaaa5]" />
              <span>Nepalgunj, Nepal</span>
            </a>
            <a href="tel:+9779816559161" className="flex items-start gap-3 transition hover:text-[#efaaa5]">
              <FiPhone aria-hidden="true" className="mt-0.5 shrink-0 text-[#efaaa5]" />
              <span>+977 9816559161</span>
            </a>
            <a href="mailto:support@sanobazar.com" className="flex items-start gap-3 transition hover:text-[#efaaa5]">
              <FiMail aria-hidden="true" className="mt-0.5 shrink-0 text-[#efaaa5]" />
              <span className="break-all">support@sanobazar.com</span>
            </a>
          </address>
        </section>

        <section>
          <h2 className="text-sm font-black uppercase tracking-[0.16em] text-[#efaaa5]">Find us</h2>
          <div className="mt-4 h-44 overflow-hidden rounded-lg border border-white/10 bg-white">
            <iframe
              title="Sano Bazar location in Nepalgunj"
              className="h-full w-full grayscale-[15%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.openstreetmap.org/export/embed.html?bbox=81.5866%2C28.0206%2C81.6466%2C28.0806&layer=mapnik&marker=28.0506%2C81.6166"
            />
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Nepalgunj%2C%20Nepal"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#dcd7cf] transition hover:text-[#efaaa5]"
          >
            Open in Google Maps <FiArrowUpRight aria-hidden="true" />
          </a>
        </section>

        <nav aria-label="About Sano Bazar">
          <h2 className="text-sm font-black uppercase tracking-[0.16em] text-[#efaaa5]">Sano Bazar</h2>
          <ul className="mt-4 space-y-3 text-sm text-[#dcd7cf]">
            <li><Link to="/about" className="hover:text-white">Our story</Link></li>
            <li><Link to="/about" className="hover:text-white">Why us</Link></li>
            <li><Link to="/contact" className="hover:text-white">Customer support</Link></li>
          </ul>
        </nav>

        <nav aria-label="Quick links">
          <h2 className="text-sm font-black uppercase tracking-[0.16em] text-[#efaaa5]">Quick links</h2>
          <ul className="mt-4 space-y-3 text-sm text-[#dcd7cf]">
            <li><Link to="/products" className="hover:text-white">Shop all</Link></li>
            <li><Link to="/cart" className="hover:text-white">Shopping cart</Link></li>
            <li><Link to="/profile" className="hover:text-white">My account</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact us</Link></li>
          </ul>
        </nav>
      </div>

      <div className="mt-8 border-t border-white/10 pt-5 text-xs text-[#aaa398] sm:flex sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Sano Bazar. All rights reserved.</p>
        <Link to="/products" className="mt-2 inline-block font-semibold hover:text-white sm:mt-0">
          Find your next favorite
        </Link>
      </div>
    </div>
  </footer>
);

export default Footer;

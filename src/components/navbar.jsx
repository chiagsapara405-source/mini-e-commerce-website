import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger"; 
import { useRef, useState } from "react";
import { Link } from "react-router";
import { ShoppingCart } from 'lucide-react';
import { useCart } from "../context/CartContext.jsx";
gsap.registerPlugin(ScrollTrigger, useGSAP);

function Navbar() {
  const { totalItems } = useCart();
  const navRef = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useGSAP(() => {
    gsap.from(navRef.current, {
      y: -80,
      opacity: 0,
      duration: 0.8,
      delay: 0.2,
      ease: "power3.out",
    });

    let lastY = 0;
    ScrollTrigger.create({
      start: "top top",
      onUpdate: (self) => {
        const y = self.scroll();
        gsap.to(navRef.current, {
          y: y > lastY && y > 100 ? -100 : 0,
          duration: 0.3,
          ease: "power2.out",
        });
        lastY = y;
      },
    });
  }, { scope: navRef });

  // Split nav links to handle cart icon separately for proper hover alignment
  const mainNavLinks = [
    { label: "Home", to: "/" },
    { label: "Trending Collection", to: "/trendingCollection" },
  ];
  const subLinks = [
    { label: "Men", to: "/men" },
    { label: "Women", to: "/women" },
  ];
  const cartLink = { label: "Cart", to: "/cart" };

  return (
    <nav
      ref={navRef}
      className="w-full fixed top-0 left-0 z-50"
      style={{ WebkitBackdropFilter: "blur(16px)", backdropFilter: "blur(16px)" }}
    >
      
      <div
        className="max-w-7xl rounded-xl mt-5 mx-auto px-6 h-16 flex items-center w-full border border-white/10 bg-white/30 shadow-lg"
        style={{
          background: "rgba(255,255,255,0.20)",
          boxShadow: "0 4px 32px 0 rgba(31, 38, 135, 0.15)",
          border: "1px solid rgba(255,255,255,0.22)",
          WebkitBackdropFilter: "blur(16px)",
          backdropFilter: "blur(16px)",
        }}
      >
        {/* Desktop navigation links (Left) */}
        <div className="hidden lg:flex flex-1 justify-start items-center">
          <ul className="flex items-center gap-2">
            {mainNavLinks.map((link) => (
              <li key={link.to}>
                <Link
                  className="px-3 py-1 rounded-lg hover:bg-white/40 transition-colors font-medium text-gray-800"
                  to={link.to}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {/* Cart link with properly sized icon to match hover area */}
            <li>
              <Link
                className="px-3 py-1 rounded-lg hover:bg-white/40 transition-colors font-medium text-gray-800 inline-flex items-center justify-center relative"
                to={cartLink.to}
                aria-label={cartLink.label}
              >
                <ShoppingCart strokeWidth={2} className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                    {totalItems > 9 ? "9+" : totalItems}
                  </span>
                )}
              </Link>
            </li>
          </ul>
        </div>
        
        {/* Brand/Logo (Center, always centered) */}
        <div className="flex-1 flex items-center justify-center">
          <h1 className="tracking-[6px] md:tracking-[10px] xl:tracking-[20px] text-3xl sm:text-xl md:text-2xl font-bold text-gray-800 drop-shadow pointer-events-auto">
            Aura
          </h1>
        </div>
        
        {/* Desktop navigation links (Right) */}
        <div className="hidden lg:flex flex-1 justify-end items-center">
          <ul className="flex items-center gap-6">
            {subLinks.map((link) => (
              <li key={link.to}>
                <Link
                  className="px-3 py-1 rounded-lg hover:bg-white/40 transition-colors font-medium text-gray-800"
                  to={link.to}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden flex-1 justify-end">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center p-2 rounded-md text-gray-800 hover:bg-white/40 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
            aria-label="Open main menu"
          >
            <svg className="h-7 w-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed top-20 left-0 w-full bg-white/90 shadow z-50 animate-slideDown">
          <ul className="flex flex-col gap-2 px-6 py-4">
            {[...mainNavLinks, cartLink, ...subLinks].map((link) => (
              <li key={link.to}>
                <Link
                  className="block w-full px-3 py-2 rounded-lg hover:bg-white/70 font-medium text-gray-800 flex items-center gap-2"
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.to === "/cart" ? (
                    <span className="relative">
                      <ShoppingCart strokeWidth={2} className="w-5 h-5" />
                      {totalItems > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                          {totalItems > 9 ? "9+" : totalItems}
                        </span>
                      )}
                    </span>
                  ) : null}
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
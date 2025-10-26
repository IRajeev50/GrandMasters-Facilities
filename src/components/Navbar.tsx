import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, MapPin, BadgeCheck, Users } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const hoverTimer = useRef<number | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const pathname = location.pathname;
  const isAboutArea = pathname.startsWith("/about") || ["/branches","/certifications","/clientele"].includes(pathname);
  const linkBase = "px-3 py-2 text-sm font-medium transition-colors ";
  const linkClass = (active: boolean) => `${linkBase} ${active ? "text-saas-orange" : "text-white hover:text-saas-orange"}`;

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Function to check if a link is active
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const navRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const onScroll = () => {
      const n = navRef.current;
      if (!n) return;
      if (window.scrollY > 16) n.classList.add('navbar-scrolled');
      else n.classList.remove('navbar-scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav ref={navRef} className="bg-saas-black bg-opacity-90 backdrop-blur-sm sticky top-0 z-50 border-b border-saas-darkGray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link
              to="/"
              className="flex items-center"
              onClick={(e) => {
                e.preventDefault();
                setIsOpen(false);
                setAboutOpen(false);
                if (location.pathname !== "/") navigate("/");
                // clear hash if present and scroll to top smoothly
                if (window.location.hash) window.history.replaceState(null, "", "/");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <img src="/logo.png" alt="Grand Masters logo" className="h-10 w-auto mr-2 object-contain" />
              <span className="text-2xl font-bold bg-gradient-to-r from-saas-orange to-amber-500 bg-clip-text text-transparent">
                GrandMasters Facilities
              </span>
            </Link>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-4">
              <a href="#home" className={linkClass(pathname === "/")}>Home</a>
              <div 
                className="relative"
                onMouseEnter={() => {
                  if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
                  hoverTimer.current = window.setTimeout(() => setAboutOpen(true), 120);
                }}
                onMouseLeave={() => {
                  if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
                  hoverTimer.current = window.setTimeout(() => setAboutOpen(false), 120);
                }}
              >
                <Link
                  to="/#about"
                  className={`${linkClass(isAboutArea)} inline-block`}
                  onClick={() => setAboutOpen(false)}
                >
                  About
                </Link>
                {aboutOpen && (
                  <div className="absolute left-0 mt-2 z-50">
                    <div className="min-w-[240px] rounded-lg border border-gray-800 bg-saas-darkGray shadow-lg py-2">
                      <Link to="/about/vision" className={`flex items-center gap-2 px-4 py-2 text-sm ${pathname === "/about/vision" ? "text-white bg-saas-black" : "text-gray-200 hover:text-white hover:bg-saas-black"}`}>
                        <span>Our Vision</span>
                      </Link>
                      <Link to="/about/mission" className={`flex items-center gap-2 px-4 py-2 text-sm ${pathname === "/about/mission" ? "text-white bg-saas-black" : "text-gray-200 hover:text-white hover:bg-saas-black"}`}>
                        <span>Our Mission</span>
                      </Link>
                      
                      <Link to="/about/key-differentiators" className={`flex items-center gap-2 px-4 py-2 text-sm ${pathname === "/about/key-differentiators" ? "text-white bg-saas-black" : "text-gray-200 hover:text-white hover:bg-saas-black"}`}>
                        <BadgeCheck className="h-4 w-4 text-saas-orange" />
                        <span>Key Differentiators</span>
                      </Link>
                      <Link to="/branches" className={`flex items-center gap-2 px-4 py-2 text-sm ${pathname === "/branches" ? "text-white bg-saas-black" : "text-gray-200 hover:text-white hover:bg-saas-black"}`}>
                        <MapPin className="h-4 w-4 text-saas-orange" />
                        <span>Branches</span>
                      </Link>
                      <Link to="/certifications" className={`flex items-center gap-2 px-4 py-2 text-sm ${pathname === "/certifications" ? "text-white bg-saas-black" : "text-gray-200 hover:text-white hover:bg-saas-black"}`}>
                        <BadgeCheck className="h-4 w-4 text-saas-orange" />
                        <span>Certifications</span>
                      </Link>
                      <Link to="/clientele" className={`flex items-center gap-2 px-4 py-2 text-sm ${pathname === "/clientele" ? "text-white bg-saas-black" : "text-gray-200 hover:text-white hover:bg-saas-black"}`}>
                        <Users className="h-4 w-4 text-saas-orange" />
                        <span>Clientele</span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
              <a href="#features" className={linkClass(false)}>Our Services</a>
              <a href="#industries" className={linkClass(false)}>Industries We Serve</a>
              <a href="#contact" className={linkClass(false)}>Contact</a>
              <a href="#faq" className={linkClass(false)}>FAQ</a>
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block invisible">
            <Link
              to="https://codescandy.com/"
              target="_blank"
              className="btn-primary w-full"
            >
              Get Template
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-white focus:outline-none"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-saas-darkGray">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" className={`block px-3 py-2 text-base ${pathname === "/" ? "text-saas-orange" : "text-white hover:text-saas-orange"}`} onClick={() => setIsOpen(false)}>Home</a>
            <Link to="/#about" className={`block px-3 py-2 text-base ${isAboutArea ? "text-saas-orange" : "text-white hover:text-saas-orange"}`} onClick={() => setIsOpen(false)}>About</Link>
            <div className="ml-4 space-y-1">
              <Link to="/about/vision" className={`block px-3 py-2 text-sm ${pathname === "/about/vision" ? "text-white" : "text-gray-300 hover:text-white"}`} onClick={() => setIsOpen(false)}>Our Vision</Link>
              <Link to="/about/mission" className={`block px-3 py-2 text-sm ${pathname === "/about/mission" ? "text-white" : "text-gray-300 hover:text-white"}`} onClick={() => setIsOpen(false)}>Our Mission</Link>
              
              <Link to="/about/key-differentiators" className={`block px-3 py-2 text-sm ${pathname === "/about/key-differentiators" ? "text-white" : "text-gray-300 hover:text-white"}`} onClick={() => setIsOpen(false)}>Key Differentiators</Link>
              <Link to="/branches" className={`block px-3 py-2 text-sm ${pathname === "/branches" ? "text-white" : "text-gray-300 hover:text-white"}`} onClick={() => setIsOpen(false)}>Branches</Link>
              <Link to="/certifications" className={`block px-3 py-2 text-sm ${pathname === "/certifications" ? "text-white" : "text-gray-300 hover:text-white"}`} onClick={() => setIsOpen(false)}>Certifications</Link>
              <Link to="/clientele" className={`block px-3 py-2 text-sm ${pathname === "/clientele" ? "text-white" : "text-gray-300 hover:text-white"}`} onClick={() => setIsOpen(false)}>Clientele</Link>
            </div>
            <a href="#features" className="block px-3 py-2 text-base font-medium text-white hover:text-saas-orange" onClick={() => setIsOpen(false)}>Our Services</a>
            <a href="#industries" className="block px-3 py-2 text-base font-medium text-white hover:text-saas-orange" onClick={() => setIsOpen(false)}>Industries We Serve</a>
            <a href="#contact" className="block px-3 py-2 text-base font-medium text-white hover:text-saas-orange" onClick={() => setIsOpen(false)}>Contact</a>
            <a href="#faq" className="block px-3 py-2 text-base font-medium text-white hover:text-saas-orange" onClick={() => setIsOpen(false)}>FAQ</a>
            <div className="mt-4 px-3 py-2">
              <Link
                to="https://codescandy.com/"
                target="_blank"
                className="btn-primary w-full"
              >
                Get Template
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

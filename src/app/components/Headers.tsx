import React, { useState, useEffect } from "react";
import { Menu, X, Instagram, Facebook, Twitter } from "lucide-react";
import { themeColoe } from "../utils/colors";

const Headers = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const themeColor = "#1e3a8a"; // Deep blue - adjust as needed

  const navigations = [
    { name: "Bio", href: "#bio" },
    { name: "About Us", href: "#about" },
    { name: "Photo Archive", href: "#archive" },
    { name: "Conference", href: "#conference" },
    { name: "Calendar", href: "#calendar" },
  ];

  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  return (
    <>
      <header
        style={{ backgroundColor: themeColoe.main }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "shadow-xl backdrop-blur-sm bg-opacity-95" : ""
        }`}
      >
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center justify-between px-8 py-6">
          {/* Logo */}
          <a href="#home" className="group">
            <h1 className="text-3xl font-bold text-white tracking-tight transition-all duration-300 group-hover:tracking-wide">
              Joshua Saffa
            </h1>
            <div className="h-0.5 w-0 bg-white transition-all duration-300 group-hover:w-full"></div>
          </a>

          {/* Navigation Links */}
          <nav className="flex items-center space-x-1">
            {navigations.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="relative px-4 py-2 text-white font-medium transition-all duration-300 hover:text-blue-200 group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center space-x-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-10 h-10 rounded-full border border-white  bg-opacity-10 hover:bg-opacity-20 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-12 backdrop-blur-sm"
              >
                <social.icon className="w-5 h-5 text-white" />
              </a>
            ))}
          </div>
        </div>

        {/* Mobile/Tablet Navigation */}
        <div className="lg:hidden flex items-center justify-between px-6 py-5">
          <a href="#home">
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Joshua Saffa
            </h1>
          </a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-10 h-10 rounded-lg  bg-opacity-10 hover:bg-opacity-20 flex items-center justify-center transition-all duration-300 backdrop-blur-sm"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          isOpen ? "visible" : "invisible"
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black transition-opacity duration-300 ${
            isOpen ? "opacity-50" : "opacity-0"
          }`}
          onClick={() => setIsOpen(false)}
        ></div>

        {/* Menu Panel */}
        <div
          style={{ backgroundColor: themeColoe.main }}
          className={`absolute top-0 right-0 bottom-0 w-80 max-w-full shadow-2xl transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full p-8 pt-24">
            {/* Navigation Links */}
            <nav className="flex flex-col space-y-1 mb-8">
              {navigations.map((item, index) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="group py-4 px-4 -mx-4 text-white hover:text-gray-500 text-lg font-medium rounded-lg hover:bg-white hover:bg-opacity-10 transition-all duration-300"
                  style={{
                    animationDelay: `${index * 50}ms`,
                    animation: isOpen
                      ? "slideInRight 0.3s ease-out forwards"
                      : "none",
                  }}
                >
                  <span className="flex items-center justify-between">
                    {item.name}
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      →
                    </span>
                  </span>
                </a>
              ))}
            </nav>

            {/* Social Links */}
            <div className="mt-auto">
              <p className="text-white text-sm font-medium mb-4 opacity-70">
                Connect with us
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-12 h-12 rounded-full border-white border bg-opacity-10 hover:bg-opacity-20 flex items-center justify-center transition-all duration-300 hover:scale-110 backdrop-blur-sm"
                    style={{
                      animationDelay: `${(navigations.length + index) * 50}ms`,
                      animation: isOpen
                        ? "slideInRight 0.3s ease-out forwards"
                        : "none",
                    }}
                  >
                    <social.icon className="w-5 h-5 text-white" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
};

export default Headers;

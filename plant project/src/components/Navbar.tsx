import { useState, useEffect } from "react";
import "./Navbar.css";
import { CiSearch } from "react-icons/ci";
import { IoBagHandleOutline } from "react-icons/io5";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import logoImg from "../assets/icons/logo.png";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Listen to scroll to apply glassmorphism effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Keyboard accessibility: close open menus with the Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSearchOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className={`navbar-header ${isScrolled ? "scrolled" : ""}`}>
      <div className="container">
        <nav className="navbar" role="navigation" aria-label="Main Navigation">
          <div className="navbar-logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <img src={logoImg} className="logo-icon" alt="FloraVision Logo" />
            <span>FloraVision.</span>
          </div>

          {/* Desktop Navigation Links */}
          <ul className="navbar-links">
            <li className="active">Home</li>
            <li className="dropdown-link">
              Plants Type <span className="nav-arrow">▾</span>
            </li>
            <li>More</li>
            <li>Contact</li>
          </ul>

          <div className="navbar-actions">
            {/* Search container */}
            <div className={`search-container ${isSearchOpen ? "open" : ""}`} role="search">
              <input
                type="text"
                placeholder="Search plants..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
                aria-label="Search items"
              />
              <button
                type="button"
                className="icon-btn"
                onClick={() => setIsSearchOpen((prev) => !prev)}
                aria-label="Toggle search input"
                aria-expanded={isSearchOpen}
              >
                <CiSearch />
              </button>
            </div>

            {/* Shopping Cart Bag */}
            <button
              type="button"
              className="icon-btn cart-btn"
              aria-label="Shopping cart"
            >
              <IoBagHandleOutline />
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <HiX /> : <HiMenuAlt3 />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Drawer Overlay */}
      {isMobileMenuOpen && (
        <div
          className="mobile-drawer"
          onClick={() => setIsMobileMenuOpen(false)}
          role="presentation"
        >
          <ul
            className="mobile-links"
            onClick={(e) => e.stopPropagation()}
            role="menu"
          >
            <li role="menuitem" className="active" onClick={() => setIsMobileMenuOpen(false)}>Home</li>
            <li role="menuitem" onClick={() => setIsMobileMenuOpen(false)}>Plants Type</li>
            <li role="menuitem" onClick={() => setIsMobileMenuOpen(false)}>More</li>
            <li role="menuitem" onClick={() => setIsMobileMenuOpen(false)}>Contact</li>
          </ul>
        </div>
      )}
    </header>
  );
}
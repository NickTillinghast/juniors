import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";

import SampleButton, { BOOKING_MESSAGE } from "./SampleButton";
import "./Header.css";

const links = [
  { to: "/", label: "Home" },
  { to: "/Barbers", label: "About" },
  { to: "/Services", label: "Services" },
  { to: "/Location", label: "Location" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);

  // Close the mobile menu when tapping anywhere outside the header
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Transparent over the hero photo, solid once the page scrolls
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock page scroll while the mobile menu is open (the CSS only applies it on phone widths)
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    return () => document.documentElement.classList.remove("menu-open");
  }, [open]);

  const close = () => setOpen(false);

  const className = ["site-header", scrolled && "site-header--solid", open && "site-header--open"]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={className} ref={headerRef}>
      <Link to="/" onClick={close} className="wordmark" aria-label="Junior's Barber Parlor — home">
        <span className="wordmark__name">Junior's</span>
        <span className="wordmark__tag">Barber Parlor · PHX</span>
      </Link>
      <nav id="site-nav" className="site-nav">
        {links.map(({ to, label }, i) => (
          <NavLink key={to} to={to} end onClick={close} className="site-nav__link">
            <span className="site-nav__index">0{i + 1}</span>
            {label}
          </NavLink>
        ))}
        <SampleButton message={BOOKING_MESSAGE} className="button button--signal site-nav__book" onClick={close}>
          Book
        </SampleButton>
      </nav>
      <button
        className="burger"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}

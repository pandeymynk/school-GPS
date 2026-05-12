import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";

const Navbar = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Academics", path: "/academics" },
    { name: "Gallery", path: "/gallery" },
    { name: "Information", path: "/information" },
  ];

  return (
    <>
      <nav
        className="fixed top-0 left-0 w-full h-[68px] z-50 flex items-center justify-between px-5 md:px-10 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(2, 8, 16, 0.96)"
            : "rgba(2, 8, 16, 0.75)",
          backdropFilter: "blur(22px)",
          WebkitBackdropFilter: "blur(22px)",
          borderBottom: scrolled
            ? "1px solid rgba(244, 200, 66, 0.12)"
            : "1px solid rgba(255, 255, 255, 0.05)",
          boxShadow: scrolled ? "0 8px 40px rgba(0,0,0,0.55)" : "none",
        }}
      >
        {/* Logo + School Name */}
        <Link to="/" className="flex items-center gap-3 group" onClick={() => setMenuOpen(false)}>
          <div className="relative flex-shrink-0">
            {/* Animated gold ring glow behind logo */}
            <div
              className="absolute inset-0 rounded-full blur-md opacity-60 pulse-gold"
              style={{ background: "rgba(244,200,66,0.35)", margin: "-3px" }}
            />
            {/* Gold gradient ring */}
            <div
              className="relative rounded-full p-[2px]"
              style={{
                background: "linear-gradient(135deg, #f4c842 0%, #fde68a 50%, #e8ad10 100%)",
              }}
            >
              <div className="rounded-full bg-[#020810] p-[2px]">
                <img
                  src="/images/logo.png"
                  alt="Galaxy Star Logo"
                  className="h-9 w-9 object-contain rounded-full"
                />
              </div>
            </div>
          </div>

          <div className="leading-tight">
            <span
              className="block text-[#f0f5ff] text-[11px] sm:text-xs md:text-sm font-black uppercase tracking-[0.12em]"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              Galaxy Star
            </span>
            <span
              className="block text-[9px] sm:text-[10px] md:text-[11px] font-semibold tracking-[0.18em] uppercase"
              style={{ fontFamily: "Nunito, sans-serif", color: "rgba(244,200,66,0.75)" }}
            >
              Public School
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path} className="relative">
                <Link
                  to={item.path}
                  className="text-xs tracking-[0.1em] uppercase font-semibold transition-all duration-300"
                  style={{
                    fontFamily: "Nunito, sans-serif",
                    color: isActive ? "#f4c842" : "#8899b8",
                  }}
                  onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.color = "#f0f5ff"; }}
                  onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.color = "#8899b8"; }}
                >
                  {item.name}
                </Link>
                {isActive && (
                  <span
                    className="absolute -bottom-1 left-0 w-full h-[2px] rounded-full"
                    style={{
                      background: "linear-gradient(90deg, transparent, #f4c842, transparent)",
                    }}
                  />
                )}
              </li>
            );
          })}

          {/* Enroll CTA button */}
          <li>
            <Link
              to="/enroll"
              className="flex items-center gap-2 px-5 py-2 rounded-full text-xs font-black tracking-[0.1em] uppercase transition-all duration-300 hover:scale-105"
              style={{
                fontFamily: "Nunito, sans-serif",
                background: "linear-gradient(135deg, rgba(244,200,66,0.15), rgba(99,102,241,0.12))",
                border: "1px solid rgba(244,200,66,0.35)",
                color: "#f4c842",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background =
                  "linear-gradient(135deg, rgba(244,200,66,0.25), rgba(99,102,241,0.2))";
                e.currentTarget.style.boxShadow = "0 0 18px rgba(244,200,66,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background =
                  "linear-gradient(135deg, rgba(244,200,66,0.15), rgba(99,102,241,0.12))";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full inline-block star-twinkle"
                style={{ background: "#f4c842" }}
              />
              Apply &amp; Enroll
            </Link>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-2xl p-2 z-50 transition-colors duration-200"
          style={{ color: menuOpen ? "#f4c842" : "#f0f5ff" }}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {/* Mobile Side Drawer */}
      <div
        className="fixed top-0 right-0 h-full w-72 z-40 transform transition-transform duration-300 ease-in-out"
        style={{
          transform: menuOpen ? "translateX(0)" : "translateX(100%)",
          background: "rgba(2, 8, 20, 0.98)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderLeft: "1px solid rgba(244,200,66,0.1)",
        }}
      >
        {/* Decorative nebula glow */}
        <div
          className="absolute top-0 right-0 w-40 h-40 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(244,200,66,0.08) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-10 left-0 w-32 h-32 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)",
          }}
        />

        <div className="pt-24 px-7">
          {/* Star divider */}
          <div
            className="w-full h-px mb-8"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(244,200,66,0.4), transparent)",
            }}
          />

          <ul className="flex flex-col gap-6">
            {[...navItems, { name: "Apply & Enroll", path: "/enroll" }].map(
              (item) => {
                const isActive = location.pathname === item.path;
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="flex items-center justify-between w-full text-xs tracking-[0.1em] uppercase font-bold transition-all duration-300"
                      style={{
                        fontFamily: "Nunito, sans-serif",
                        color: isActive ? "#f4c842" : "#8899b8",
                      }}
                      onClick={() => setMenuOpen(false)}
                    >
                      <span>{item.name}</span>
                      <HiOutlineArrowNarrowRight
                        className="text-base"
                        style={{ color: "#f4c842", opacity: isActive ? 1 : 0.5 }}
                      />
                    </Link>
                    {isActive && (
                      <div
                        className="h-px mt-2"
                        style={{
                          background:
                            "linear-gradient(90deg, rgba(244,200,66,0.5), transparent)",
                        }}
                      />
                    )}
                  </li>
                );
              }
            )}
          </ul>

          <div className="mt-10">
            <p
              className="text-[10px] tracking-[0.15em] uppercase"
              style={{ fontFamily: "Nunito, sans-serif", color: "rgba(136,153,184,0.5)" }}
            >
              Affiliated to I.C.S.E. &amp; I.S.C.
            </p>
            <p
              className="text-[10px] tracking-[0.15em]"
              style={{ fontFamily: "Nunito, sans-serif", color: "rgba(244,200,66,0.4)" }}
            >
              PU-158
            </p>
          </div>
        </div>
      </div>

      {/* Backdrop overlay when mobile menu is open */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-30 md:hidden"
          style={{ background: "rgba(0,0,0,0.5)" }}
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;

import React from "react";
import { Link } from "react-router-dom";
import { FaYoutube, FaInstagram, FaFacebook } from "react-icons/fa";
import { MdEmail, MdPhone, MdAccessTime } from "react-icons/md";

const Footer = () => {
  const menuLinks = [
    { name: "Home", path: "/" },
    { name: "Academics", path: "/academics" },
    { name: "Gallery", path: "/gallery" },
    { name: "Information", path: "/information" },
    { name: "Apply & Enroll", path: "/enroll" },
  ];

  const socials = [
    {
      href: "https://www.youtube.com/@galaxystarschool",
      icon: <FaYoutube />,
      label: "YouTube",
      hoverColor: "#ef4444",
    },
    {
      href: "https://www.instagram.com/galaxystarschool/",
      icon: <FaInstagram />,
      label: "Instagram",
      hoverColor: "#f472b6",
    },
    {
      href: "https://www.facebook.com/p/Galaxy-Star-Public-School-Sekhwan-100057501486855/",
      icon: <FaFacebook />,
      label: "Facebook",
      hoverColor: "#93c5fd",
    },
  ];

  return (
    <footer
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #020810 0%, #040b1f 50%, #070f2e 100%)",
        borderTop: "1px solid rgba(244,200,66,0.12)",
      }}
    >
      {/* Top nebula glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(99,102,241,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Main grid */}
      <div className="relative max-w-6xl mx-auto px-6 md:px-10 pt-16 pb-10 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* ── Column 1: School Info + Newsletter ── */}
        <div>
          {/* Logo row */}
          <div className="flex items-center gap-3 mb-6">
            <div
              className="rounded-full p-[2px] flex-shrink-0"
              style={{
                background:
                  "linear-gradient(135deg, #f4c842 0%, #fde68a 50%, #e8ad10 100%)",
              }}
            >
              <div className="rounded-full bg-[#020810] p-[2px]">
                <img
                  src="/images/logo.png"
                  alt="Logo"
                  className="w-10 h-10 object-contain rounded-full"
                />
              </div>
            </div>
            <div>
              <p
                className="text-xs font-black uppercase tracking-[0.12em]"
                style={{ fontFamily: "Orbitron, sans-serif", color: "#f0f5ff" }}
              >
                Galaxy Star
              </p>
              <p
                className="text-[10px] font-semibold tracking-[0.15em] uppercase"
                style={{
                  fontFamily: "Nunito, sans-serif",
                  color: "rgba(244,200,66,0.7)",
                }}
              >
                Public School
              </p>
            </div>
          </div>

          <p
            className="text-sm leading-relaxed mb-6"
            style={{ fontFamily: "Nunito, sans-serif", color: "#8899b8" }}
          >
            Affiliated to I.C.S.E. &amp; I.S.C. (PU-158). Nurturing tomorrow's
            stars through excellence in education since 2012.
          </p>

          {/* Newsletter signup */}
          <p
            className="text-xs font-bold uppercase tracking-[0.1em] mb-2"
            style={{ fontFamily: "Nunito, sans-serif", color: "#f4c842" }}
          >
            Stay Updated
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 text-sm px-4 py-2 rounded-full outline-none"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#f0f5ff",
                fontFamily: "Nunito, sans-serif",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "rgba(244,200,66,0.4)";
                e.currentTarget.style.background = "rgba(244,200,66,0.05)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                e.currentTarget.style.background = "rgba(255,255,255,0.05)";
              }}
            />
            <button
              className="px-4 py-2 rounded-full text-xs font-black transition-all duration-300 hover:scale-105"
              style={{
                fontFamily: "Nunito, sans-serif",
                background: "linear-gradient(135deg, #f4c842, #e8ad10)",
                color: "#020810",
                flexShrink: 0,
              }}
            >
              →
            </button>
          </div>
        </div>

        {/* ── Column 2: Menu ── */}
        <div>
          <h3
            className="text-xs font-black uppercase tracking-[0.2em] mb-6"
            style={{ fontFamily: "Orbitron, sans-serif", color: "#f4c842" }}
          >
            Navigation
          </h3>
          <ul className="space-y-3">
            {menuLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="text-sm font-semibold transition-all duration-200 flex items-center gap-2 group"
                  style={{ fontFamily: "Nunito, sans-serif", color: "#8899b8" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#f0f5ff";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#8899b8";
                  }}
                >
                  <span
                    className="inline-block w-1 h-1 rounded-full transition-all duration-200 group-hover:w-3"
                    style={{ background: "#f4c842", flexShrink: 0 }}
                  />
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Column 3: Contact ── */}
        <div>
          <h3
            className="text-xs font-black uppercase tracking-[0.2em] mb-6"
            style={{ fontFamily: "Orbitron, sans-serif", color: "#f4c842" }}
          >
            Contact Us
          </h3>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <MdAccessTime
                className="text-lg flex-shrink-0 mt-0.5"
                style={{ color: "#6366f1" }}
              />
              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-wide mb-0.5"
                  style={{ fontFamily: "Nunito, sans-serif", color: "#f0f5ff" }}
                >
                  Opening Hours
                </p>
                <p
                  className="text-sm"
                  style={{ fontFamily: "Nunito, sans-serif", color: "#8899b8" }}
                >
                  Monday – Saturday
                </p>
                <p
                  className="text-sm"
                  style={{ fontFamily: "Nunito, sans-serif", color: "#8899b8" }}
                >
                  8:00 AM – 3:00 PM
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MdPhone
                className="text-lg flex-shrink-0 mt-0.5"
                style={{ color: "#f4c842" }}
              />
              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-wide mb-0.5"
                  style={{ fontFamily: "Nunito, sans-serif", color: "#f0f5ff" }}
                >
                  Phone
                </p>
                <a
                  href="tel:+919041321493"
                  className="text-sm transition-colors duration-200"
                  style={{ fontFamily: "Nunito, sans-serif", color: "#8899b8" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#f4c842")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "#8899b8")
                  }
                >
                  +91 90413 21493
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MdEmail
                className="text-lg flex-shrink-0 mt-0.5"
                style={{ color: "#8b5cf6" }}
              />
              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-wide mb-0.5"
                  style={{ fontFamily: "Nunito, sans-serif", color: "#f0f5ff" }}
                >
                  Email
                </p>
                <a
                  href="mailto:galaxystar.sekhwan@gmail.com"
                  className="text-sm break-all transition-colors duration-200"
                  style={{ fontFamily: "Nunito, sans-serif", color: "#8899b8" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#8b5cf6")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "#8899b8")
                  }
                >
                  galaxystar.sekhwan@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div
        className="max-w-6xl mx-auto px-6 md:px-10 pb-8"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6">
          <p
            className="text-xs"
            style={{
              fontFamily: "Nunito, sans-serif",
              color: "rgba(136,153,184,0.5)",
            }}
          >
            © 2024 Galaxy Star Public School, Sekhwan. All rights reserved.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {socials.map(({ href, icon, label, hoverColor }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full flex items-center justify-center text-sm transition-all duration-300"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#8899b8",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = hoverColor;
                  e.currentTarget.style.borderColor = hoverColor;
                  e.currentTarget.style.boxShadow = `0 0 12px ${hoverColor}44`;
                  e.currentTarget.style.background = `${hoverColor}11`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#8899b8";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                }}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

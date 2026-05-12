import React from "react";
import { Link } from "react-router-dom";
import { FaYoutube, FaInstagram, FaFacebookF } from "react-icons/fa";
import { motion } from "framer-motion";

const StarDot = ({ style }) => (
  <div
    className="absolute rounded-full pointer-events-none star-twinkle"
    style={{
      background: "#fff",
      boxShadow: "0 0 5px rgba(255,255,255,0.9)",
      ...style,
    }}
  />
);

const GoldDot = ({ style }) => (
  <div
    className="absolute rounded-full pointer-events-none star-twinkle"
    style={{
      background: "#f4c842",
      boxShadow: "0 0 6px rgba(244,200,66,0.9)",
      animationDelay: "1s",
      ...style,
    }}
  />
);

const Display = () => {
  return (
    <div
      className="relative min-h-screen overflow-hidden flex items-center justify-center"
      style={{
        backgroundImage: "url('/images/galaxy%20star%20wallpaper.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center top",
      }}
    >
      {/* Overlay — lighter so the building shows through */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(2,8,16,0.35) 0%, rgba(2,8,16,0.48) 45%, rgba(2,8,16,0.65) 78%, rgba(2,8,16,0.97) 100%)",
        }}
      />

      {/* Orbital rings */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "50%",
          left: "50%",
          width: "clamp(300px, 70vw, 700px)",
          height: "clamp(300px, 70vw, 700px)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "50%",
          animation: "orbit-centered 80s linear infinite",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-5px",
            top: "50%",
            transform: "translateY(-50%)",
            width: "9px",
            height: "9px",
            borderRadius: "50%",
            background: "#6366f1",
            boxShadow: "0 0 14px rgba(99,102,241,0.9)",
          }}
        />
      </div>
      <div
        className="absolute pointer-events-none"
        style={{
          top: "50%",
          left: "50%",
          width: "clamp(200px, 50vw, 500px)",
          height: "clamp(200px, 50vw, 500px)",
          border: "1px solid rgba(244,200,66,0.12)",
          borderRadius: "50%",
          animation: "orbit-reverse-centered 55s linear infinite",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-4px",
            top: "50%",
            transform: "translateY(-50%)",
            width: "7px",
            height: "7px",
            borderRadius: "50%",
            background: "#f4c842",
            boxShadow: "0 0 12px rgba(244,200,66,0.9)",
          }}
        />
      </div>
      <div
        className="absolute pointer-events-none"
        style={{
          top: "50%",
          left: "50%",
          width: "clamp(120px, 30vw, 300px)",
          height: "clamp(120px, 30vw, 300px)",
          border: "1px solid rgba(99,102,241,0.10)",
          borderRadius: "50%",
          animation: "orbit-centered 35s linear infinite",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-3px",
            top: "50%",
            transform: "translateY(-50%)",
            width: "5px",
            height: "5px",
            borderRadius: "50%",
            background: "#06b6d4",
            boxShadow: "0 0 8px rgba(6,182,212,0.9)",
          }}
        />
      </div>

      {/* Sun decoration */}
      <div
        className="absolute pointer-events-none float-anim"
        style={{
          top: "7%",
          right: "7%",
          width: "clamp(50px,6vw,88px)",
          height: "clamp(50px,6vw,88px)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 35% 35%, #ffe8a8 0%, #ffbf47 55%, #f48a1d 100%)",
          boxShadow:
            "0 0 50px rgba(255,191,71,0.6),0 0 100px rgba(255,140,0,0.3)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          top: "3%",
          right: "3%",
          width: "clamp(110px,14vw,185px)",
          height: "clamp(110px,14vw,185px)",
          border: "1px solid rgba(255,255,255,0.14)",
          borderRadius: "50%",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          top: "0%",
          right: "0%",
          width: "clamp(150px,18vw,250px)",
          height: "clamp(150px,18vw,250px)",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: "50%",
        }}
      />

      {/* Stars */}
      <StarDot
        style={{
          top: "12%",
          left: "8%",
          width: "3px",
          height: "3px",
          animationDelay: "0s",
        }}
      />
      <StarDot
        style={{
          top: "22%",
          left: "20%",
          width: "2px",
          height: "2px",
          animationDelay: "1.2s",
        }}
      />
      <StarDot
        style={{
          top: "35%",
          left: "6%",
          width: "2px",
          height: "2px",
          animationDelay: "0.7s",
        }}
      />
      <StarDot
        style={{
          top: "55%",
          left: "15%",
          width: "3px",
          height: "3px",
          animationDelay: "2.1s",
        }}
      />
      <StarDot
        style={{
          top: "18%",
          right: "30%",
          width: "2px",
          height: "2px",
          animationDelay: "1.8s",
        }}
      />
      <StarDot
        style={{
          top: "42%",
          right: "18%",
          width: "3px",
          height: "3px",
          animationDelay: "0.9s",
        }}
      />
      <GoldDot
        style={{
          top: "28%",
          left: "40%",
          width: "3px",
          height: "3px",
          animationDelay: "0.5s",
        }}
      />
      <GoldDot
        style={{
          top: "62%",
          right: "35%",
          width: "2px",
          height: "2px",
          animationDelay: "2.3s",
        }}
      />

      {/* Shooting star */}
      <div
        className="pointer-events-none"
        style={{
          position: "absolute",
          top: "20%",
          right: "25%",
          width: "120px",
          height: "1px",
          background: "linear-gradient(90deg,rgba(244,200,66,0.9),transparent)",
          animation: "shooting-star 9s ease-in infinite",
          animationDelay: "3s",
        }}
      />

      {/* ── Hero content ── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 text-center px-6 max-w-3xl mx-auto w-full"
      >

        <div className="relative z-10">
          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex justify-center mb-5"
          >
            <span className="section-badge">
              <span
                className="inline-block w-1.5 h-1.5 rounded-full star-twinkle"
                style={{ background: "#f4c842" }}
              />
              Explore · Learn · Orbit Excellence
              <span
                className="inline-block w-1.5 h-1.5 rounded-full star-twinkle"
                style={{ background: "#f4c842", animationDelay: "1.2s" }}
              />
            </span>
          </motion.div>

          {/* School Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h1
              className="uppercase leading-none mb-1"
              style={{
                fontFamily: "Orbitron, sans-serif",
                fontWeight: 900,
                fontSize: "clamp(2rem, 5.5vw, 4.2rem)",
                letterSpacing: "0.05em",
                color: "#f4c842",
                filter:
                  "drop-shadow(0 0 18px rgba(244,200,66,0.55)) drop-shadow(0 3px 6px rgba(0,0,0,0.9))",
              }}
            >
              Galaxy Star
            </h1>
            <h1
              className="uppercase leading-none"
              style={{
                fontFamily: "Orbitron, sans-serif",
                fontWeight: 900,
                fontSize: "clamp(1.5rem, 4vw, 3rem)",
                letterSpacing: "0.12em",
                color: "#ffffff",
                filter: "drop-shadow(0 3px 8px rgba(0,0,0,0.95))",
              }}
            >
              Public School
            </h1>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="cosmic-divider w-56 mx-auto my-5"
          />

          {/* Affiliation + Award */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="flex flex-col items-center gap-2 mb-7"
          >
            <p
              className="font-semibold tracking-widest uppercase"
              style={{
                fontFamily: "Nunito, sans-serif",
                fontSize: "clamp(0.68rem, 1.4vw, 0.85rem)",
                color: "#e2eaf8",
              }}
            >
              ICSE&nbsp;
              <span style={{ color: "#94a3b8", fontWeight: 400 }}>
                (Class X)
              </span>
              &ensp;·&ensp; ISC&nbsp;
              <span style={{ color: "#94a3b8", fontWeight: 400 }}>
                (Class XII)
              </span>
              &ensp;·&ensp; Affiliation No.&nbsp;
              <span style={{ color: "#f4c842", fontWeight: 800 }}>PU-158</span>
            </p>
            <div
              className="flex items-center gap-2 px-4 py-1.5 rounded-full"
              style={{
                background: "rgba(244,200,66,0.12)",
                border: "1px solid rgba(244,200,66,0.35)",
                fontFamily: "Nunito, sans-serif",
                fontSize: "clamp(0.65rem, 1.3vw, 0.8rem)",
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: "#f4c842",
              }}
            >
              🏆&nbsp;2× FAP National Award Winner&nbsp;🏆
            </div>
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              to="/academics"
              className="cosmic-btn-gold px-8 py-3 rounded-full font-black tracking-wide"
              style={{ fontFamily: "Nunito, sans-serif", fontSize: "0.88rem" }}
            >
              Explore Academics
            </Link>
            <Link
              to="/enroll"
              className="cosmic-btn-outline px-8 py-3 rounded-full font-bold tracking-wide"
              style={{ fontFamily: "Nunito, sans-serif", fontSize: "0.88rem" }}
            >
              Apply &amp; Enroll
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Social icons */}
      <div className="absolute left-5 bottom-16 z-10 flex flex-col gap-3">
        {[
          {
            href: "https://www.youtube.com/@galaxystarschool",
            label: "YouTube",
            icon: <FaYoutube />,
            hoverColor: "#ef4444",
          },
          {
            href: "https://www.instagram.com/galaxystarschool/",
            label: "Instagram",
            icon: <FaInstagram />,
            hoverColor: "#f472b6",
          },
          {
            href: "https://www.facebook.com/p/Galaxy-Star-Public-School-Sekhwan-100057501486855/",
            label: "Facebook",
            icon: <FaFacebookF />,
            hoverColor: "#93c5fd",
          },
        ].map(({ href, label, icon, hoverColor }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="w-9 h-9 rounded-full flex items-center justify-center text-sm transition-all duration-300"
            style={{
              background: "rgba(4,11,31,0.75)",
              border: "1px solid rgba(255,255,255,0.18)",
              color: "#cbd5e1",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = hoverColor;
              e.currentTarget.style.borderColor = hoverColor;
              e.currentTarget.style.boxShadow = `0 0 12px ${hoverColor}55`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#cbd5e1";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            {icon}
          </a>
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span
          className="text-[9px] tracking-[0.25em] uppercase"
          style={{
            fontFamily: "Nunito, sans-serif",
            color: "rgba(203,213,225,0.55)",
          }}
        >
          Scroll
        </span>
        <div
          className="w-px h-7 scroll-bounce"
          style={{
            background:
              "linear-gradient(to bottom, rgba(244,200,66,0.7), transparent)",
          }}
        />
      </div>
    </div>
  );
};

export default Display;

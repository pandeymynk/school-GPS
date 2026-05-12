import React, { useState } from "react";
import { GrFormNext, GrFormPrevious } from "react-icons/gr";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const images = [
  "/images/GALLERY WEB 5.jpg",
  "/images/GALLERY WEB 6.jpg",
  "/images/school38.jpeg",
];

const Campus = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((p) => (p + 1) % images.length);
  const prev = () =>
    setCurrentIndex((p) => (p === 0 ? images.length - 1 : p - 1));

  return (
    <section
      className="relative py-24 px-6 md:px-16 overflow-hidden"
      style={{ background: "rgba(4,11,31,0.75)" }}
    >
      {/* Ambient glow */}
      <div
        className="absolute left-0 top-0 w-96 h-96 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Divider top */}
      <div className="cosmic-divider mb-16" />

      <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center gap-14">
        {/* ── Text Column ── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2"
        >
          <span className="section-badge mb-5 inline-flex">Campus Life</span>

          <h2
            className="uppercase leading-tight mb-4"
            style={{
              fontFamily: "Orbitron, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.5rem, 3.5vw, 2.8rem)",
              color: "#f0f5ff",
            }}
          >
            Experience Our Campus Life
          </h2>

          <p
            className="leading-relaxed mb-8"
            style={{
              fontFamily: "Nunito, sans-serif",
              fontSize: "clamp(0.9rem, 1.5vw, 1rem)",
              color: "#8899b8",
            }}
          >
            A vibrant, safe, and inspiring space where students learn, grow, and
            discover their potential every single day. Live, learn and grow with
            Galaxy Star Public School.
          </p>

          <Link
            to="/gallery"
            className="inline-block px-8 py-3 rounded-full text-sm font-black tracking-[0.1em] uppercase transition-all duration-300 hover:scale-105"
            style={{
              fontFamily: "Nunito, sans-serif",
              background: "rgba(244,200,66,0.1)",
              border: "1px solid rgba(244,200,66,0.35)",
              color: "#f4c842",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(244,200,66,0.18)";
              e.currentTarget.style.boxShadow = "0 0 20px rgba(244,200,66,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(244,200,66,0.1)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            View Full Gallery →
          </Link>
        </motion.div>

        {/* ── Slideshow Column ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2 relative"
        >
          {/* Outer glow frame */}
          <div
            className="relative rounded-2xl overflow-hidden"
            style={{
              border: "1px solid rgba(6,182,212,0.2)",
              boxShadow:
                "0 0 40px rgba(6,182,212,0.1), 0 16px 48px rgba(0,0,0,0.5)",
            }}
          >
            <img
              src={images[currentIndex]}
              alt={`Campus ${currentIndex + 1}`}
              className="w-full object-cover transition-all duration-500"
              style={{ height: "clamp(200px, 30vw, 420px)" }}
            />

            {/* Bottom overlay with dots indicator */}
            <div
              className="absolute bottom-0 left-0 right-0 py-4 flex justify-center gap-2"
              style={{
                background: "linear-gradient(to top, rgba(2,8,16,0.8), transparent)",
              }}
            >
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === currentIndex ? "20px" : "6px",
                    height: "6px",
                    background:
                      i === currentIndex
                        ? "#f4c842"
                        : "rgba(255,255,255,0.3)",
                    boxShadow:
                      i === currentIndex
                        ? "0 0 8px rgba(244,200,66,0.7)"
                        : "none",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Prev/Next buttons */}
          <button
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 z-10"
            style={{
              background: "rgba(2,8,16,0.75)",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "#f0f5ff",
              backdropFilter: "blur(8px)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(244,200,66,0.15)";
              e.currentTarget.style.borderColor = "rgba(244,200,66,0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(2,8,16,0.75)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
            }}
          >
            <GrFormPrevious className="text-xl" />
          </button>

          <button
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 z-10"
            style={{
              background: "rgba(2,8,16,0.75)",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "#f0f5ff",
              backdropFilter: "blur(8px)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(244,200,66,0.15)";
              e.currentTarget.style.borderColor = "rgba(244,200,66,0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(2,8,16,0.75)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
            }}
          >
            <GrFormNext className="text-xl" />
          </button>
        </motion.div>
      </div>

      {/* Divider bottom */}
      <div className="cosmic-divider mt-16" />
    </section>
  );
};

export default Campus;

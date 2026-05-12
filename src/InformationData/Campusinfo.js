import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const campusSections = [
  {
    title: "Auditorium",
    images: ["/images/GALLERY WEB 5.jpg", "/images/GALLERY WEB 6.jpg"],
    desc: "Our state-of-the-art auditorium is a hub of cultural and academic activities. Equipped with professional lighting and sound systems, it provides an immersive experience for seminars, performances, and ceremonies.",
    color: "#f4c842", border: "rgba(244,200,66,0.2)",
  },
  {
    title: "Main Stage",
    images: ["/images/GALLERY WEB 4.jpg", "/images/GALLERY WEB 3.jpg"],
    desc: "Our open-air stage is the centerpiece for cultural programs, skits, and annual functions. Designed for visibility and sound, it supports performances that engage the entire school community.",
    color: "#8b5cf6", border: "rgba(139,92,246,0.2)",
  },
  {
    title: "Reception Area",
    images: ["/images/GALLERY WEB 5.jpg", "/images/GALLERY WEB 6.jpg"],
    desc: "The reception area serves as the first point of contact for visitors, parents, and students, staffed by a professional team that ensures smooth communication and assistance for all administrative needs.",
    color: "#22c55e", border: "rgba(34,197,94,0.2)",
  },
  {
    title: "Medical Room",
    images: ["/images/GALLERY WEB 4.jpg", "/images/GALLERY WEB 6.jpg"],
    desc: "The well-equipped medical room is available during school hours, managed by trained personnel. It provides first aid, manages minor injuries, and supports student health and safety.",
    color: "#ef4444", border: "rgba(239,68,68,0.2)",
  },
  {
    title: "Playground",
    images: ["/images/GALLERY WEB 4.jpg", "/images/GALLERY WEB 6.jpg"],
    desc: "Our large playground encourages physical activity, sportsmanship, and teamwork. It includes dedicated areas for different games and is an essential part of holistic education at our school.",
    color: "#06b6d4", border: "rgba(6,182,212,0.2)",
  },
];

const CampusSection = ({ title, images, desc, color, border }) => {
  const [index, setIndex] = useState(0);
  return (
    <div
      className="glass-card p-6 mb-6 transition-all duration-300"
      style={{ borderColor: border }}
    >
      <div className="flex flex-col md:flex-row items-center gap-8">
        {/* Image carousel */}
        <div className="relative w-full md:w-[42%] flex-shrink-0 rounded-xl overflow-hidden" style={{ border: `1px solid ${border}` }}>
          <img
            src={images[index]}
            alt={title}
            className="w-full object-cover transition-all duration-500"
            style={{ height: "200px" }}
          />
          {images.length > 1 && (
            <>
              <button
                onClick={() => setIndex((p) => Math.max(0, p - 1))}
                disabled={index === 0}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
                style={{
                  background: "rgba(2,8,16,0.85)",
                  border: `1px solid ${border}`,
                  color: index === 0 ? "#3a4a6a" : color,
                  cursor: index === 0 ? "not-allowed" : "pointer",
                }}
              >
                <IoIosArrowBack size={14} />
              </button>
              <button
                onClick={() => setIndex((p) => Math.min(images.length - 1, p + 1))}
                disabled={index === images.length - 1}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
                style={{
                  background: "rgba(2,8,16,0.85)",
                  border: `1px solid ${border}`,
                  color: index === images.length - 1 ? "#3a4a6a" : color,
                  cursor: index === images.length - 1 ? "not-allowed" : "pointer",
                }}
              >
                <IoIosArrowForward size={14} />
              </button>
            </>
          )}
        </div>
        {/* Text */}
        <div className="flex-1">
          <h3
            className="mb-3 font-bold"
            style={{ fontFamily: "Cinzel, serif", color: color, fontSize: "1rem" }}
          >
            {title}
          </h3>
          <p
            className="leading-relaxed"
            style={{ fontFamily: "Nunito, sans-serif", color: "#8899b8", fontSize: "0.9rem" }}
          >
            {desc}
          </p>
        </div>
      </div>
    </div>
  );
};

const NatureScroll = () => {
  const scrollRef = useRef(null);
  const [pos, setPos] = useState({ left: false, right: true });
  const images = ["/images/GALLERY WEB 5.jpg", "/images/GALLERY WEB 6.jpg", "/images/GALLERY WEB 4.jpg", "/images/GALLERY WEB 3.jpg"];

  const scroll = (dir) => scrollRef.current?.scrollBy({ left: dir === "left" ? -280 : 280, behavior: "smooth" });

  const check = () => {
    const el = scrollRef.current;
    if (!el) return;
    setPos({ left: el.scrollLeft > 0, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 1 });
  };

  useEffect(() => {
    check();
    const el = scrollRef.current;
    el?.addEventListener("scroll", check);
    return () => el?.removeEventListener("scroll", check);
  }, []);

  return (
    <div
      className="glass-card p-6 mb-6"
      style={{ borderColor: "rgba(34,197,94,0.2)" }}
    >
      <h3
        className="mb-4 font-bold"
        style={{ fontFamily: "Cinzel, serif", color: "#22c55e", fontSize: "1rem" }}
      >
        Nature Around Campus
      </h3>
      <div className="relative">
        <button
          onClick={() => scroll("left")}
          disabled={!pos.left}
          className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center z-10 transition-all duration-200"
          style={{ background: "rgba(2,8,16,0.85)", border: "1px solid rgba(34,197,94,0.3)", color: pos.left ? "#22c55e" : "#3a4a6a", cursor: pos.left ? "pointer" : "not-allowed" }}
        >
          <IoIosArrowBack size={14} />
        </button>
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto no-scrollbar pb-2 px-10"
        >
          {images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Nature ${i + 1}`}
              className="min-w-[260px] max-w-[260px] object-cover rounded-xl flex-shrink-0"
              style={{ height: "160px", border: "1px solid rgba(34,197,94,0.2)" }}
            />
          ))}
        </div>
        <button
          onClick={() => scroll("right")}
          disabled={!pos.right}
          className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center z-10 transition-all duration-200"
          style={{ background: "rgba(2,8,16,0.85)", border: "1px solid rgba(34,197,94,0.3)", color: pos.right ? "#22c55e" : "#3a4a6a", cursor: pos.right ? "pointer" : "not-allowed" }}
        >
          <IoIosArrowForward size={14} />
        </button>
      </div>
      <p
        className="mt-4"
        style={{ fontFamily: "Nunito, sans-serif", color: "#8899b8", fontSize: "0.9rem", lineHeight: "1.8" }}
      >
        Surrounded by lush greenery, our campus offers a serene environment that promotes learning and well-being. The natural landscape provides a refreshing escape from the classroom and is ideal for walks, reflection, and connecting with nature.
      </p>
    </div>
  );
};

const Campusinfo = () => (
  <section className="relative min-h-screen py-24 px-6 md:px-16 pt-[90px] overflow-hidden">
    <div
      className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
      style={{ background: "radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)" }}
    />

    <div className="max-w-5xl mx-auto relative z-10">
      <Link
        to="/information"
        className="inline-block text-sm font-bold tracking-wide mb-8"
        style={{ fontFamily: "Nunito, sans-serif", color: "#f4c842" }}
      >
        ← Back to Information
      </Link>

      <span className="section-badge mb-4 inline-flex">Campus</span>
      <h1
        className="uppercase mb-4"
        style={{
          fontFamily: "Orbitron, sans-serif",
          fontWeight: 900,
          fontSize: "clamp(1.8rem, 4vw, 3rem)",
          color: "#f0f5ff",
        }}
      >
        Explore Our Campus
      </h1>
      <div className="cosmic-divider mb-10" />

      {campusSections.slice(0, 1).map((s, i) => <CampusSection key={i} {...s} />)}
      <NatureScroll />
      {campusSections.slice(1).map((s, i) => <CampusSection key={i} {...s} />)}
    </div>

    <Link
      to="/information/calendar"
      className="fixed z-50 left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full items-center justify-center hidden md:flex transition-all duration-300"
      style={{ background: "rgba(2,8,16,0.85)", border: "1px solid rgba(244,200,66,0.3)", color: "#f4c842", backdropFilter: "blur(8px)" }}
    >
      <FaArrowLeft />
    </Link>
    <Link
      to="/information/faculty"
      className="fixed z-50 right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full items-center justify-center hidden md:flex transition-all duration-300"
      style={{ background: "rgba(2,8,16,0.85)", border: "1px solid rgba(244,200,66,0.3)", color: "#f4c842", backdropFilter: "blur(8px)" }}
    >
      <FaArrowRight />
    </Link>
  </section>
);

export default Campusinfo;

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const backgroundImages = ["/renamed_website_images/biology-lab-1.jpg"];

const BiologyLab = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex(
        (prevIndex) => (prevIndex + 1) % backgroundImages.length,
      );
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen py-24 px-6 md:px-16 pt-[90px] overflow-hidden">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('${backgroundImages[currentImageIndex]}')`,
            }}
          />
        </AnimatePresence>
      </div>

      {/* Dark overlay */}
      <div
        className="absolute inset-0 z-1"
        style={{ background: "rgba(2,8,16,0.88)" }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <Link
          to="/academics"
          className="inline-block text-sm font-bold tracking-wide mb-8 transition-colors duration-200"
          style={{ fontFamily: "Nunito, sans-serif", color: "#f4c842" }}
        >
          ← Back to Academics
        </Link>

        <span className="section-badge mb-4 inline-flex">Science Lab</span>
        <h1
          className="uppercase mb-4"
          style={{
            fontFamily: "Orbitron, sans-serif",
            fontWeight: 900,
            fontSize: "clamp(1.8rem, 4vw, 3rem)",
            color: "#f0f5ff",
          }}
        >
          Biology Lab
        </h1>
        <div className="cosmic-divider mb-10" />

        {/* Intro */}
        <div
          className="glass-card p-8 mb-10 grid md:grid-cols-2 gap-8 items-start"
          style={{ borderColor: "rgba(34,197,94,0.2)" }}
        >
          <div className="overflow-hidden rounded-xl h-64">
            <img
              src="/renamed_website_images/biology-lab-1.jpg"
              alt="Biology Lab"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p
              className="leading-relaxed mb-4"
              style={{
                fontFamily: "Nunito, sans-serif",
                color: "#8899b8",
                fontSize: "0.95rem",
              }}
            >
              Our Biology Lab is a vibrant space designed for young scientists
              to explore life sciences in depth. Equipped with high-quality
              microscopes, models, and anatomical charts, students perform
              hands-on experiments to observe cells, tissues, and living
              organisms.
            </p>
            <p
              className="leading-relaxed"
              style={{
                fontFamily: "Nunito, sans-serif",
                color: "#8899b8",
                fontSize: "0.95rem",
              }}
            >
              The lab supports curriculum-based learning as well as independent
              exploration under the supervision of experienced faculty. With a
              focus on safety and curiosity, our lab fosters scientific thinking
              and practical understanding.
            </p>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              img: "/renamed_website_images/biology-lab-1.jpg",
              title: "Microscopic Studies",
            },
            {
              img: "/renamed_website_images/biology-lab-1.jpg",
              title: "Human Anatomy",
            },
            {
              img: "/renamed_website_images/biology-lab-1.jpg",
              title: "Hands-On Learning",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="glass-card overflow-hidden transition-all duration-300 hover:scale-[1.02]"
              style={{ borderColor: "rgba(34,197,94,0.2)" }}
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 text-center">
                <h3
                  className="font-bold"
                  style={{
                    fontFamily: "Cinzel, serif",
                    color: "#22c55e",
                    fontSize: "0.95rem",
                  }}
                >
                  {card.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Link
        to="/academics/chemistry-lab"
        className="fixed z-50 right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full items-center justify-center hidden md:flex transition-all duration-300"
        style={{
          background: "rgba(2,8,16,0.85)",
          border: "1px solid rgba(244,200,66,0.3)",
          color: "#f4c842",
          backdropFilter: "blur(8px)",
        }}
      >
        <FaArrowRight />
      </Link>
    </section>
  );
};

export default BiologyLab;

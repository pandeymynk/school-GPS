import React, { useState } from "react";
import { GrFormNext, GrFormPrevious } from "react-icons/gr";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const images = [
  "/renamed_website_images/campus-palm-trees.jpg",
  "/renamed_website_images/infrastructure-lobby-2.jpg",
  "/renamed_website_images/hostel-room.jpg",
  "/renamed_website_images/infrastructure-section-mobile.jpg",
];

const Campus = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((p) => (p + 1) % images.length);
  const prev = () =>
    setCurrentIndex((p) => (p === 0 ? images.length - 1 : p - 1));

  return (
    <section className="relative py-24 px-6 md:px-16 overflow-hidden bg-[#020810]">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-blue-600/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gold/5 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* ── Text Content ── */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <span className="section-badge mb-6">Our Environment</span>
            <h2
              className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight"
              style={{ fontFamily: "Orbitron, sans-serif" }}
            >
              World-Class <span className="text-gold">Campus</span> Facilities
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-xl">
              Our campus is designed to inspire creativity, foster
              collaboration, and provide students with the tools they need to
              excel in the 21st century. From advanced labs to vibrant
              recreational spaces, every corner of Galaxy Star is a place of
              discovery.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-10 text-gray-300">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-gold" />
                <span className="font-bold uppercase tracking-widest text-xs">
                  Smart Classrooms
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-gold" />
                <span className="font-bold uppercase tracking-widest text-xs">
                  Modern Labs
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-gold" />
                <span className="font-bold uppercase tracking-widest text-xs">
                  Rich Library
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-gold" />
                <span className="font-bold uppercase tracking-widest text-xs">
                  Sports Arena
                </span>
              </div>
            </div>

            <Link
              to="/gallery"
              className="cosmic-btn-gold px-10 py-4 rounded-full text-sm uppercase tracking-widest inline-block"
            >
              Take a Virtual Tour
            </Link>
          </motion.div>

          {/* ── Visual Section (Slider) ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:w-1/2 w-full"
          >
            <div className="relative group p-4 border border-white/5 rounded-[2.5rem] bg-white/5 backdrop-blur-sm">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/3] md:aspect-video">
                <motion.img
                  key={currentIndex}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  src={images[currentIndex]}
                  alt={`Campus facility ${currentIndex + 1}`}
                  className="w-full h-full object-cover"
                />

                {/* Navigation Buttons */}
                <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    onClick={prev}
                    className="w-12 h-12 rounded-full bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-gold hover:text-black transition-all"
                  >
                    <GrFormPrevious size={24} />
                  </button>
                  <button
                    onClick={next}
                    className="w-12 h-12 rounded-full bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-gold hover:text-black transition-all"
                  >
                    <GrFormNext size={24} />
                  </button>
                </div>

                {/* Progress Indicators */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentIndex(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === currentIndex ? "w-8 bg-gold" : "w-4 bg-white/30"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Decorative Corner accents */}
              <div className="absolute -top-2 -right-2 w-12 h-12 border-t-2 border-r-2 border-gold/40 rounded-tr-3xl" />
              <div className="absolute -bottom-2 -left-2 w-12 h-12 border-b-2 border-l-2 border-gold/40 rounded-bl-3xl" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Campus;

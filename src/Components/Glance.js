import React from "react";
import { motion } from "framer-motion";

const images = [
  {
    src: "/images/GALLERY WEB 6.jpg",
    heading: "Welcome Every Star",
    text: "Our Reception Area — where every journey begins.",
  },
  {
    src: "/images/GALLERY WEB 4.jpg",
    heading: "United",
    text: "Our daily Assembly — fostering community and spirit.",
  },
  {
    src: "/images/GALLERY WEB 3.jpg",
    heading: "Nurturing Growth",
    text: "Celebrating our connection to nature and harvest.",
  },
  {
    src: "/images/GALLERY WEB 2.jpg",
    heading: "Joy in Motion",
    text: "Embracing childhood and the freedom of play.",
  },
  {
    src: "/images/GALLERY WEB 5.jpg",
    heading: "Heart of Our School",
    text: "A cozy gathering space where connections begin.",
  },
  {
    src: "/images/GALLERY WEB 1.jpg",
    heading: "Colorful Visions",
    text: "Celebrating the creativity of our young learners.",
  },
];

const Glance = () => {
  return (
    <>
      {/* ── Image Grid Section ── */}
      <section
        className="relative py-24 px-6 md:px-16 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #020810 0%, #040b1f 50%, #020810 100%)",
        }}
      >
        {/* Ambient glow */}
        <div
          className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)",
          }}
        />

        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <span className="section-badge mb-4 inline-flex">Photo Gallery</span>
            <h2
              className="uppercase tracking-wide"
              style={{
                fontFamily: "Orbitron, sans-serif",
                fontWeight: 800,
                fontSize: "clamp(1.6rem, 4vw, 3rem)",
                color: "#f0f5ff",
              }}
            >
              A Glance at <span className="text-shimmer">Galaxy Star</span>
            </h2>
          </motion.div>

          {/* Image grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((item, i) => (
              <motion.div
                key={i}
                className="group relative rounded-xl overflow-hidden cursor-default"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                viewport={{ once: false, amount: 0.25 }}
                style={{
                  border: "1px solid rgba(255,255,255,0.07)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                }}
              >
                <img
                  src={item.src}
                  alt={item.heading}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  style={{ height: "clamp(200px, 20vw, 280px)" }}
                />

                {/* Hover overlay */}
                <div
                  className="absolute inset-0 flex flex-col justify-end p-5 transition-all duration-300"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(2,8,16,0.92) 0%, rgba(2,8,16,0.4) 50%, transparent 100%)",
                  }}
                >
                  <h3
                    className="font-bold mb-1 transition-transform duration-300 group-hover:translate-y-0 translate-y-1"
                    style={{
                      fontFamily: "Cinzel, serif",
                      fontSize: "clamp(0.9rem, 1.4vw, 1rem)",
                      color: "#f4c842",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {item.heading}
                  </h3>
                  <p
                    className="transition-all duration-300 opacity-80 group-hover:opacity-100"
                    style={{
                      fontFamily: "Nunito, sans-serif",
                      fontSize: "clamp(0.75rem, 1.2vw, 0.85rem)",
                      color: "#94a3b8",
                    }}
                  >
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── YouTube Section ── */}
      <section
        className="relative py-20 px-6 overflow-hidden"
        style={{ background: "rgba(4,11,31,0.9)" }}
      >
        <div className="cosmic-divider mb-14" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center mb-10"
        >
          <span className="section-badge mb-4 inline-flex">School in Action</span>
          <h2
            className="uppercase"
            style={{
              fontFamily: "Orbitron, sans-serif",
              fontWeight: 800,
              fontSize: "clamp(1.3rem, 2.5vw, 2rem)",
              color: "#f0f5ff",
            }}
          >
            Watch Our Story
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div
            className="relative rounded-2xl overflow-hidden aspect-video"
            style={{
              border: "1px solid rgba(244,200,66,0.15)",
              boxShadow:
                "0 0 40px rgba(244,200,66,0.08), 0 16px 48px rgba(0,0,0,0.6)",
            }}
          >
            <iframe
              src="https://www.youtube.com/embed/7Rgi1S6mcug?si=VPhp7ZgeC4DDDEeP"
              title="Galaxy Star Public School"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="w-full h-full absolute inset-0"
            />
          </div>
        </motion.div>

        <div className="cosmic-divider mt-14" />
      </section>
    </>
  );
};

export default Glance;

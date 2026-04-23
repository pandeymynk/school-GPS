  import React, { useState, useRef, useEffect } from "react";
  import { motion } from "framer-motion";
  import { IoIosClose, IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

  // Image categories
  const imageSections = {
    Events: [
      "/images/school1.jpeg",
        "/images/school6.jpeg",
        "/images/school7.jpeg",
      "/images/school10.jpeg",
        "/images/school26.jpeg",
        "/images/school29.jpeg",
          "/images/school31.jpeg",
    ],
    Campus: [
    "/images/school41.jpeg",
    "/images/school40.jpeg",   
    "/images/school3.jpeg",
    "/images/school8.jpeg",
    "/images/school13.jpeg",
    "/images/school14.jpeg",
    "/images/school15.jpeg",
    "/images/school19.jpeg",
      "/images/school20.jpeg",
      "/images/school27.jpeg",
        "/images/school32.jpeg",
        "/images/school38.jpeg",
    ],
    Laboratries: [
    "/images/school4.jpeg",
      "/images/school12.jpeg",
      "/images/school13.jpeg",
        "/images/school18.jpeg",
        "/images/school19.jpeg",
          "/images/school20.jpeg",
          "/images/school21.jpeg",
            "/images/school22.jpeg",
            "/images/school23.jpeg",
              "/images/school28.jpeg",
              "/images/school33.jpeg",
                "/images/school39.jpeg",
    ],
    Sports:[
    "/images/school42.jpeg",
    "/images/school43.jpeg",
    "/images/school45.jpeg",
    "/images/school46.jpeg",
    "/images/school47.jpeg",
    "/images/school48.jpeg",
    "/images/school49.jpeg",
    "/images/school50.jpeg",
    "/images/school51.jpeg",
    "/images/school52.jpeg",
    "/images/school53.jpeg",
    "/images/school54.jpeg",
    "/images/school55.jpeg",
    "/images/school56.jpeg",
    "/images/school57.jpeg",
    "/images/school58.jpeg",
    "/images/school59.jpeg",
    "/images/school60.jpeg",
    "/images/school61.jpeg",
    "/images/school62.jpeg",
    "/images/school63.jpeg",
    "/images/school64.jpeg",
    "/images/school65.jpeg",
    "/images/school66.jpeg",
    "/images/school67.jpeg",
    "/images/school68.jpeg",
    "/images/school69.jpeg",

    ],
    Trips:[
    "/images/school71.jpeg",
    "/images/school72.jpeg",
    "/images/school76.jpeg",
    "/images/school74.jpeg",
    "/images/school76.jpeg",
    "/images/school78.jpeg",
    "/images/school89.jpeg",
    "/images/school90.jpeg",
    "/images/school91.jpeg",
    "/images/school92.jpeg",
    "/images/school93.jpeg",
    "/images/school96.jpeg",
    "/images/school98.jpeg",
    "/images/school100.jpeg",


    ],
    Videos:[
    "/images/school102.mp4",
    "/images/school103.mp4",
    "/images/school104.mp4",
    "/images/school105.mp4",
    "/images/school106.mp4",
    "/images/school107.mp4",
    "/images/school108.mp4",
    "/images/school109.mp4",
    "/images/school110.mp4",
    "/images/school111.mp4",
    "/images/school112.mp4",
    "/images/school113.mp4",
    "/images/school114.mp4",
    ]
  };

  const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const scrollRefs = useRef({}); // Refs for each section
    const [scrollStates, setScrollStates] = useState({});

    // Check if we can scroll left or right for each section
  const checkScroll = () => {
    const newScrollStates = {};
    for (const key in scrollRefs.current) {
      const el = scrollRefs.current[key];
      if (el) {
        newScrollStates[key] = {
          canScrollLeft: el.scrollLeft > 5,
          canScrollRight:
            el.scrollLeft + el.clientWidth < el.scrollWidth - 5,
        };
      }
    }
    setScrollStates(newScrollStates);
  };

  useEffect(() => {
    setTimeout(checkScroll, 100); // wait for DOM to fully render

    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

    const scroll = (key, direction) => {
      const el = scrollRefs.current[key];
      if (el) {
        const scrollAmount = 300;
        el.scrollBy({ left: direction === "right" ? scrollAmount : -scrollAmount, behavior: "smooth" });
        setTimeout(checkScroll, 300); // wait for scroll to finish and then check
      }
    };

    return (
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full min-h-screen px-6 py-12 bg-white"
      >
        {/* Heading */}
        <h1 className="text-6xl mt-[40px] font-bold mb-10 text-[#1e2a50] text-left">
          GALLERY
        </h1>

        {/* Sectioned Scrollable Gallery */}
        {Object.entries(imageSections).map(([sectionTitle, images], index) => (
          <div key={index} className="mb-12">
            {/* Section Header */}
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-3xl font-semibold text-[#1e2a50]">
                {sectionTitle}
              </h2>
            </div>

            {/* Arrows + Scrollable Row */}
            <div className="relative">
              {/* Left Arrow */}
              <button
                className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full hover:bg-[#1e2a50] hover:text-white bg-white shadow-md ${
                  scrollStates[sectionTitle]?.canScrollLeft ? "text-[#1e2a50]" : "text-gray-300 cursor-not-allowed"
                }`}
                onClick={() => scroll(sectionTitle, "left")}
disabled={false}              >
                <IoIosArrowBack size={20} />
              </button>

              {/* Image Row */}
              <div
                ref={(el) => (scrollRefs.current[sectionTitle] = el)}
                className="flex space-x-4 overflow-x-auto scroll-smooth no-scrollbar"
                onScroll={checkScroll}
              >
                {images.map((src, i) => {
            const isVideo = src.endsWith(".mp4");

            return isVideo ? (
              <video
                key={i}
                src={src}
                className="w-64 h-44 md:h-56 object-cover rounded-sm flex-shrink-0 cursor-pointer"
                controls
              />
            ) : (
              <img
                key={i}
                src={src}
                alt={`${sectionTitle} ${i + 1}`}
                className="w-64 h-44 md:h-56 object-cover rounded-sm flex-shrink-0 transition-transform duration-300 hover:scale-105 cursor-pointer"
                onClick={() => setSelectedImage(src)}
              />
            );
          })}
              </div>

              {/* Right Arrow */}
              <button
                className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full hover:bg-[#1e2a50] hover:text-white bg-white shadow-md ${
                  scrollStates[sectionTitle]?.canScrollRight ? "text-[#1e2a50]" : "text-gray-300 cursor-not-allowed"
                }`}
                onClick={() => scroll(sectionTitle, "right")}
disabled={false}              >
                <IoIosArrowForward size={20} />
              </button>
            </div>
          </div>
        ))}

        {/* Modal for Enlarged Image */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="relative rounded-sm shadow-lg px-4 max-w-[90vw] max-h-[70vh] flex items-center justify-center"
            >
              <IoIosClose
                className="absolute top-[-9px] left-1 text-3xl text-black rounded-full bg-white font-[500] cursor-pointer hover:bg-red-600 hover:text-white transition"
                onClick={() => setSelectedImage(null)}
              />
              <img
                src={selectedImage}
                alt="Selected"
                className="max-w-full max-h-[70vh] object-contain rounded-sm"
              />
            </motion.div>
          </div>
        )}
      </motion.div>
    );
  };

  export default Gallery;

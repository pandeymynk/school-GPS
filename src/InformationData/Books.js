import React, { useState } from "react";
import { Link } from "react-router-dom";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import {
  FaSchool,
  FaAppleAlt,
  FaBook,
  FaPalette,
  FaShapes,
  FaFeatherAlt,
  FaCalculator,
  FaGlobe,
  FaAtom,
  FaLaptopCode,
  FaLanguage,
  FaUserGraduate,
  FaBrain,
} from "react-icons/fa";
import { GiNotebook, GiArchiveResearch } from "react-icons/gi";

const booksData = {
  "Pre-Nursery": ["Rhymes", "Picture Book", "Fun with Colors"],
  Nursery: ["English Primer", "Number Book", "Art & Craft", "Rhymes"],
  LKG: ["English", "Math", "EVS", "Drawing"],
  UKG: ["English", "Hindi", "Math", "EVS"],
  "Class 1": ["English Primer", "Mathematics", "EVS", "Drawing"],
  "Class 2": ["English", "Mathematics", "Hindi", "Science"],
  "Class 3": ["English Literature", "Mathematics", "Hindi Grammar", "Science"],
  "Class 4": ["English", "Math", "EVS", "Computer Science"],
  "Class 5": ["English", "Hindi", "Science", "SST", "Computer"],
  "Class 6": [
    "Math",
    "Science",
    "English Lit.",
    "English Lang.",
    "SST",
    "Computer",
  ],
  "Class 7": ["Math", "Science", "SST", "English", "Hindi", "G.K."],
  "Class 8": ["Math", "Science", "SST", "English", "Hindi", "Sanskrit"],
  "Class 9": [
    "English",
    "Hindi",
    "Math",
    "Science (Phy/Chem/Bio)",
    "SST",
    "IT",
  ],
  "Class 10": ["Math", "Science", "SST", "English", "Hindi", "Computer"],
};

const iconMap = {
  "Pre-Nursery": {
    icon: <FaAppleAlt />,
    color: "#ef4444",
    border: "rgba(239,68,68,0.25)",
  },
  Nursery: {
    icon: <FaBook />,
    color: "#8b5cf6",
    border: "rgba(139,92,246,0.25)",
  },
  LKG: {
    icon: <FaPalette />,
    color: "#f4c842",
    border: "rgba(244,200,66,0.25)",
  },
  UKG: { icon: <FaShapes />, color: "#06b6d4", border: "rgba(6,182,212,0.25)" },
  "Class 1": {
    icon: <GiNotebook />,
    color: "#22c55e",
    border: "rgba(34,197,94,0.25)",
  },
  "Class 2": {
    icon: <FaFeatherAlt />,
    color: "#f97316",
    border: "rgba(249,115,22,0.25)",
  },
  "Class 3": {
    icon: <FaCalculator />,
    color: "#3b82f6",
    border: "rgba(59,130,246,0.25)",
  },
  "Class 4": {
    icon: <FaLaptopCode />,
    color: "#a3e635",
    border: "rgba(163,230,53,0.25)",
  },
  "Class 5": {
    icon: <FaGlobe />,
    color: "#6366f1",
    border: "rgba(99,102,241,0.25)",
  },
  "Class 6": {
    icon: <FaAtom />,
    color: "#ec4899",
    border: "rgba(236,72,153,0.25)",
  },
  "Class 7": {
    icon: <FaLanguage />,
    color: "#10b981",
    border: "rgba(16,185,129,0.25)",
  },
  "Class 8": {
    icon: <FaUserGraduate />,
    color: "#f4c842",
    border: "rgba(244,200,66,0.25)",
  },
  "Class 9": {
    icon: <FaBrain />,
    color: "#c084fc",
    border: "rgba(192,132,252,0.25)",
  },
  "Class 10": {
    icon: <GiArchiveResearch />,
    color: "#22c55e",
    border: "rgba(34,197,94,0.25)",
  },
};

const Books = () => {
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggle = (cls) =>
    setOpenDropdown((prev) => (prev === cls ? null : cls));

  return (
    <section className="relative min-h-screen pt-[120px] pb-20 px-6 md:px-16 md:pt-[96px] overflow-hidden">
      <div
        className="absolute top-0 left-0 w-96 h-96 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(244,200,66,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        <Link
          to="/information"
          className="inline-block text-sm font-bold tracking-wide mb-8"
          style={{ fontFamily: "Nunito, sans-serif", color: "#f4c842" }}
        >
          ← Back to Information
        </Link>

        <h1
          className="uppercase mb-4"
          style={{
            fontFamily: "Orbitron, sans-serif",
            fontWeight: 900,
            fontSize: "clamp(1.8rem, 4vw, 3rem)",
            color: "#f0f5ff",
          }}
        >
          School Books
        </h1>
        <div className="cosmic-divider mb-10" />

        <div className="space-y-3">
          {Object.entries(booksData).map(([cls, books], idx) => {
            const meta = iconMap[cls] || {
              icon: <FaSchool />,
              color: "#f4c842",
              border: "rgba(244,200,66,0.2)",
            };
            const isOpen = openDropdown === cls;
            return (
              <div
                key={idx}
                className="glass-card overflow-hidden transition-all duration-300"
                style={{
                  borderColor: isOpen ? meta.border : "rgba(255,255,255,0.06)",
                }}
              >
                <button
                  className="w-full flex items-center justify-between px-5 py-4"
                  onClick={() => toggle(cls)}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-sm"
                      style={{
                        background: `${meta.color}18`,
                        border: `1px solid ${meta.border}`,
                        color: meta.color,
                      }}
                    >
                      {meta.icon}
                    </div>
                    <span
                      className="font-semibold text-left"
                      style={{
                        fontFamily: "Cinzel, serif",
                        color: "#f0f5ff",
                        fontSize: "0.95rem",
                      }}
                    >
                      {cls}
                    </span>
                  </div>
                  <span style={{ color: meta.color }}>
                    {isOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
                  </span>
                </button>

                <div
                  className="overflow-hidden transition-[max-height,opacity] duration-200 ease-out"
                  style={{
                    maxHeight: isOpen ? "200px" : "0",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <ul
                    className="px-5 pb-5 pt-1 space-y-1 ml-12"
                    style={{
                      fontFamily: "Nunito, sans-serif",
                      color: "#8899b8",
                      fontSize: "0.9rem",
                    }}
                  >
                    {books.map((book, bi) => (
                      <li key={bi} className="flex items-center gap-2">
                        <span style={{ color: meta.color, fontSize: "0.5rem" }}>
                          ●
                        </span>
                        {book}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Books;

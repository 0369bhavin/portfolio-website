import React from "react";
import { motion } from "framer-motion";

function Skillssection() {

  // Responsive orbit configuration
  const orbits = [
    {
      id: 1,
      radius: {
        base: 70,
        sm: 100,
        lg: 120,
      },
      duration: 10,
      icons: [
        { name: "JavaScript", img: "/skills/js.png" },
        { name: "HTML", img: "/skills/html.png" },
      ],
    },
    {
      id: 2,
      radius: {
        base: 110,
        sm: 160,
        lg: 200,
      },
      duration: 18,
      icons: [
        { name: "React", img: "/skills/react.png" },
        { name: "CSS", img: "/skills/css.png" },
        { name: "Tailwind", img: "/skills/tailwind.png" },
      ],
    },
    {
      id: 3,
      radius: {
        base: 150,
        sm: 220,
        lg: 280,
      },
      duration: 26,
      icons: [
        { name: "Photoshop", img: "/skills/photoshop.png" },
        { name: "Figma", img: "/skills/figma.png" },
      ],
    },
  ];

  // Helper to detect screen width
  const getRadius = (radius) => {
    if (window.innerWidth < 640) return radius.base;
    if (window.innerWidth < 1024) return radius.sm;
    return radius.lg;
  };

  return (
    <section
      id="skills"
      className="min-h-screen flex flex-col items-center justify-center bg-black overflow-hidden px-4"
    >
      {/* Title */}
      <h1 className="mb-10 md:mb-16 text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent mt-20">
        MY SKILLS
      </h1>

      {/* Solar System Container */}
      <div className="relative w-[280px] h-[280px] sm:w-[450px] sm:h-[450px] lg:w-[700px] lg:h-[700px] flex items-center justify-center">

        {/* Center Planet */}
        <div className="relative z-20 w-16 h-16 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full bg-gradient-to-tr from-orange-400 to-pink-500 shadow-[0_0_60px_rgba(249,115,22,0.7)] flex items-center justify-center text-white font-bold text-sm sm:text-base">
          ME
        </div>

        {/* Orbits */}
        {orbits.map((orbit) => {
          const radius = getRadius(orbit.radius);

          return (
            <motion.div
              key={orbit.id}
              className="absolute rounded-full border border-dashed border-white/90"
              style={{
                width: radius * 2,
                height: radius * 2,
              }}
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: orbit.duration,
                ease: "linear",
              }}
            >
              {/* Icons */}
              {orbit.icons.map((icon, index) => {
                const angle =
                  (index / orbit.icons.length) * 2 * Math.PI;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                return (
                  <motion.div
                    key={icon.name}
                    className="absolute w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12 bg-white rounded-lg flex items-center justify-center shadow-lg hover:shadow-[0_0_20px_rgba(255,255,255,0.7)] transition"
                    style={{
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      transform: "translate(-50%, -50%)",
                    }}
                    animate={{ rotate: -360 }}
                    transition={{
                      repeat: Infinity,
                      duration: orbit.duration,
                      ease: "linear",
                    }}
                    title={icon.name}
                  >
                    <img
                      src={icon.img}
                      alt={icon.name}
                      className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 object-contain"
                    />
                  </motion.div>
                );
              })}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export default Skillssection;

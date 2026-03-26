"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Home, Search, Bell, User, Settings } from "lucide-react";

const icons = [
  { id: 1, icon: <Home size={28} />, label: "Home" },
  { id: 2, icon: <Search size={28} />, label: "Search" },
  { id: 3, icon: <Bell size={28} />, label: "Alerts" },
  { id: 4, icon: <User size={28} />, label: "Profile" },
  { id: 5, icon: <Settings size={28} />, label: "Settings" },
];

export default function TiltedDock() {
  const [hovered, setHovered] = useState(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMouse({ x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
      className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50"
    >
      <motion.div
        className="flex gap-10 px-12 py-6 rounded-3xl backdrop-blur-2xl bg-white/90 border border-gray-200 shadow-[0_20px_40px_rgba(0,0,0,0.08)]"
        style={{
          transformStyle: "preserve-3d",
        }}
        animate={{
          rotateX: 18, 
          rotateY: mouse.x * 10, 
        }}
        transition={{ type: "spring", stiffness: 80, damping: 20 }}
      >
        {icons.map((item) => (
          <motion.div
            key={item.id}
            className="relative flex flex-col items-center justify-center cursor-pointer"
            onHoverStart={() => setHovered(item.id)}
            onHoverEnd={() => setHovered(null)}
            animate={{
              scale: hovered === item.id ? 1.15 : 1,
              z: hovered === item.id ? 120 : hovered ? -20 : 0, 
              opacity: hovered && hovered !== item.id ? 0.5 : 1,
            }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Icon */}
            <motion.div
              animate={{
                rotateX: hovered === item.id ? -10 : 0,
                rotateY: hovered === item.id ? 10 : 0,
              }}
              transition={{ type: "spring", stiffness: 150, damping: 15 }}
              className="text-black"
            >
              {item.icon}
            </motion.div>

            {/* Label */}
            <motion.span
              className="absolute -bottom-8 text-xs font-bold text-black"
              animate={{ opacity: hovered === item.id ? 1 : 0, y: hovered === item.id ? 0 : 5 }}
              transition={{ duration: 0.3 }}
            >
              {item.label}
            </motion.span>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "../../lib/utils";

export const ProductHighlightCard = React.forwardRef(
  ({ className, categoryIcon, category, title, description, imageSrc, imageAlt, ...props }, ref) => {
    
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = ({ clientX, clientY, currentTarget }) => {
      const { left, top } = currentTarget.getBoundingClientRect();
      mouseX.set(clientX - left);
      mouseY.set(clientY - top);
    };

    const rotateX = useTransform(mouseY, [0, 400], [10, -10]);
    const rotateY = useTransform(mouseX, [0, 350], [-10, 10]);
    
    const springConfig = { stiffness: 300, damping: 20 };
    const springRotateX = useSpring(rotateX, springConfig);
    const springRotateY = useSpring(rotateY, springConfig);
    
    const glowX = useTransform(mouseX, [0, 350], [0, 100]);
    const glowY = useTransform(mouseY, [0, 400], [0, 100]);
    const glowOpacity = useTransform(mouseX, [0, 350], [0, 0.4]);

    return (
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          mouseX.set(0);
          mouseY.set(0);
        }}
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          transformStyle: "preserve-3d",
          width: "320px",
          height: "380px"
        }}
        className={cn(
          "relative h-[380px] w-[320px] shrink-0 rounded-[32px] bg-card shadow-[0_15px_30px_rgba(0,0,0,0.06)] transition-shadow duration-500 hover:shadow-[0_30px_60px_rgba(255,106,0,0.1)] cursor-pointer group border border-black/5",
          className
        )}
        {...props}
      >
        <div style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }} className="absolute inset-2 rounded-xl border border-black/5 bg-[#ffffff] overflow-hidden shadow-inner">
          
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

          <motion.div
            className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover:duration-0"
            style={{
              opacity: glowOpacity,
              background: `radial-gradient(150px at ${glowX}% ${glowY}%, rgba(255,106,0,0.15), transparent 40%)`,
            }}
          />

          <div className="relative z-10 flex h-full flex-col p-12">
            <div className="flex items-center space-x-3 text-primary font-['Inter']">
              {categoryIcon}
              <span className="text-sm font-bold tracking-widest uppercase">{category}</span>
            </div>
            
            <div className="text-card-foreground mt-6 font-['Inter'] z-10 pointer-events-none">
              <h2 className="text-3xl font-bold tracking-tight leading-tight w-[90%]">{title}</h2>
            </div>
          </div>
          
          <motion.img
            src={imageSrc}
            alt={imageAlt}
            style={{ transform: "translateZ(80px)", width: "190px", height: "190px", objectFit: "contain" }}
            whileHover={{ scale: 1.1, y: -10, x: 2, rotate: -5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="absolute right-4 bottom-6 drop-shadow-[0_15px_30px_rgba(0,0,0,0.15)] z-0 pointer-events-none"
          />
        </div>
      </motion.div>
    );
  }
);

ProductHighlightCard.displayName = "ProductHighlightCard";

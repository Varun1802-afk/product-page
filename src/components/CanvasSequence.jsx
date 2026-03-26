import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import OverlayTexts from './OverlayTexts';
import FinalSection from './FinalSection';

const CanvasSequence = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const frameCount = 242;

  const frameObj = useRef({ frame: 1 });
  const images = useRef([]);
  const canvasReady = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    let loadedCount = 0;
    for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        const frameStr = i.toString().padStart(3, '0');
        img.src = `/frames/ezgif-frame-${frameStr}.jpg`;
        images.current.push(img);
        
        img.onload = () => {
            loadedCount++;
            if (loadedCount === 1) {
                canvas.width = img.width * dpr;
                canvas.height = img.height * dpr;
                canvas.style.aspectRatio = `${img.width} / ${img.height}`;
                ctx.scale(dpr, dpr);
                canvasReady.current = true;
                renderFrame(1);
            }
        };
    }

    function renderFrame(index) {
        if (!canvasReady.current) return;
        const img = images.current[index - 1];
        if (img && img.complete && img.naturalHeight !== 0) {
            ctx.clearRect(0, 0, img.width, img.height);
            ctx.drawImage(img, 0, 0, img.width, img.height);
        }
    }

    let requestId;
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=10000",
        scrub: true, // smoother than 0 for premium feel
        pin: true,
        onUpdate: () => {
            requestId = requestAnimationFrame(() => renderFrame(Math.round(frameObj.current.frame)));
        }
      }
    });

    tl.to(frameObj.current, {
      frame: frameCount,
      snap: "frame",
      ease: "none",
      duration: frameCount
    }, 0);

    const handleResize = () => {
      // Re-trigger scale if DPR changes or just render frame
      renderFrame(Math.round(frameObj.current.frame));
    };
    window.addEventListener('resize', handleResize);

    return () => {
        ScrollTrigger.getAll().forEach(t => t.kill());
        window.removeEventListener('resize', handleResize);
        if (requestId) cancelAnimationFrame(requestId);
    };
  }, []);

  return (
    <div ref={containerRef} style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', backgroundColor: '#ffffff' }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        style={{ width: '100%', height: '100%' }}
      >
        {/* Centered clean frame container with generous margins */}
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 10vw' }}>
            <canvas ref={canvasRef} style={{ maxWidth: '100%', maxHeight: '75vh', objectFit: 'contain', display: 'block', borderRadius: '32px', boxShadow: '0 30px 60px rgba(0,0,0,0.08), 0 0 40px rgba(255, 106, 0, 0.05)' }} />
        </div>
        <OverlayTexts containerRef={containerRef} />
        <FinalSection containerRef={containerRef} />
      </motion.div>
    </div>
  );
};

export default CanvasSequence;

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

// Texts structured to float around cleanly without overlapping the center 60%
const texts = [
  { id: 1, text: "Sound, redefined.", sub: "Next generation audio architecture.", startFrame: 10, endFrame: 35, x: "8%", y: "30%" },
  { id: 2, text: "Precision engineered.", sub: "Every detail matters.", startFrame: 40, endFrame: 55, x: "70%", y: "20%" },
  { id: 3, text: "Immersive audio experience.", sub: "Active noise cancellation.", startFrame: 60, endFrame: 80, x: "10%", y: "70%" },
  { id: 4, text: "Bold colors. Pure identity.", sub: "Designed to stand out.", startFrame: 85, endFrame: 110, x: "65%", y: "65%" },
  { id: 5, text: "Designed for comfort.", sub: "Premium materials.", startFrame: 115, endFrame: 135, x: "15%", y: "20%" },
  { id: 6, text: "Seamless connectivity.", sub: "Bluetooth 5.3", startFrame: 140, endFrame: 160, x: "65%", y: "80%" },
  { id: 7, text: "Power that lasts all day.", sub: "Up to 40 hours of playback.", startFrame: 170, endFrame: 195, x: "8%", y: "55%" },
  { id: 8, text: "CMF Headphones", sub: "Available now.", startFrame: 215, endFrame: 242, x: "50%", y: "40%", center: true }
];

const OverlayTexts = ({ containerRef }) => {
  const textRefs = useRef([]);

  useEffect(() => {
    const totalScroll = 10000;
    const frameCount = 242;
    const pxPerFrame = totalScroll / frameCount;

    const ctx = gsap.context(() => {
        texts.forEach((item, index) => {
            const el = textRefs.current[index];
            if (!el) return;
            
            const startPx = item.startFrame * pxPerFrame;
            const endPx = item.endFrame * pxPerFrame;
            
            gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: `top+=${startPx} top`,
                    end: `top+=${endPx} top`,
                    scrub: true,
                }
            })
            // entry
            .fromTo(el, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" })
            // stay
            .to(el, { opacity: 1, y: 0, duration: 0.5 })
            // exit
            .to(el, { opacity: 0, y: -30, duration: 0.25, ease: "power2.in" });
        });
    }, containerRef);

    return () => ctx.revert();
  }, [containerRef]);

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        {texts.map((item, i) => (
            <div
                key={item.id}
                ref={el => textRefs.current[i] = el}
                style={{
                    position: 'absolute',
                    left: item.center ? '50%' : item.x,
                    top: item.y,
                    transform: item.center ? 'translate(-50%, -50%)' : 'none',
                    opacity: 0, /* controlled by GSAP */
                    color: '#0a0a0a',
                    fontFamily: '"Inter", sans-serif',
                    whiteSpace: 'nowrap',
                    willChange: 'transform, opacity',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                    textAlign: item.center ? 'center' : (parseInt(item.x) < 50 ? 'left' : 'right'),
                    alignItems: item.center ? 'center' : (parseInt(item.x) < 50 ? 'flex-start' : 'flex-end')
                }}
            >
               {/* Workaround for strict alignment: */}
               <div style={{ textAlign: item.center ? 'center' : (parseInt(item.x) > 50 ? 'right' : 'left') }}>
                 <div style={{
                     fontSize: item.center ? '4rem' : '2.5rem',
                     fontWeight: '700',
                 }}>
                     {item.text}
                 </div>
                 {item.sub && (
                     <div style={{
                         fontSize: item.center ? '1.5rem' : '1.2rem',
                         fontWeight: '500',
                         color: item.center ? '#ff6a00' : '#555555',
                     }}>
                         {item.sub}
                     </div>
                 )}
               </div>
            </div>
        ))}
    </div>
  );
};

export default OverlayTexts;

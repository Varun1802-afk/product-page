import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const FinalSection = ({ containerRef }) => {
  const btnRef = useRef(null);

  useEffect(() => {
    const totalScroll = 10000;
    const pxPerFrame = totalScroll / 242;
    const startPx = (242 - 15) * pxPerFrame;
    const endPx = 242 * pxPerFrame;

    const ctx = gsap.context(() => {
        gsap.fromTo(btnRef.current,
            { opacity: 0, y: 20 },
            {
                opacity: 1,
                y: 0,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: `top+=${startPx} top`,
                    end: `top+=${endPx} top`,
                    scrub: true
                }
            }
        );
    }, containerRef);

    return () => ctx.revert();
  }, [containerRef]);

  return (
    <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-end',
        paddingBottom: '25vh'
    }}>
        <button
            ref={btnRef}
            style={{
                pointerEvents: 'auto',
                background: 'transparent',
                color: '#0a0a0a',
                border: '1px solid #0a0a0a',
                padding: '1rem 3.5rem',
                borderRadius: '40px',
                fontSize: '1rem',
                fontWeight: '700',
                cursor: 'pointer',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                fontFamily: '"Inter", sans-serif'
            }}
            onMouseOver={e => {
                e.currentTarget.style.backgroundColor = '#0a0a0a';
                e.currentTarget.style.color = '#ffffff';
            }}
            onMouseOut={e => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#0a0a0a';
            }}
        >
            Buy Now
        </button>
    </div>
  );
};

export default FinalSection;

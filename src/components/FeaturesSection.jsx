import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProductHighlightCard } from './ui/product-card';
import { Headphones, Activity, BatteryCharging } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const featureData = [
  {
    id: 1,
    title: "Hi-Res Audio",
    category: "Acoustics",
    desc: "Experience every frequency with extreme precision and depth.",
    img: "/cards/2.png",
    icon: <Headphones className="h-4 w-4" />
  },
  {
    id: 2,
    title: "Active Noise Control",
    category: "Technology",
    desc: "Shut out the world. Focus entirely on your pure music.",
    img: "/cards/1.png",
    icon: <Activity className="h-4 w-4" />
  },
  {
    id: 3,
    title: "All-Day Comfort",
    category: "Design",
    desc: "Ergonomic modular design crafted for infinite listening.",
    img: "/cards/2.png",
    icon: <BatteryCharging className="h-4 w-4" />
  }
];

const FeaturesSection = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardsRef.current, 
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#ffffff] py-40 px-8 text-[#0a0a0a] font-['Inter'] flex flex-col items-center overflow-hidden">
      <div className="max-w-[1250px] w-full mx-auto mt-10">
        <h2 className="text-4xl md:text-6xl font-bold text-center tracking-tight" style={{ marginBottom: '8rem' }}>Elevate your listening.</h2>
        <div className="flex flex-wrap items-center justify-center gap-12 perspective-[1000px]">
          {featureData.map((item, index) => (
            <div key={item.id} ref={el => cardsRef.current[index] = el}>
              <ProductHighlightCard
                category={item.category}
                categoryIcon={item.icon}
                title={item.title}
                description={item.desc}
                imageSrc={item.img}
                imageAlt={item.title}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

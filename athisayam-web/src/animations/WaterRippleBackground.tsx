import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface WaterRippleBackgroundProps {
  className?: string;
  colors?: string[];
}

const WaterRippleBackground: React.FC<WaterRippleBackgroundProps> = ({
  className = "",
  colors = ["#0077be", "#00a8cc", "#7fffd4"]
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const paths = containerRef.current.querySelectorAll('path');

    paths.forEach((path, i) => {
      gsap.to(path, {
        attr: { d: i % 2 === 0
          ? "M0 20 Q 25 10 50 20 T 100 20 V 100 H 0 Z"
          : "M0 20 Q 25 30 50 20 T 100 20 V 100 H 0 Z"
        },
        duration: 3 + i,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.5
      });
    });
  }, []);

  return (
    <div ref={containerRef} className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute bottom-0 w-full h-[40%] opacity-30"
      >
        <path
          d="M0 20 Q 25 25 50 20 T 100 20 V 100 H 0 Z"
          fill={colors[0]}
        />
      </svg>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute bottom-0 w-full h-[35%] opacity-40"
      >
        <path
          d="M0 20 Q 25 15 50 20 T 100 20 V 100 H 0 Z"
          fill={colors[1]}
        />
      </svg>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute bottom-0 w-full h-[30%] opacity-50"
      >
        <path
          d="M0 20 Q 25 30 50 20 T 100 20 V 100 H 0 Z"
          fill={colors[2]}
        />
      </svg>
      {/* Shimmer/Noise Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/20 to-transparent pointer-events-none"></div>
    </div>
  );
};

export default WaterRippleBackground;

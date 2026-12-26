"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";

export default function AnimatedAvatar() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { margin: "100px" });
  const [isHovered, setIsHovered] = useState(false);
  const [isAutoWaving, setIsAutoWaving] = useState(false);
  const waveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isWaving = isHovered || isAutoWaving;

  // Greet visitors with one welcoming wave right after mount
  useEffect(() => {
    const startTimer = setTimeout(() => {
      setIsAutoWaving(true);
      waveTimerRef.current = setTimeout(() => setIsAutoWaving(false), 1300);
    }, 350);

    return () => {
      clearTimeout(startTimer);
      if (waveTimerRef.current) clearTimeout(waveTimerRef.current);
    };
  }, []);

  const handleClick = () => {
    setIsAutoWaving(true);
    if (waveTimerRef.current) clearTimeout(waveTimerRef.current);
    waveTimerRef.current = setTimeout(() => setIsAutoWaving(false), 1250);
  };

  return (
    <div
      ref={containerRef}
      className="relative aspect-square w-full max-w-[360px] sm:max-w-[400px] mx-auto overflow-hidden rounded-xl cursor-pointer select-none"
      aria-label="Interactive animated avatar"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      {/* RootRig: bottom-center breathing & bounce */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ transformOrigin: "50% 100%" }}
        animate={
          !isInView
            ? { y: 0, scaleX: 1, scaleY: 1 }
            : isWaving
              ? { y: [0, -5, -3, 0], scaleX: [1, 0.992, 0.996, 1], scaleY: [1, 1.02, 1.01, 1] }
              : { y: [0, -3, 0], scaleX: [1, 0.994, 1], scaleY: [1, 1.016, 1] }
        }
        transition={{
          duration: isWaving ? 1.15 : 3.2,
          repeat: isInView ? Infinity : 0,
          ease: "easeInOut",
        }}
      >
        {/* Back-most: Hoodie torso */}
        <img
          src="/images/avatar-layers/body_hoodie.png"
          alt=""
          draggable={false}
          className="pointer-events-none absolute"
          style={{ left: "2.25%", top: "47.50%", width: "94.00%", height: "59.00%" }}
        />

        {/* HeadPivot: neck pivot (190, 232) in 400x400 */}
        <motion.div
          className="pointer-events-none absolute inset-0 will-change-transform"
          style={{ transformOrigin: "47.5% 58%" }}
          animate={
            !isInView
              ? { rotate: 0, y: 0 }
              : isWaving
                ? { rotate: [0, 4.8, 2.5, 0], y: [0, -1, 0] }
                : { rotate: [0, 3, -2.5, 0], y: [0, -1.5, 0] }
          }
          transition={{
            duration: isWaving ? 1.15 : 3.2,
            repeat: isInView ? Infinity : 0,
            ease: "easeInOut",
          }}
        >
          <img
            src="/images/avatar-layers/head.png"
            alt="Avatar"
            draggable={false}
            className="absolute"
            style={{ left: "28.00%", top: "16.00%", width: "31.75%", height: "55.25%" }}
          />
          {/* Independent 3.6s natural blink */}
          <motion.img
            src="/images/avatar-layers/blink_eyes.png"
            alt=""
            draggable={false}
            className="absolute will-change-[opacity]"
            style={{ left: "37.00%", top: "31.00%", width: "20.75%", height: "8.25%" }}
            animate={isInView ? { opacity: [0, 0, 1, 1, 0, 0] } : { opacity: 0 }}
            transition={{
              duration: 3.6,
              times: [0, 0.78, 0.805, 0.825, 0.85, 1],
              repeat: isInView ? Infinity : 0,
              ease: "linear",
            }}
          />
        </motion.div>

        {/* Front hoodie V-collar masking neck base */}
        <img
          src="/images/avatar-layers/collar_front.png"
          alt=""
          draggable={false}
          className="pointer-events-none absolute"
          style={{ left: "25.50%", top: "50.50%", width: "40.25%", height: "25.75%" }}
        />

        {/* HandPivot: wrist pivot (337, 280) in 400x400 */}
        <motion.div
          className="pointer-events-none absolute inset-0 will-change-transform"
          style={{ transformOrigin: "84.25% 70%" }}
          animate={
            !isInView
              ? { rotate: 0 }
              : isWaving
                ? { rotate: [0, 15, -12, 14, -10, 5, 0] }
                : { rotate: [0, 6, -4, 0] }
          }
          transition={{
            duration: isWaving ? 1.15 : 3.0,
            repeat: isInView ? Infinity : 0,
            ease: "easeInOut",
          }}
        >
          <img
            src="/images/avatar-layers/hand_wave.png"
            alt=""
            draggable={false}
            className="absolute"
            style={{ left: "68.75%", top: "41.00%", width: "22.75%", height: "36.25%" }}
          />
        </motion.div>

        {/* Front sleeve cuff rim masking wrist joint */}
        <img
          src="/images/avatar-layers/cuff_front.png"
          alt=""
          draggable={false}
          className="pointer-events-none absolute"
          style={{ left: "75.50%", top: "66.75%", width: "18.00%", height: "11.50%" }}
        />

        {/* Golden wave motion arcs (visible during Wave) */}
        <motion.img
          src="/images/avatar-layers/wave_arcs.svg"
          alt=""
          draggable={false}
          className="pointer-events-none absolute will-change-[opacity,transform]"
          style={{ left: "64.25%", top: "37%", width: "32.5%", height: "18%" }}
          animate={
            isWaving && isInView
              ? { opacity: [0, 1, 0.65, 1, 0.75, 0], y: [0, -3, 0] }
              : { opacity: 0, y: 0 }
          }
          transition={
            isWaving && isInView
              ? { duration: 1.15, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.2 }
          }
        />
      </motion.div>
    </div>
  );
}

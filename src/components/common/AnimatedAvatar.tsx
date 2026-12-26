"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";

export default function AnimatedAvatar() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { margin: "100px" });
  const [isHovered, setIsHovered] = useState(false);
  const [isClickWaving, setIsClickWaving] = useState(false);
  const clickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isWaving = isHovered || isClickWaving;

  useEffect(() => {
    return () => {
      if (clickTimerRef.current) clearTimeout(clickTimerRef.current);
    };
  }, []);

  const handleClick = () => {
    setIsClickWaving(true);
    if (clickTimerRef.current) clearTimeout(clickTimerRef.current);
    clickTimerRef.current = setTimeout(() => setIsClickWaving(false), 1200);
  };

  return (
    <div
      ref={containerRef}
      className="relative aspect-square w-full max-w-[360px] sm:max-w-[400px] mx-auto overflow-hidden rounded-full cursor-pointer select-none"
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
              ? { y: [0, -6, -4, 0], scaleX: [1, 0.99, 0.995, 1], scaleY: [1, 1.022, 1.012, 1] }
              : { y: [0, -3, 0], scaleX: [1, 0.993, 1], scaleY: [1, 1.018, 1] }
        }
        transition={{
          duration: isWaving ? 1.2 : 4,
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
          style={{ left: "2.25%", top: "47.5%", width: "94%", height: "59%" }}
        />

        {/* HeadPivot: neck pivot (190, 232) in 400x400 */}
        <motion.div
          className="pointer-events-none absolute inset-0 will-change-transform"
          style={{ transformOrigin: "47.5% 58%" }}
          animate={
            !isInView
              ? { rotate: 0, y: 0 }
              : isWaving
                ? { rotate: [0, 5.5, 3.5, 0], y: [0, -1, 0] }
                : { rotate: [0, 2.2, -2, 0], y: [0, -1.5, 0] }
          }
          transition={{
            duration: isWaving ? 1.2 : 4,
            repeat: isInView ? Infinity : 0,
            ease: "easeInOut",
          }}
        >
          <img
            src="/images/avatar-layers/head.png"
            alt="Avatar"
            draggable={false}
            className="absolute"
            style={{ left: "28%", top: "16%", width: "31.75%", height: "53.75%" }}
          />
          {/* Independent 4.5s natural blink */}
          <motion.img
            src="/images/avatar-layers/blink_eyes.png"
            alt=""
            draggable={false}
            className="absolute"
            style={{ left: "37%", top: "31%", width: "20.75%", height: "8.25%" }}
            animate={{ opacity: [0, 0, 1, 1, 0, 0] }}
            transition={{
              duration: 4.5,
              times: [0, 0.77, 0.79, 0.805, 0.825, 1],
              repeat: Infinity,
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
          style={{ left: "25.5%", top: "50.5%", width: "40.25%", height: "25.75%" }}
        />

        {/* HandPivot: wrist pivot (337, 280) in 400x400 */}
        <motion.div
          className="pointer-events-none absolute inset-0 will-change-transform"
          style={{ transformOrigin: "84.25% 70%" }}
          animate={
            !isInView
              ? { rotate: 0 }
              : isWaving
                ? { rotate: [0, 17, -13, 16, -11, 6, 0] }
                : { rotate: [0, 3.5, -2.5, 0] }
          }
          transition={{
            duration: isWaving ? 1.2 : 4,
            repeat: isInView ? Infinity : 0,
            ease: "easeInOut",
          }}
        >
          <img
            src="/images/avatar-layers/hand_wave.png"
            alt=""
            draggable={false}
            className="absolute"
            style={{ left: "68.75%", top: "41%", width: "22.75%", height: "35.75%" }}
          />
        </motion.div>

        {/* Front sleeve cuff rim masking wrist joint */}
        <img
          src="/images/avatar-layers/cuff_front.png"
          alt=""
          draggable={false}
          className="pointer-events-none absolute"
          style={{ left: "75.5%", top: "66.75%", width: "18%", height: "11.25%" }}
        />

        {/* Golden wave motion arcs (visible during Wave) */}
        <motion.img
          src="/images/avatar-layers/wave_arcs.svg"
          alt=""
          draggable={false}
          className="pointer-events-none absolute"
          style={{ left: "64.25%", top: "37%", width: "32.5%", height: "18%" }}
          animate={
            isWaving
              ? { opacity: [0, 1, 0.65, 1, 0.75, 0], y: [0, -3, 0] }
              : { opacity: 0, y: 0 }
          }
          transition={
            isWaving
              ? { duration: 1.2, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.2 }
          }
        />
      </motion.div>
    </div>
  );
}

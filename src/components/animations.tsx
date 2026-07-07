"use client";

import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

export function FadeIn({ children, delay = 0, duration = 0.6 }: { children: React.ReactNode; delay?: number; duration?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration, delay }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerChildren({ children, delay = 0.1 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={
        {
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: delay,
            },
          },
        }
      }
    >
      {children}
    </motion.div>
  );
}

export function ChildFadeIn({ children }: { children: React.ReactNode }) {
  return (
    <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
      {children}
    </motion.div>
  );
}

export function HoverScale({ children, scale = 1.02 }: { children: React.ReactNode; scale?: number }) {
  return (
    <motion.div whileHover={{ scale }} transition={{ type: "spring", damping: 15, stiffness: 200 }}> 
      {children}
    </motion.div>
  );
}

export function SmoothReveal({ children }: { children: React.ReactNode }) {
  const controls = useAnimation();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref as React.RefObject<Element>, { once: true, margin: "-100px" });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [inView, controls]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={
        {
          hidden: { opacity: 0, y: 50 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
        }
      }
    >
      {children}
    </motion.div>
  );
}
"use client";
import { motion } from "framer-motion";

const blobs = [
  {
    light: "bg-purple-400",
    dark: "dark:bg-purple-700",
    size: "w-72 h-72",
    x: -200,
    y: -100,
    delay: 0,
  },
  {
    light: "bg-pink-400",
    dark: "dark:bg-pink-700",
    size: "w-96 h-96",
    x: 150,
    y: -150,
    delay: 0.2,
  },
  {
    light: "bg-blue-400",
    dark: "dark:bg-blue-700",
    size: "w-80 h-80",
    x: 0,
    y: 200,
    delay: 0.4,
  },
];

export default function BackgroundBlobs() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden transition-colors duration-700">
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className={`${b.light} ${b.dark} ${b.size} blob rounded-full mix-blend-multiply filter blur-3xl`}
          initial={{ x: b.x, y: b.y, opacity: 0.6 }}
          animate={{
            x: [b.x, b.x + 30, b.x - 30, b.x],
            y: [b.y, b.y - 20, b.y + 20, b.y],
            opacity: [0.6, 0.8, 0.6],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: b.delay,
          }}
        />
      ))}
    </div>
  );
}

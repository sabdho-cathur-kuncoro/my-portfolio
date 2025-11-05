import React from "react";
import { motion } from "framer-motion";
import BackgroundBlobs from "./Backgroundblobls";
import { Button } from "./ui/button";

function Hero() {
  return (
    <section
      id="home"
      className="flex flex-col items-center justify-center h-screen text-center px-6"
    >
      <BackgroundBlobs />
      {/* Greeting / Name */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl font-bold mb-4"
      >
        Hi, I’m <span className="text-indigo-500">Your Name</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-lg md:text-xl mb-6"
      >
        Frontend Developer | React Native · Flutter · React.js · Next.js
      </motion.p>

      {/* CTA Button */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5, type: "spring" }}
      >
        <Button asChild>
          <a href="#projects">View My Work</a>
        </Button>
      </motion.div>
    </section>
  );
}

export default Hero;

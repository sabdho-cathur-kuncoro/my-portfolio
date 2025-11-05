import React from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "@/utils/motion";

function About() {
  return (
    <section id="about" className="max-w-4xl mx-auto py-20 px-6 text-center">
      <motion.h2
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold mb-6"
      >
        About Me
      </motion.h2>

      <motion.p
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-lg leading-relaxed"
      >
        I’m a frontend developer who loves building cross-platform apps with
        modern frameworks. Skilled in creating responsive UIs, smooth
        animations, and scalable solutions for both mobile and web.
      </motion.p>
    </section>
  );
}

export default About;

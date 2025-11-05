import React from "react";
import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/utils/motion";

function Skills() {
  return (
    <section id="skills" className="bg-gray-100 dark:bg-gray-800 py-20 px-6">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-5xl mx-auto text-center"
      >
        <motion.h2 variants={fadeInUp} className="text-3xl font-bold mb-10">
          Tech Stack
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {["React Native", "Flutter", "React.js", "Next.js"].map(
            (skill, i) => (
              <motion.div
                key={skill}
                variants={fadeInUp}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-white dark:bg-gray-900 rounded-xl shadow-md"
              >
                {skill}
              </motion.div>
            )
          )}
        </div>
      </motion.div>
    </section>
  );
}

export default Skills;

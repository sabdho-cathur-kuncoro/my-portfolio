import React from "react";
import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/utils/motion";
import Image from "next/image";

function Projects() {
  return (
    <section id="projects" className="max-w-5xl mx-auto py-20 px-6">
      <motion.h2
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold mb-10 text-center"
      >
        Projects
      </motion.h2>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-8"
      >
        {[1, 2, 3].map((proj) => (
          <motion.div
            key={proj}
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
            className="p-6 bg-white dark:bg-gray-900 rounded-xl shadow-md"
          >
            <Image
              src="/project-placeholder.png"
              alt="Project Screenshot"
              className="rounded-lg mb-4"
              width={300}
              height={300}
            />
            <h3 className="text-xl font-bold mb-2">Project Title {proj}</h3>
            <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">
              Short description of the project. Tech stack used: React, API,
              etc.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-indigo-500 hover:underline">
                Live Demo
              </a>
              <a href="#" className="text-indigo-500 hover:underline">
                GitHub
              </a>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default Projects;

import React from "react";
import { motion } from "framer-motion";
import { fadeInUp, scaleIn } from "@/utils/motion";

function Contact() {
  return (
    <section id="contact" className="bg-gray-100 dark:bg-gray-800 py-20 px-6">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 className="text-3xl font-bold mb-6">Let’s Work Together</h2>
        <p className="mb-6">
          Feel free to reach out for collaborations or just a friendly chat.
        </p>
        <motion.div
          className="flex justify-center gap-6"
          variants={scaleIn}
          transition={{ duration: 0.5 }}
        >
          <a
            href="mailto:your@email.com"
            className="px-4 py-2 rounded bg-indigo-500 text-white"
          >
            Email Me
          </a>
          <a
            href="https://linkedin.com/in/yourlinkedin"
            target="_blank"
            className="px-4 py-2 rounded bg-blue-600 text-white"
          >
            LinkedIn
          </a>
          <a
            href="https://wa.me/628xxxx"
            target="_blank"
            className="px-4 py-2 rounded bg-green-500 text-white"
          >
            WhatsApp
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Contact;

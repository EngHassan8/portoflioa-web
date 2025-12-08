import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="pt-28 pb-20 container mx-auto px-6">

      {/* Title */}
      <motion.h2
        className="text-4xl font-bold text-center text-gray-900 dark:text-white"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        About Me / Ixtiraam
      </motion.h2>

      <motion.p
        className="mt-4 max-w-3xl mx-auto text-center text-gray-700 dark:text-gray-300"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        Waxaan ahay Full-Stack Developer leh waayo aragnimo dhanka React, Node.js,
        MongoDB, Tailwind CSS iyo design-ka casriga ah. Waxaan dhisay school
        systems, hotel websites, election management systems, portfolio websites,
        iyo UI/UX designs badan.
      </motion.p>

      {/* 3 Cards Section */}
      <div className="mt-12 grid md:grid-cols-3 gap-6">
        {[
          { title: "Experience", value: "5+ Years" },
          { title: "Education", value: "B.Sc. Computer Science (placeholder)" },
          { title: "Skills", value: "React, Node, Tailwind, MongoDB, Photoshop" }
        ].map((item, index) => (
          <motion.div
            key={index}
            className="p-6 border rounded-lg bg-white dark:bg-gray-800 dark:border-gray-700 shadow-sm"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
              {item.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
              {item.value}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Skills Section */}
      <h3 className="text-2xl font-bold mt-16 text-gray-900 dark:text-white">
        Skills & Technologies
      </h3>

      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          "HTML", "CSS", "JavaScript", "React",
          "Tailwind", "Node.js", "Express", "MongoDB",
          "Git", "Photoshop", "Figma", "Next.js"
        ].map((skill, i) => (
          <motion.div
            key={i}
            className="p-4 border rounded-lg bg-white dark:bg-gray-800 dark:border-gray-700 text-center font-medium"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            {skill}
          </motion.div>
        ))}
      </div>

      {/* Experience Timeline */}
      <h3 className="text-2xl font-bold mt-16 text-gray-900 dark:text-white">
        Experience Journey
      </h3>

      <div className="mt-6 border-l border-gray-300 dark:border-gray-700 pl-6">
        {[
          { year: "2020", text: "Began coding and learned web basics." },
          { year: "2021", text: "Built first school management system." },
          { year: "2022", text: "Created MyHotel and Sahan Invention projects." },
          { year: "2023", text: "Advanced into full-stack & design tools." },
          { year: "2024", text: "Developed Election Management System." },
        ].map((item, i) => (
          <motion.div
            key={i}
            className="mb-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="font-bold text-gray-900 dark:text-white">{item.year}</h4>
            <p className="text-gray-600 dark:text-gray-300">{item.text}</p>
          </motion.div>
        ))}
      </div>

      {/* Services Section */}
      <h3 className="text-2xl font-bold mt-16 text-gray-900 dark:text-white">
        What I Do
      </h3>

      <div className="grid md:grid-cols-3 gap-6 mt-6">
        {[
          "Web Development",
          "UI/UX Design",
          "Backend APIs",
          "Full Systems (School, Election)",
          "Branding & Graphics",
          "Responsive Websites"
        ].map((service, i) => (
          <motion.div
            key={i}
            className="p-5 border rounded-lg bg-white dark:bg-gray-800 dark:border-gray-700 text-center shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {service}
          </motion.div>
        ))}
      </div>

      {/* Personal Info */}
      <h3 className="text-2xl font-bold mt-16 text-gray-900 dark:text-white">
        Personal Details
      </h3>

      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <div className="p-5 border rounded-lg bg-white dark:bg-gray-800 dark:border-gray-700">
          <p className="text-gray-700 dark:text-gray-300"><strong>Name:</strong> Hassan Joseph</p>
          <p className="text-gray-700 dark:text-gray-300"><strong>Location:</strong> Somalia</p>
          <p className="text-gray-700 dark:text-gray-300"><strong>Profession:</strong> Full-stack Developer</p>
          <p className="text-gray-700 dark:text-gray-300"><strong>Languages:</strong> Somali, English</p>
        </div>

        <div className="p-5 border rounded-lg bg-white dark:bg-gray-800 dark:border-gray-700">
          <p className="text-gray-700 dark:text-gray-300">
            I enjoy coding, design, solving difficult problems, learning technologies,
            and building real systems used by real people.
          </p>
        </div>
      </div>

    </section>
  );
}

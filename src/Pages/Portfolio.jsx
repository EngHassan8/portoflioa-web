import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Portfolio() {

  const categories = ["All", "Web", "FullStack", "Design", "Systems"];
  const [active, setActive] = useState("All");

  const projects = [
    {
      title: "School Management System",
      desc: "Student registration, exams, attendance, teachers, admin dashboard",
      category: "Systems",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
    },
    {
      title: "Election Management System",
      desc: "Voters, candidates, counting, secure admin dashboard",
      category: "FullStack",
      image: "https://images.unsplash.com/photo-1556157382-97eda2d62296"
    },
    {
      title: "Luxury Hotel Website",
      desc: "Hotel booking, rooms, gallery, testimonials",
      category: "Web",
      image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4"
    },
    {
      title: "Graphic Design Portfolio",
      desc: "Logos, posters, invitations, social media branding",
      category: "Design",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e"
    },
    {
      title: "Student Dashboard",
      desc: "Results, attendance, notifications, announcements",
      category: "Systems",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c"
    },
    {
      title: "Sahan Invention Website",
      desc: "Modern landing page with animations & branding",
      category: "Web",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085"
    },
  ];

  const displayed = active === "All"
    ? projects
    : projects.filter(p => p.category === active);

  return (
    <section className="pt-28 pb-20 container mx-auto px-6">

      {/* Title */}
      <motion.h2
        className="text-4xl font-bold text-center text-gray-900 dark:text-white"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        My Portfolio / Mashruucyadayda
      </motion.h2>

      <p className="text-center mt-3 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
        Mashaariicda aan ka shaqeeyey: web development, full-stack systems, UI/UX, iyo design.
      </p>

      {/* Categories */}
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all shadow-sm
              ${active === cat
                ? "bg-indigo-600 text-white shadow-lg scale-105"
                : "bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
        {displayed.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.03 }}
            className="group rounded-xl overflow-hidden shadow-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 transition-all"
          >
            {/* IMAGE */}
            <div className="relative h-52 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300"></div>
            </div>

            {/* CONTENT */}
            <div className="p-5">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                {project.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mt-2 text-sm leading-relaxed">
                {project.desc}
              </p>

              {/* Category tag */}
              <span className="inline-block mt-4 text-xs px-3 py-1 bg-indigo-100 dark:bg-indigo-800 text-indigo-700 dark:text-white rounded-full">
                {project.category}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

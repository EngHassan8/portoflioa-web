import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import hazeyyy from "../assets/hazeyyy.jpeg";
import hazi from "../assets/hazi.jpg";
import nana from "../assets/nana.jpg";
import rise from "../assets/rise.jpg";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Send, Download } from "lucide-react";


import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiTailwindcss, SiExpress } from "react-icons/si";
// Animation Variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6 },
  }),
};

const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};

const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};

// Placeholder projects
const projects = [
  { id: "1", title: "Portfolio Website", description: "React + Tailwind demo" },
  { id: "2", title: "School System", description: "Full-stack demo" },
  { id: "3", title: "E-commerce Site", description: "Shop demo" },
];

export default function Home() {
  return (
    <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">

      {/* HERO SECTION */}
      <section className="px-10 min-h-screen flex items-center pt-16 bg-gradient-to-r from-indigo-500 via-blue-500 to-purple-600 text-white">
        <div className="container grid md:grid-cols-2 gap-10 items-center">

          <motion.div variants={fadeLeft} initial="hidden" whileInView="visible">
            <h1 className="text-5xl font-bold">Hassan Abdi Yusuf</h1>
            <p className="mt-4 max-w-xl text-lg">
              Full-Stack Developer — I build modern, high-performance web experiences.
            </p>

            <div className="mt-6 flex gap-4">
              <Link to="/portfolio" className="px-5 py-2 bg-black/40 backdrop-blur text-white rounded-xl">View Projects</Link>
              <Link to="/about" className="px-5 py-2 bg-white text-black rounded-xl">About Me</Link>
            </div>
                <div className="flex gap-4 pt-4">
            <a className="p-3 border dark:border-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700" href="https://www.facebook.com/share/1BaDbWWsFA/?mibextid=wwXIfr">
              <Facebook />
            </a>
            <a className="p-3 border dark:border-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700" href="https://www.instagram.com/_____hazeyyyy____?igsh=NmkzdzVibzFid2h2&utm_source=qr">
              <Instagram />
            </a>
            <a className="p-3 border dark:border-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700" href="https://x.com/naanaa5489?s=21">
              <Linkedin />
            </a>
          </div>
          </motion.div>

          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            className="flex justify-center"
          >
            <div className="w-full max-w-sm bg-white/20 backdrop-blur p-4 rounded-2xl shadow-xl mx-auto">
              <div className="w-full h-64 bg-gray-200 rounded-xl overflow-hidden flex items-center justify-center">
                <img
                  src={hazeyyy}
                  alt="Hassan Abdi Yusuf"
                  className="w-full h-full my-4 object-cover rounded-xl"
                />
              </div>

              <div className="mt-4 text-center">
                <div className="font-semibold text-xl text-white">Hassan Abdi Yusuf</div>
                <div className="text-sm text-gray-300 mt-1">
                  Full-Stack Developer — Sahan Invention
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      <section className="py-20 px-8 bg-gray-50 dark:bg-gray-900 transition-colors">
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

    {/* LEFT — IMAGE */}
    <div className="w-full flex justify-center">
      <div className="w-72 h-72 rounded-3xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-700">
        <img
          src={hazi}
          alt="Profile"
          className="w-full h-full object-cover"
        />
      </div>
    </div>

    {/* RIGHT — TEXT CONTENT */}
    <div>
      <h2 className="text-4xl font-bold mb-4">About Me</h2>
      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
        My name is <span className="font-semibold">Hassan Abdi Yusuf</span>.  
        I’m a passionate <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
        Full-Stack Developer
        </span> and founder of <span className="font-semibold">Sahan Invention</span>.  
        I build modern, fast, and scalable web applications using the latest technologies.
      </p>

      <p className="text-gray-700 dark:text-gray-300 mt-4 leading-relaxed">
        With strong experience in frontend and backend development, I specialize in creating
        clean UI/UX, smooth functionality, and professional systems such as school systems,
        e-commerce platforms, district websites, and election management systems.
      </p>

      {/* SKILLS LIST */}
      <div className="mt-6">
        <h3 className="text-xl font-semibold mb-3">My Expertise:</h3>
        <ul className="grid grid-cols-2 gap-3 text-gray-700 dark:text-gray-300">
          <li>• React.js</li>
          <li>• Tailwind CSS</li>
          <li>• Node.js</li>
          <li>• Express.js</li>
          <li>• MongoDB</li>
          <li>• UI/UX Design</li>
          <li>• REST APIs</li>
          <li>• Full-stack Systems</li>
        </ul>
      </div>

      {/* BUTTON */}
      <a
        href="/contact"
        className="mt-6 inline-block bg-indigo-600 text-white px-6 py-3 rounded-xl shadow-lg hover:bg-indigo-700 transition"
      >
        Contact Me
      </a>
    </div>

  </div>
</section>


      {/* NEW 3-IMAGE SECTION */}
      <section className="py-20 px-10 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          className="text-4xl font-bold text-center mb-12"
        >
          My  Gallery
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <motion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            className="rounded-2xl overflow-hidden shadow-2xl hover:scale-105 transition-transform duration-300"
          >
            <img src={hazi} className="w-full h-80   object-cover" />
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={2}
            initial="hidden"
            whileInView="visible"
            className="rounded-2xl overflow-hidden shadow-2xl hover:scale-105 transition-transform duration-300"
          >
            <img src={rise} className="w-full h-80 object-cover" />
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={3}
            initial="hidden"
            whileInView="visible"
            className="rounded-2xl overflow-hidden shadow-2xl hover:scale-105 transition-transform duration-300"
          >
            <img src={nana} className="w-full h-80 object-cover" />
          </motion.div>

        </div>
      </section>

      {/* WHY WORK WITH ME */}
      <section className="py-16 px-10 bg-gray-100 dark:bg-gray-800">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          className="text-3xl font-bold mb-10 text-center"
        >
          Why Work With Me?
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            "High-Quality Code & Clean Architecture",
            "Fast Delivery + Modern UI/UX",
            "Full Stack Solutions (Frontend + Backend)",
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="visible"
              className="p-6 border rounded-xl bg-white dark:bg-gray-900 shadow hover:shadow-lg transition"
            >
              <h3 className="font-semibold text-xl">{item}</h3>
              <p className="text-gray-600">I create scalable applications with excellent performance.</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TECH STACK */}
         {/* TECH STACK */}
      <section className="py-16 px-10 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          className="text-3xl font-bold mb-10 text-center"
        >
          My Tech Stack
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-10">

          {/* React */}
          <motion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            className="p-6 border rounded-xl shadow bg-white/20 backdrop-blur flex flex-col items-center w-36"
          >
            <FaReact size={60} className="mb-3 text-blue-600" />
            <p className="font-semibold text-white">React</p>
          </motion.div>

          {/* Node.js */}
          <motion.div
            variants={fadeUp}
            custom={2}
            initial="hidden"
            whileInView="visible"
            className="p-6 border rounded-xl shadow bg-white/20 backdrop-blur flex flex-col items-center w-36"
          >
            <FaNodeJs size={60} className="mb-3" />
            <p className="font-semibold text-white">Node.js</p>
          </motion.div>

          {/* MongoDB */}
          <motion.div
            variants={fadeUp}
            custom={3}
            initial="hidden"
            whileInView="visible"
            className="p-6 border rounded-xl shadow bg-white/20 backdrop-blur flex flex-col items-center w-36"
          >
            <SiMongodb size={60} className="mb-3 text-green-500" />
            <p className="font-semibold text-white">MongoDB</p>
          </motion.div>

          {/* Tailwind */}
          <motion.div
            variants={fadeUp}
            custom={4}
            initial="hidden"
            whileInView="visible"
            className="p-6 border rounded-xl shadow bg-white/20 backdrop-blur flex flex-col items-center w-36"
          >
            <SiTailwindcss size={60} className="mb-3 text-blue-600" />
            <p className="font-semibold text-white">Tailwind</p>
          </motion.div>

          {/* Express */}
          <motion.div
            variants={fadeUp}
            custom={5}
            initial="hidden"
            whileInView="visible"
            className="p-6 border rounded-xl shadow bg-white/20 backdrop-blur flex flex-col items-center w-36"
          >
            <SiExpress size={60} className="mb-3" />
            <p className="font-semibold text-white">Express</p>
          </motion.div>

        </div>
      </section>


      {/* SKILLS */}
  {/* SKILLS – ULTRA MODERN DESIGN */}
<section className="py-20 px-10 bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">

  <h2 className="text-4xl font-extrabold mb-14 text-center bg-clip-text text-transparent 
     bg-gradient-to-r from-indigo-400 to-cyan-300 tracking-wide">
    Full-Stack Skills
  </h2>

  <div className="grid md:grid-cols-3 gap-10">

    {/* CARD COMPONENT */}
    {[
      {
        title: "Frontend Development",
        items: ["React.js", "Tailwind CSS", "Framer Motion", "HTML5 / CSS3", "Modern UI/UX"],
      },
      {
        title: "Backend Development",
        items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Multer Uploads"],
      },
      {
        title: "Database",
        items: ["MongoDB", "Mongoose", "Data Modeling", "Atlas Cloud", "Aggregation"],
      },
      {
        title: "Tools & Workflow",
        items: ["Git/GitHub", "Postman", "VS Code", "Vite", "Debugging"],
      },
      {
        title: "Deployment",
        items: ["Vercel", "Render", "cPanel Hosting", "MongoDB Atlas", "Environment Setup"],
      },
      {
        title: "Other Skills",
        items: ["Photoshop", "Premiere Pro", "UI Prototyping", "Clean Code", "Problem Solving"],
      },
    ].map((skill, idx) => (
      <motion.div
        key={idx}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: idx * 0.1 }}
        className="bg-white/10 backdrop-blur-xl border border-white/10 shadow-xl rounded-2xl p-8
                   hover:shadow-2xl hover:-translate-y-2 transition transform duration-300"
      >
        <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-indigo-300 to-blue-300 
                       text-transparent bg-clip-text">
          {skill.title}
        </h3>

        <ul className="space-y-2 text-gray-300">
          {skill.items.map((item, i) => (
            <li key={i} className="flex items-center gap-2">
              <span className="w-2 h-2 bg-indigo-400 rounded-full"></span>{item}
            </li>
          ))}
        </ul>
      </motion.div>
    ))}

  </div>
</section>


      {/* PROJECTS */}
{/* PORTFOLIO PROJECTS WITH REAL IMAGES */}
<section className="py-16 px-10">
  <h2 className="text-3xl font-bold mb-6">Portfolio Projects</h2>

  <div className="grid md:grid-cols-3 gap-8">
    {[
      {
        id: "1",
        title: "Election Management System",
        description: "Full-stack · React + Node + MongoDB",
        image: "https://images.unsplash.com/photo-1521791136064-7986c2920216",
        link: "https://electionsystem-three.vercel.app/",
      },
      {
        id: "2",
        title: "Sahan E-commerce",
        description: "Shop demo · React + Tailwind + API Integration",
        image: "https://images.unsplash.com/photo-1556155092-8707de31f9c4",
        link: "https://sahanecommerce.vercel.app/",
      },
      {
        id: "3",
        title: "Waajid District Website",
        description: "Official district website · Modern UI/UX",
        image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0",
        link: "https://waajidsom-seven.vercel.app/",
      },
    ].map((project, i) => (
      <motion.div
        key={project.id}
        variants={{
          hidden: { opacity: 0, y: 40 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.6, delay: i * 0.2 }}
        className="border rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-transform duration-300 bg-white dark:bg-gray-900"
      >
        {/* IMAGE */}
        <div className="w-full h-52 overflow-hidden relative">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition"></div>
        </div>

        {/* CONTENT */}
        <div className="p-5">
          <h3 className="font-semibold text-xl">{project.title}</h3>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            {project.description}
          </p>

          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 dark:text-indigo-400 mt-3 inline-block font-medium"
          >
            Visit Project →
          </a>
        </div>
      </motion.div>
    ))}
  </div>
</section>



      {/* CONTACT */}
      <section className="py-16 px-10 bg-gradient-to-b from-gray-900 to-black text-white">
  <div className="max-w-6xl mx-auto">
    <h2 className="text-4xl font-bold mb-10 text-center md:text-left text-indigo-400">
      Contact / La Xiriir
    </h2>

    <div className="grid md:grid-cols-2 gap-10">
      
      {/* Location & Map */}
      <div className="space-y-6">
        <h3 className="text-2xl font-semibold text-white">Location</h3>
        <p className="text-gray-300">Mogadishu, Somalia</p>
        <div className="mt-4 w-full h-64 bg-gray-800 rounded-lg shadow-inner flex items-center justify-center">
          <span className="text-gray-500">[Map Placeholder]</span>
        </div>

        {/* Optional Social Links */}
        <div className="flex gap-4 mt-4">
          <a href="https://www.facebook.com/share/1BaDbWWsFA/?mibextid=wwXIfr" className="p-3 rounded-full bg-indigo-600 hover:bg-indigo-500 transition">
            Facebook
          </a>
          <a href="https://www.instagram.com/_____hazeyyyy____?igsh=NmkzdzVibzFid2h2&utm_source=qr" className="p-3 rounded-full bg-pink-600 hover:bg-pink-500 transition">
            Instagram
          </a>
          <a href="https://x.com/naanaa5489?s=21" className="p-3 rounded-full bg-blue-600 hover:bg-blue-500 transition">
            LinkedIn
          </a>
        </div>
      </div>

      {/* Contact Form */}
      <form className="space-y-4 bg-gray-900 p-8 rounded-lg shadow-lg">
        <input 
          className="w-full p-3 border border-gray-700 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" 
          placeholder="Name / Magaca" 
        />
        <input 
          className="w-full p-3 border border-gray-700 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" 
          placeholder="Email" 
        />
        <textarea 
          className="w-full p-3 border border-gray-700 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500" 
          placeholder="Message / Fariin" 
          rows={5}
        />
        <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 transition text-white font-semibold rounded shadow-lg flex items-center gap-2">
          Send
        </button>
      </form>

    </div>
  </div>
</section>


    </div>
  );
}

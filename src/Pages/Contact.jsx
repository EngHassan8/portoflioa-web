import React from "react";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Send, Download } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="pt-28 pb-20 container mx-auto px-6">

      {/* Title */}
      <motion.h2
        className="text-4xl font-bold text-gray-900 dark:text-white"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Contact / La Xiriir
      </motion.h2>

      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Fariin ii soo dir, ama ka hel macluumaadkayga hoose.
      </p>

      {/* Main Layout */}
      <div className="grid lg:grid-cols-2 gap-12 mt-12">

        {/* Contact Form */}
        <motion.form
          className="grid gap-4 bg-white dark:bg-gray-800 p-8 rounded-lg shadow border dark:border-gray-700"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <input className="px-4 py-3 border rounded dark:bg-gray-900 dark:border-gray-700" placeholder="Your Name / Magaca" />
          <input className="px-4 py-3 border rounded dark:bg-gray-900 dark:border-gray-700" placeholder="Email" />
          <textarea className="px-4 py-3 border rounded dark:bg-gray-900 dark:border-gray-700" rows={6} placeholder="Message / Fariin"></textarea>

          <div className="flex gap-3">
            <button type="button" className="px-4 py-2 bg-indigo-600 text-white rounded flex items-center gap-2">
              <Send size={18} /> Send Message
            </button>

            <button type="button" className="px-4 py-2 border rounded flex items-center gap-2 dark:border-gray-700">
              <Download size={18} />  Download CV

            </button>
          </div>
        </motion.form>


        {/* Contact Info */}
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >

          {/* Phone */}
          <div className="flex items-start gap-4">
            <div className="p-3 bg-indigo-100 dark:bg-indigo-800 rounded">
              <Phone className="text-indigo-600 dark:text-white" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white">Phone</h4>
              <p className="text-gray-600 dark:text-gray-300">+252 61 234 5678</p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-4">
            <div className="p-3 bg-indigo-100 dark:bg-indigo-800 rounded">
              <Mail className="text-indigo-600 dark:text-white" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white">Email</h4>
              <p className="text-gray-600 dark:text-gray-300">ifelse407@gmail.com</p>
            </div>
          </div>

          {/* Address */}
          <div className="flex items-start gap-4">
            <div className="p-3 bg-indigo-100 dark:bg-indigo-800 rounded">
              <MapPin className="text-indigo-600 dark:text-white" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white">Address</h4>
              <p className="text-gray-600 dark:text-gray-300">Mogadishu, Somalia</p>
            </div>
          </div>

          {/* Social Icons */}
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

          {/* Map */}
          {/* ////// */}
          <div className="mt-6">
            <h4 className="font-semibold text-gray-900 dark:text-white">Location Map</h4>
            <div className="mt-2 w-full h-56 bg-gray-300 dark:bg-gray-700 rounded-lg flex items-center justify-center">
              <span className="text-gray-700 dark:text-gray-300">[Map Placeholder]</span>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}

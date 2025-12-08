import React from "react";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaTelegram,
} from "react-icons/fa";

const socialLinks = [
  { icon: FaFacebook, url: "https://www.facebook.com/share/1BaDbWWsFA/?mibextid=wwXIfr" },
  { icon: FaTwitter, url: "https://x.com/naanaa5489?s=21" },
  { icon: FaInstagram, url: "https://www.instagram.com/_____hazeyyyy____?igsh=NmkzdzVibzFid2h2&utm_source=qr" },
  { icon: FaTelegram, url: "619713756" },
];

function Footer() {
  return (
   <footer className="bg-gradient-to-b from-blue-700 via-blue-800 to-blue-900 text-white pt-16 pb-8">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Contact Info */}
          <div className="space-y-5">
            <h3 className="text-xl font-bold border-b border-blue-500 pb-2">
              Xogta Xiriirka
            </h3>
            <div className="flex items-start space-x-3">
              <FaMapMarkerAlt className="text-blue-300 mt-1 flex-shrink-0" />
              <p className="text-blue-100">Mogadishu, Somalia</p>
            </div>
            <div className="flex items-start space-x-3">
              <FaEnvelope className="text-blue-300 mt-1 flex-shrink-0" />
              <p className="text-blue-100">
                <a href="mailto:ifelse407@gmail.com" className="hover:underline">
                  ifelse407@gmail.com
                </a>
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <FaPhone className="text-blue-300 mt-1 flex-shrink-0" />
              <p className="text-blue-100">+252 61 971 3756</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-5">
            <h3 className="text-xl font-bold border-b border-blue-500 pb-2">
              Xiriir Degdeg ah
            </h3>
            <ul className="space-y-3">
              {[
                "Nala soo xiriir",
                "Su'aalaha Inta Badan La Isweydiiyo",
                "Gargaar & Taageero",
              ].map((item, idx) => (
                <li key={idx}>
                  <a
                    href="/contact"
                    className="flex items-center text-blue-100 hover:text-white transition duration-300 group"
                  >
                    <span className="bg-blue-600 rounded-full w-6 h-6 flex items-center justify-center mr-2 group-hover:bg-white group-hover:text-blue-700 transition duration-300">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-5">
            <h3 className="text-xl font-bold border-b border-blue-500 pb-2">Nala Soco</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.url}
                    className="bg-blue-600 hover:bg-blue-500 w-12 h-12 rounded-full flex items-center justify-center transition duration-300 transform hover:scale-110"
                  >
                    <Icon className="text-xl" />
                  </a>
                );
              })}
            </div>
            <p className="text-blue-100 text-sm mt-4">
              Ku xidhno si aad u hesho warar iyo cusboonaysiinta ugu dambeysa
            </p>
          </div>

          {/* Feedback */}
          <div className="space-y-5">
            <h3 className="text-xl font-bold border-b border-blue-500 pb-2">Aragtidaada</h3>
            <p className="text-blue-100">
              Waxaan qiinaynaa aragtidaada. Nala wadaag fikradahaaga si aan u wanaajinno adeegyadeena.
            </p>
            <a
              href="/contact"
              className="inline-block bg-white text-blue-700 hover:bg-blue-50 px-5 py-2 rounded-md font-medium shadow-lg transition duration-300 hover:scale-105"
            >
              Wadaag Aragtidaada
            </a>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-blue-600 pt-6 mt-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div>
            <p className="text-lg font-semibold">Eng Hazzan</p>
            <p>Mogadishu, Somalia</p>
          </div>
          <p className="mt-4 md:mt-0 text-sm">&copy; {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

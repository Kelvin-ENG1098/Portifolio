import React from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="w-full py-8 bg-black-100/55 text-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-center md:text-left">
          <p className="text-sm text-gray-400">© 2024 Kelvin Nderitu Maina</p>
          <p className="text-xs text-gray-500 mt-1">IT Support & Cybersecurity Professional</p>
        </div>
        
        <div className="flex items-center gap-6">
          <a
            href="https://linkedin.com/in/kelvin-nderitu-a98012370"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-[#915EFF] transition-colors duration-300"
          >
            <FaLinkedin size={24} />
          </a>
          <a
            href="https://github.com/Kelvin-ENG1098"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-[#915EFF] transition-colors duration-300"
          >
            <FaGithub size={24} />
          </a>
        </div>
        
        <div className="text-center md:text-right">
          <p className="text-sm text-gray-400">Contact</p>
          <p className="text-xs text-gray-500 mt-1">kmainanderitu44@gmail.com</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
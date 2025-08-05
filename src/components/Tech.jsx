import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Badge = ({ src, alt, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.8 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        ease: "easeOut"
      }}
      whileHover={{ 
        scale: 1.1, 
        rotateY: 10, 
        rotateX: 5,
        z: 50,
        transition: { duration: 0.1 }
      }}
      className="group relative"
    >
      {/* 3D Container */}
      <div className="relative transform-gpu transition-all duration-100 group-hover:rotate-y-12 group-hover:rotate-x-6">
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#915EFF]/20 to-purple-500/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Badge Image */}
        <div className="relative bg-tertiary/30 backdrop-blur-sm rounded-lg p-2 border border-[#915EFF]/20 group-hover:border-[#915EFF] transition-all duration-100 shadow-lg group-hover:shadow-2xl group-hover:shadow-[#915EFF]/25">
          <img
            src={src}
            alt={alt}
            className="h-10 md:h-12 transition-all duration-300 group-hover:scale-105"
          />
        </div>
        
        {/* Floating Particles */}
        <div className="absolute -top-2 -right-2 w-2 h-2 bg-[#915EFF] rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
        <div className="absolute -bottom-2 -left-2 w-1 h-1 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse"></div>
      </div>
    </motion.div>
  );
};

const badgeData = {
  "Languages & Frameworks": [
    {
      name: "Python",
      src: "https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white",
    },
    {
      name: "JavaScript",
      src: "https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black",
    },
    {
      name: "HTML5",
      src: "https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white",
    },
    {
      name: "CSS3",
      src: "https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white",
    },
    {
      name: "PHP",
      src: "https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white",
    },
    {
      name: "C#",
      src: "https://img.shields.io/badge/C%23-239120?style=for-the-badge&logo=c-sharp&logoColor=white",
    },
  ],
  "Development Tools": [
    {
      name: "Git",
      src: "https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white",
    },
    {
      name: "Docker",
      src: "https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white",
    },
    {
      name: "Node.js",
      src: "https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white",
    },
    {
      name: "Express",
      src: "https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white",
    },
    {
      name: "Bootstrap",
      src: "https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white",
    },
  ],
  "Databases": [
    {
      name: "MySQL",
      src: "https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white",
    },
    {
      name: "MongoDB",
      src: "https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white",
    },
  ],
  "Cybersecurity Skills": [
    {
      name: "Penetration Testing",
      src: "https://img.shields.io/badge/Penetration_Testing-000000?style=for-the-badge&logo=kalilinux&logoColor=white",
    },
    {
      name: "Ethical Hacking",
      src: "https://img.shields.io/badge/Ethical_Hacking-2A2A2A?style=for-the-badge&logo=hackthebox&logoColor=white",
    },
    {
      name: "Network Security",
      src: "https://img.shields.io/badge/Network_Security-4E9A06?style=for-the-badge&logo=linux&logoColor=white",
    },
    {
      name: "Security Testing",
      src: "https://img.shields.io/badge/Security_Testing-DC3D24?style=for-the-badge&logo=redhat&logoColor=white",
    },
  ],
};

const Tech = () => {
  useEffect(() => {
    // GSAP animations for section headers
    gsap.fromTo(
      ".section-header",
      {
        opacity: 0,
        y: 30,
        scale: 0.9
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#tech",
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Floating animation for badges
    gsap.to(".floating-badge", {
      y: -10,
      duration: 2,
      ease: "power1.inOut",
      stagger: 0.1,
      repeat: -1,
      yoyo: true
    });
  }, []);

  return (
    <section
      id="tech"
      className="relative max-w-6xl mx-auto py-20 px-6 text-center text-white overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-black-100/20 to-transparent rounded-3xl"></div>
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-[#915EFF]/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      <div className="relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-extrabold mb-16 bg-gradient-to-r from-white to-[#915EFF] bg-clip-text text-transparent"
        >
          🛠️ Skills & Technologies
        </motion.h2>

        {Object.entries(badgeData).map(([section, badges], sectionIndex) => (
          <motion.div 
            key={section} 
            className="mb-16 section-header"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: sectionIndex * 0.2 }}
          >
            <motion.h3 
              className="text-2xl md:text-3xl font-bold mb-8 text-[#915EFF]"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              {section}
            </motion.h3>
            
            <motion.div 
              className="flex flex-wrap justify-center gap-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: sectionIndex * 0.3 }}
            >
              {badges.map(({ name, src }, index) => (
                <Badge 
                  key={name} 
                  src={src} 
                  alt={name} 
                  index={index}
                />
              ))}
            </motion.div>
          </motion.div>
        ))}

        {/* Additional Skills Section */}
        <motion.div 
          className="mt-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-8 text-[#915EFF]">Core Competencies</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Network Security",
                skills: ["Firewall Configuration", "VPN Setup", "Network Monitoring", "Threat Detection"]
              },
              {
                title: "System Administration", 
                skills: ["User Management", "System Maintenance", "Backup & Recovery", "Patch Management"]
              },
              {
                title: "Cybersecurity",
                skills: ["Ethical Hacking", "Vulnerability Assessment", "Security Auditing", "Incident Response"]
              }
            ].map((category, index) => (
              <motion.div
                key={category.title}
                className="bg-tertiary/30 backdrop-blur-sm p-6 rounded-xl border border-[#915EFF]/20 hover:border-[#915EFF] transition-all duration-300 hover:shadow-lg hover:shadow-[#915EFF]/25"
                whileHover={{ 
                  scale: 1.05, 
                  rotateY: 5,
                  transition: { duration: 0.3 }
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <h4 className="text-[#915EFF] font-bold mb-4 text-lg">{category.title}</h4>
                <ul className="text-white-100 space-y-2 text-sm">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.li 
                      key={skill}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: skillIndex * 0.1 }}
                      className="flex items-center gap-2"
                    >
                      <span className="w-2 h-2 bg-[#915EFF] rounded-full"></span>
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Tech;

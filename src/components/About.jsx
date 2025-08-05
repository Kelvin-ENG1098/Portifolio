import React, { useRef, useEffect } from "react";
import { Tilt } from "react-tilt";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";

gsap.registerPlugin(ScrollTrigger);

const useGsap = (elementRef, animation, delay = 0) => {
  useEffect(() => {
    if (elementRef.current) {
      gsap.fromTo(
        elementRef.current,
        animation.from,
        {
          ...animation.to,
          delay,
          scrollTrigger: {
            trigger: elementRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }
  }, [elementRef, animation, delay]);
};

const ServiceCard = ({ index, title, icon }) => {
  const cardRef = useRef(null);
  useGsap(cardRef, {
    from: { opacity: 0, y: 100, scale: 0.8 },
    to: { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power3.out" },
  }, index * 0.2);

  return (
    <Tilt className="xs:w-[250px] w-full">
      <div ref={cardRef} className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card">
        <div className="bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col">
          <img src={icon} alt="web-development" className="w-16 h-16 object-contain" />
          <h3 className="text-white text-[20px] font-bold text-center">{title}</h3>
        </div>
      </div>
    </Tilt>
  );
};

const About = () => {
  const headingRef = useRef(null);
  const paragraphRef = useRef(null);

  // Heading Animation
  useGsap(headingRef, {
    from: { opacity: 0, x: -50 },
    to: { opacity: 1, x: 0, duration: 1, ease: "power2.out" },
  });

  // Paragraph Animation
  useGsap(paragraphRef, {
    from: { opacity: 0, y: 50 },
    to: { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" },
  }, 0.3);

  return (
    <div className="relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black-100/20 to-transparent rounded-3xl"></div>
      
      <div className="relative z-10">
        <div ref={headingRef}>
          <p className={styles.sectionSubText}>Introduction</p>
          <h2 className={styles.sectionHeadText}>Overview.</h2>
        </div>

        <div className="mt-8 max-w-4xl">
          <p ref={paragraphRef} className="text-secondary text-[17px] leading-[30px]">
            Results-driven IT Support and Cybersecurity professional with experience in network administration, 
            system security, and user support. Proven ability to manage IT infrastructure, resolve technical issues, 
            and implement security measures to safeguard digital assets. Skilled in hardware/software troubleshooting, 
            network setup, threat monitoring, and ethical hacking practices.
          </p>
          
          {/* Key Highlights */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-tertiary/50 p-6 rounded-2xl border border-[#915EFF]/20">
              <h3 className="text-white font-bold text-lg mb-3">Core Expertise</h3>
              <ul className="text-white-100 space-y-2">
                <li>• Network Administration & Security</li>
                <li>• Cybersecurity Threat Detection</li>
                <li>• IT Infrastructure Management</li>
                <li>• User Support & Training</li>
              </ul>
            </div>
            
            <div className="bg-tertiary/50 p-6 rounded-2xl border border-[#915EFF]/20">
              <h3 className="text-white font-bold text-lg mb-3">Technical Skills</h3>
              <ul className="text-white-100 space-y-2">
                <li>• Python, HTML, CSS, JavaScript</li>
                <li>• Cisco Networking & Linux/Windows</li>
                <li>• SQL, NoSQL, Git, Docker</li>
                <li>• Ethical Hacking & Risk Mitigation</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-items-center gap-10">
          {services.map((service, index) => (
            <ServiceCard key={service.title} index={index} {...service} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(About, "about");

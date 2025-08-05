import React, { useRef, useEffect } from "react";
import { Tilt } from "react-tilt";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { styles } from "../styles";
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

const CertificationCard = ({ index, title, issuer, year, description }) => {
  const cardRef = useRef(null);
  useGsap(cardRef, {
    from: { opacity: 0, y: 100, scale: 0.8 },
    to: { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power3.out" },
  }, index * 0.2);

  return (
    <Tilt className="xs:w-[250px] w-full">
      <div ref={cardRef} className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card">
        <div className="bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col">
          <div className="w-16 h-16 bg-[#915EFF] rounded-full flex items-center justify-center">
            <span className="text-white text-2xl font-bold">C</span>
          </div>
          <h3 className="text-white text-[20px] font-bold text-center">{title}</h3>
          <p className="text-secondary text-[14px] text-center">{issuer}</p>
          <p className="text-secondary text-[12px] text-center">{year}</p>
          <p className="text-white-100 text-[12px] text-center mt-2">{description}</p>
        </div>
      </div>
    </Tilt>
  );
};

const Certifications = () => {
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

  const certifications = [
    {
      title: "HCIA: Datacom",
      issuer: "Huawei",
      year: "2024",
      description: "Data communication and networking fundamentals"
    },
    {
      title: "Cisco Networking Basics",
      issuer: "Cisco",
      year: "2024",
      description: "Fundamental networking concepts and protocols"
    },
    {
      title: "CCNA 1: Introduction to Networks",
      issuer: "Cisco",
      year: "2024",
      description: "Network fundamentals and architecture"
    },
    {
      title: "CCNA 2: Switching, Routing, and Wireless Essentials",
      issuer: "Cisco",
      year: "2024",
      description: "Advanced switching and routing technologies"
    },
    {
      title: "CCNA 3: Enterprise Networking, Security, and Automation",
      issuer: "Cisco",
      year: "2024",
      description: "Enterprise security and network automation"
    }
  ];

  return (
    <>
      <div ref={headingRef}>
        <p className={styles.sectionSubText}>Qualifications</p>
        <h2 className={styles.sectionHeadText}>Certifications.</h2>
      </div>

      <p ref={paragraphRef} className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]">
        Professional certifications demonstrating expertise in networking, cybersecurity, and data communication technologies.
      </p>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 justify-items-center gap-10">
        {certifications.map((cert, index) => (
          <CertificationCard key={cert.title} index={index} {...cert} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Certifications, "certifications"); 
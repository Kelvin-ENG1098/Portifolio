import {
  logo,
  backend,
  creator,
  mobile,
  web,
  github,
  menu,
  close,
  css,
  gearXpert,
  project2,
  project3,
  mysql,
  express,
  aws,
  mui,
  gsap,
  framer,
  figma,
  git,
  html,
  javascript,
  mongodb,
  nodejs,
  reactjs,
  redux,
  tailwind,
  threejs,
  firstTestimonial,
  secondTestimonial,
  thirdTestimonial,
} from '../assets'

// Import Tekisky separately
import tekisky from "../assets/company/tekisky.png";


export const navLinks = [
  { id: "about", title: "About" },
  { id: "work", title: "Work" },
  { id: "contact", title: "Contact" },
];

const services = [
  { title: "IT Support", icon: web },
  { title: "Network Administration", icon: mobile },
  { title: "Cybersecurity", icon: backend },
  { title: "System Security", icon: creator },
];

const technologies = [
  { name: "Python", icon: javascript },
  { name: "HTML 5", icon: html },
  { name: "CSS 3", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "Git", icon: git },
  { name: "Docker", icon: aws },
  { name: "Linux", icon: nodejs },
  { name: "Windows", icon: reactjs },
  { name: "SQL", icon: mysql },
  { name: "NoSQL", icon: mongodb },
  { name: "Bootstrap", icon: tailwind },
  { name: "Cisco", icon: express },
  { name: "Kali Linux", icon: nodejs },
  { name: "Ubuntu", icon: reactjs },
  { name: "Wireshark", icon: aws },
  { name: "Nmap", icon: git },
];

const experiences = [
  {
    title: "Data Analyst & IT Support Specialist",
    company_name: "Jomo Kenyatta University of Agriculture and Technology",
    icon: tekisky,
    iconBg: "#383E56",
    date: "January 2026 - Present",
    points: [
      "Analyzed and interpreted institutional datasets (student records, performance metrics, system logs), generating insights that improved departmental reporting efficiency by 35%.",
      "Designed interactive dashboards and automated reporting workflows, reducing manual report preparation time by 40% and improving decision-making turnaround.",
      "Resolved 20+ technical support requests weekly, decreasing average system downtime by 30% and enhancing staff productivity.",
      "Installed and configured secure LAN/WAN infrastructure, improving network stability and reducing connectivity-related disruptions by 25%.",
      "Identified and mitigated cybersecurity vulnerabilities through regular audits and monitoring, reducing security incidents by 45%.",
      "Implemented patch management and system update schedules, achieving 98% compliance with institutional ICT policies.",
      "Administered 200+ user accounts and role-based access controls, strengthening data protection and minimizing unauthorized access risks.",
      "Conducted cybersecurity awareness training for staff, increasing compliance with safe technology practices and reducing phishing-related incidents.",
    ],
  },
  {
    title: "Network Administrator & Cyber Analyst",
    company_name: "Kenya Literature Bureau",
    icon: tekisky,
    iconBg: "#383E56",
    date: "April 2025 - Present",
    points: [
      "Resolved daily technical issues, improving departmental productivity and reducing downtime.",
      "Installed and managed secure network infrastructure, ensuring consistent connectivity and operational efficiency.",
      "Detected and mitigated cybersecurity threats, reducing vulnerabilities and strengthening system resilience.",
      "Applied regular patches and software updates, maintaining system integrity and compliance with ICT policies.",
      "Administered user accounts and access controls, enhancing data security and minimizing risk of unauthorized access.",
      "Conducted staff training on safe technology practices, fostering a culture of digital responsibility and awareness.",
    ],
  },
  {
    title: "ICT Intern",
    company_name: "Nyandarua County Government Headquarters",
    icon: tekisky,
    iconBg: "#E6DEDD",
    date: "August 2022 - December 2022",
    points: [
      "Provided ICT technical support to staff, resolving hardware and software-related issues efficiently.",
      "Assisted in setting up, maintaining, and troubleshooting Local Area Networks (LANs) and peripheral devices.",
      "Participated in system maintenance tasks, including updates and backups.",
      "Supported user account setup, permissions management, and basic cybersecurity awareness.",
      "Contributed to ICT documentation and helped prepare monthly support activity reports.",
    ],
  },
  {
    title: "Data Entry and Analysis Assistant",
    company_name: "Nyandarua County",
    icon: tekisky,
    iconBg: "#383E56",
    date: "September 2020 - November 2020",
    points: [
      "Accurately inputted large volumes of data into digital systems with attention to detail.",
      "Cleaned, organized, and validated datasets to ensure accuracy and completeness.",
      "Conducted basic data analysis using Excel to generate summaries and reports.",
      "Assisted in compiling statistical reports to support county departmental planning.",
      "Maintained data confidentiality and followed data protection protocols.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Kelvin's expertise in network administration and cybersecurity has significantly improved our system security and reduced technical issues across the organization.",
    name: "John Kamau",
    designation: "IT Manager",
    company: "Kenya Literature Bureau",
    image: firstTestimonial,
  },
  {
    testimonial:
      "Kelvin's technical support skills and attention to detail have made our IT operations much more efficient and secure.",
    name: "Sarah Mwangi",
    designation: "Systems Administrator",
    company: "Nyandarua County Government",
    image: secondTestimonial,
  },
  {
    testimonial:
      "Kelvin's cybersecurity knowledge and proactive approach to threat detection have strengthened our digital infrastructure significantly.",
    name: "David Ochieng",
    designation: "Network Security Specialist",
    company: "Government ICT Department",
    image: thirdTestimonial,
  },
];

const projects = [
  {
    name: "Network Security Monitoring System",
    description:
      "Developed a comprehensive network monitoring system using Python and SQL to detect and mitigate cybersecurity threats in real-time, improving system resilience and reducing vulnerabilities.",
    tags: [
      { name: "python", color: "blue-text-gradient" },
      { name: "sql", color: "white-text-gradient" },
      { name: "cybersecurity", color: "pink-text-gradient" },
      { name: "networking", color: "green-text-gradient" },
    ],
    image: project2,
    source_code_link: "https://github.com/",
  },
  {
    name: "IT Support Management Portal",
    description:
      "Created a web-based IT support portal using HTML, CSS, JavaScript, and Bootstrap for efficient ticket management, user support, and system maintenance tracking.",
    tags: [
      { name: "html", color: "blue-text-gradient" },
      { name: "css", color: "green-text-gradient" },
      { name: "javascript", color: "pink-text-gradient" },
      { name: "bootstrap", color: "white-text-gradient" },
    ],
    image: gearXpert,
    source_code_link: "https://github.com/",
  },
  {
    name: "Data Analysis & Reporting Tool",
    description:
      "Built a data analysis and reporting system using Python and Excel integration for cleaning, organizing, and generating comprehensive statistical reports for county planning.",
    tags: [
      { name: "python", color: "blue-text-gradient" },
      { name: "excel", color: "white-text-gradient" },
      { name: "data-analysis", color: "green-text-gradient" },
      { name: "reporting", color: "green-text-gradient" },
    ],
    image: project3,
    source_code_link: "https://github.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };

import {
  logo,
  backend,
  creator,
  mobile,
  web,
  github,
  menu,
  close,
  css,
  gearXpert,
  project2,
  project3,
  mysql,
  express,
  aws,
  mui,
  
  gsap,
  framer,
  figma,
  git,
  html,
  javascript,
  mongodb,
  nodejs,
  reactjs,
  redux,
  tailwind,
  threejs,
  firstTestimonial,
  secondTestimonial,
  thirdTestimonial,
} from '../assets'


// Import Tekisky separately
import tekisky from "../assets/company/tekisky.png";


export const navLinks = [


  {
    id: "about",
    title: "About",
    
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "IT Support",
    icon: web,
  },
  {
    title: "Network Administration",
    icon: mobile,
  },
  {
    title: "Cybersecurity",
    icon: backend,
  },
  {
    title: "System Security",
    icon: creator,
  },
];

const technologies = [
  {
    name: "Python",
    icon: javascript,
  },
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "Git",
    icon: git,
  },
  {
    name: "Docker",
    icon: aws,
  },
  {
    name: "Linux",
    icon: nodejs,
  },
  {
    name: "Windows",
    icon: reactjs,
  },
  {
    name: "SQL",
    icon: mysql,
  },
  {
    name: "NoSQL",
    icon: mongodb,
  },
  {
    name: "Bootstrap",
    icon: tailwind,
  },
  {
    name: "Cisco",
    icon: express,
  },
  {
    name: "Kali Linux",
    icon: nodejs,
  },
  {
    name: "Ubuntu",
    icon: reactjs,
  },
  {
    name: "Wireshark",
    icon: aws,
  },
  {
    name: "Nmap",
    icon: git,
  },
];

const experiences = [
  {
    title: "Data Analyst & IT Support Specialist",
    company_name: "Jomo Kenyatta University of Agriculture and Technology",
    icon: tekisky,
    iconBg: "#383E56",
    date: "January 2026 - Present",
    points: [
      "Analyzed and interpreted institutional datasets (student records, performance metrics, system logs), generating insights that improved departmental reporting efficiency by 35%.",
      "Designed interactive dashboards and automated reporting workflows, reducing manual report preparation time by 40% and improving decision-making turnaround.",
      "Resolved 20+ technical support requests weekly, decreasing average system downtime by 30% and enhancing staff productivity.",
      "Installed and configured secure LAN/WAN infrastructure, improving network stability and reducing connectivity-related disruptions by 25%.",
      "Identified and mitigated cybersecurity vulnerabilities through regular audits and monitoring, reducing security incidents by 45%.",
      "Implemented patch management and system update schedules, achieving 98% compliance with institutional ICT policies.",
      "Administered 200+ user accounts and role-based access controls, strengthening data protection and minimizing unauthorized access risks.",
      "Conducted cybersecurity awareness training for staff, increasing compliance with safe technology practices and reducing phishing-related incidents.",
    ],
  },
  {
    title: "Network Administrator & Cyber Analyst",
    company_name: "Kenya Literature Bureau",
    icon: tekisky,
    iconBg: "#383E56",
<<<<<<< HEAD
    date: "April 2025 - Present",
=======
    date: "April 2025 - Deecember 2025",
>>>>>>> 27c534b (chore: initialize repository)
    points: [
      "Resolved daily technical issues, improving departmental productivity and reducing downtime.",
      "Installed and managed secure network infrastructure, ensuring consistent connectivity and operational efficiency.",
      "Detected and mitigated cybersecurity threats, reducing vulnerabilities and strengthening system resilience.",
      "Applied regular patches and software updates, maintaining system integrity and compliance with ICT policies.",
      "Administered user accounts and access controls, enhancing data security and minimizing risk of unauthorized access.",
      "Conducted staff training on safe technology practices, fostering a culture of digital responsibility and awareness.",
    ],
  },
  {
    title: "ICT Intern",
    company_name: "Nyandarua County Government Headquarters",
    icon: tekisky,
    iconBg: "#E6DEDD",
    date: "August 2022 - December 2022",
    points: [
      "Provided ICT technical support to staff, resolving hardware and software-related issues efficiently.",
      "Assisted in setting up, maintaining, and troubleshooting Local Area Networks (LANs) and peripheral devices.",
      "Participated in system maintenance tasks, including updates and backups.",
      "Supported user account setup, permissions management, and basic cybersecurity awareness.",
      "Contributed to ICT documentation and helped prepare monthly support activity reports.",
    ],
  },
  {
    title: "Data Entry and Analysis Assistant",
    company_name: "Nyandarua County",
    icon: tekisky,
    iconBg: "#383E56",
    date: "September 2020 - November 2020",
    points: [
      "Accurately inputted large volumes of data into digital systems with attention to detail.",
      "Cleaned, organized, and validated datasets to ensure accuracy and completeness.",
      "Conducted basic data analysis using Excel to generate summaries and reports.",
      "Assisted in compiling statistical reports to support county departmental planning.",
      "Maintained data confidentiality and followed data protection protocols.",
    ],
  },
];

const testimonials = [
  {
    title: "Data Analyst & IT Support Specialist",
    company_name: "Jomo Kenyatta University of Agriculture and Technology",
    icon: tekisky,
    iconBg: "#383E56",
    date: "January 2026 - Present",
    points: [
      "Analyzed and interpreted institutional datasets (student records, performance metrics, system logs), generating insights that improved departmental reporting efficiency by 35%.",
      "Designed interactive dashboards and automated reporting workflows, reducing manual report preparation time by 40% and improving decision-making turnaround.",
      "Resolved 20+ technical support requests weekly, decreasing average system downtime by 30% and enhancing staff productivity.",
      "Installed and configured secure LAN/WAN infrastructure, improving network stability and reducing connectivity-related disruptions by 25%.",
      "Identified and mitigated cybersecurity vulnerabilities through regular audits and monitoring, reducing security incidents by 45%.",
      "Implemented patch management and system update schedules, achieving 98% compliance with institutional ICT policies.",
      "Administered 200+ user accounts and role-based access controls, strengthening data protection and minimizing unauthorized access risks.",
      "Conducted cybersecurity awareness training for staff, increasing compliance with safe technology practices and reducing phishing-related incidents.",
    ],
  },

  {
  },
];

const projects = [
    date: "April 2025 - Present",
    name: "Network Security Monitoring System",
    description:
      "Developed a comprehensive network monitoring system using Python and SQL to detect and mitigate cybersecurity threats in real-time, improving system resilience and reducing vulnerabilities.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "sql",
        color: "white-text-gradient",
      },
      {
        name: "cybersecurity",
        color: "pink-text-gradient",
      },
      {
        name: "networking",
        color: "green-text-gradient",
      },
 
    ],
    image: project2,
    source_code_link: "https://github.com/",
  },
{
    name: "IT Support Management Portal",
    description:
      "Created a web-based IT support portal using HTML, CSS, JavaScript, and Bootstrap for efficient ticket management, user support, and system maintenance tracking.",
    tags: [
      {
        name: "html",
        color: "blue-text-gradient",
      },
      {
        name: "css",
        color: "green-text-gradient",
      },
      {
        name: "javascript",
        color: "pink-text-gradient",
      },
      {
        name: "bootstrap",
        color: "white-text-gradient",
      },
    ],
    image: gearXpert,
    source_code_link: "https://github.com/",
  },
  {
    name: "Data Analysis & Reporting Tool",
    description:
      "Built a data analysis and reporting system using Python and Excel integration for cleaning, organizing, and generating comprehensive statistical reports for county planning.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "excel",
        color: "white-text-gradient",
      },
      {
        name: "data-analysis",
        color: "green-text-gradient",
      },
      {
        name: "reporting",
        color: "green-text-gradient",
      },
    ],
    image: project3,
    source_code_link: "https://github.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };

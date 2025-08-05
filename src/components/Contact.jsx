import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [emailConfigured, setEmailConfigured] = useState(false);

  // Check if EmailJS is configured
  React.useEffect(() => {
    const serviceId = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;
    
    if (serviceId && templateId && publicKey && 
        serviceId !== 'your_service_id_here' && 
        templateId !== 'your_template_id_here' && 
        publicKey !== 'your_public_key_here') {
      setEmailConfigured(true);
    }
  }, []);

  const handleChange = (e) => {
    const { target } = e;
    const { name, value } = target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    if (!emailConfigured) {
      // Fallback: Open email client with pre-filled message
      const subject = encodeURIComponent("Contact from Portfolio - " + form.name);
      const body = encodeURIComponent(`Hello Kelvin,

I'm reaching out from your portfolio website.

Name: ${form.name}
Email: ${form.email}

Message:
${form.message}

Best regards,
${form.name}`);
      
      const mailtoLink = `mailto:kmainanderitu44@gmail.com?subject=${subject}&body=${body}`;
      
      // Try to open email client
      window.open(mailtoLink, '_blank');
      
      alert("Opening your email client. If it doesn't open, please email Kelvin directly at kmainanderitu44@gmail.com");
      
      setForm({
        name: "",
        email: "",
        message: "",
      });
      setLoading(false);
      return;
    }

    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: "Kelvin Nderitu Maina",
          from_email: form.email,
          to_email: "kmainanderitu44@gmail.com",
          message: form.message,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setLoading(false);
          alert("Thank you. I will get back to you as soon as possible.");

          setForm({
            name: "",
            email: "",
            message: "",
          });
        },
        (error) => {
          setLoading(false);
          console.error(error);
          alert("Email service not configured. Please contact Kelvin directly at kmainanderitu44@gmail.com");
        }
      );
  };

  return (
    <div className="relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black-100/20 to-transparent rounded-3xl"></div>
      
      <div className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden relative z-10`}>
        <motion.div
          variants={slideIn("left", "tween", 0.2, 1)}
          className='flex-[0.75] bg-black-100 p-8 rounded-2xl border border-[#915EFF]/20'
        >
          <p className={styles.sectionSubText}>Get in touch</p>
          <h3 className={styles.sectionHeadText}>Contact.</h3>

          {!emailConfigured && (
            <div className="mt-4 p-4 bg-yellow-500/20 border border-yellow-500/30 rounded-lg">
              <p className="text-yellow-200 text-sm">
                📧 Email form not configured. Contact Kelvin directly at: 
                <a href="mailto:kmainanderitu44@gmail.com" className="text-[#915EFF] hover:underline ml-1">
                  kmainanderitu44@gmail.com
                </a>
              </p>
            </div>
          )}

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className='mt-12 flex flex-col gap-8'
          >
            <label className='flex flex-col'>
              <span className='text-white font-medium mb-4'>Your Name</span>
              <input
                type='text'
                name='name'
                value={form.name}
                onChange={handleChange}
                placeholder="What's your good name?"
                className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium focus:ring-2 focus:ring-[#915EFF] transition-all duration-300'
                required
              />
            </label>
            <label className='flex flex-col'>
              <span className='text-white font-medium mb-4'>Your email</span>
              <input
                type='email'
                name='email'
                value={form.email}
                onChange={handleChange}
                placeholder="What's your email address?"
                className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium focus:ring-2 focus:ring-[#915EFF] transition-all duration-300'
                required
              />
            </label>
            <label className='flex flex-col'>
              <span className='text-white font-medium mb-4'>Your Message</span>
              <textarea
                rows={7}
                name='message'
                value={form.message}
                onChange={handleChange}
                placeholder='What you want to say?'
                className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium focus:ring-2 focus:ring-[#915EFF] transition-all duration-300'
                required
              />
            </label>

            <button
              type='submit'
              className='bg-tertiary py-3 px-8 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-primary hover:bg-[#915EFF] hover:shadow-lg transition-all duration-300'
            >
              {loading ? "Sending..." : emailConfigured ? "Send Message" : "Send Email"}
            </button>
          </form>

          {/* Direct Contact Info */}
          {/* <div className="mt-8 p-6 bg-tertiary/50 rounded-xl border border-[#915EFF]/20">
            <h4 className="text-white font-bold mb-4">Direct Contact</h4>
            <div className="space-y-2 text-white-100">
              <div className="flex items-center gap-2">
                <span className="text-[#915EFF]">📧</span>
                <a href="mailto:kmainanderitu44@gmail.com" className="hover:text-[#915EFF] transition-colors">
                  kmainanderitu44@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#915EFF]">📱</span>
                <a href="tel:+254745132481" className="hover:text-[#915EFF] transition-colors">
                  +254745132481
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#915EFF]">💼</span>
                <a href="https://linkedin.com/in/kelvin-nderitu-a98012370" target="_blank" rel="noopener noreferrer" className="hover:text-[#915EFF] transition-colors">
                  LinkedIn Profile
                </a>
              </div>
            </div>
          </div> */}
        </motion.div>

        <motion.div
          variants={slideIn("right", "tween", 0.2, 1)}
          className='xl:flex-1 xl:h-auto md:h-[550px] h-[350px]'
        >
          <EarthCanvas />
        </motion.div>
      </div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");

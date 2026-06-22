import { motion, easeOut } from "framer-motion";
import { useState } from "react";
import { ContactModal } from "../../Components/ContactModal";

import {
  FaCheckCircle,
  FaBalanceScale,
  FaHandshake,
  FaShieldAlt,
  FaCertificate,
  FaUsers,
} from "react-icons/fa";

import {
  ABOUT_INTRO,
  MISSION_VISION,
  TEAM_SECTION,
  CERTIFICATIONS,
  ABOUT_CTA,
} from "../../constants/About";

export const Intro = () => {
  const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.15,
    },
  },
};

  const [contactOpen, setContactOpen] = useState(false);

  return (    
    <section id="About">
      <div className="max-w-7xl mx-auto px-6 py-20 space-y-28">      
        {/* ========= INTRO ========= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="text-center mt-16 max-w-3xl mx-auto"
        >
          <h1 className="text-4xl lg:text-5xl font-semibold tracking-tighter bg-linear-to-t from-neutral-950 via-neutral-400 to-neutral-50 bg-clip-text text-transparent">
            {ABOUT_INTRO.title}
          </h1>
          <p className="mt-6 text-neutral-600 leading-relaxed">
            {ABOUT_INTRO.description}
          </p>
        </motion.div>
        
        {/* ========= ABOUT ========= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-3xl font-semibold text-neutral-500">
              {ABOUT_INTRO.about.title}
            </h2>

            {ABOUT_INTRO.about.paragraphs.map((text, i) => (
              <p key={i} className="mt-4 text-neutral-600 leading-relaxed">
                {text}
              </p>
            ))}
          </div>

          <div className="bg-neutral-500 rounded-2xl p-8">
            <ul className="space-y-4 text-white">
              {ABOUT_INTRO.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <FaCheckCircle />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
        
        {/* ========= MISSION & VISION ========= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12"
        >
          <div className="bg-neutral-500 rounded-2xl p-10">
            <h3 className="text-2xl font-semibold text-white">
              {MISSION_VISION.mission.title}
            </h3>
            <p className="mt-4 text-white leading-relaxed">
              {MISSION_VISION.mission.description}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-10 shadow-xl">
            <h3 className="text-2xl font-semibold text-neutral-500">
              {MISSION_VISION.vision.title}
            </h3>
            <p className="mt-4 text-neutral-600 leading-relaxed">
              {MISSION_VISION.vision.description}
            </p>
          </div>
        </motion.div>
        
        {/* ========= CORE VALUES ========= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut }}
          viewport={{ once: true }}
          className="mb-20 border-t border-neutral-800"
        >
          <h2 className="text-4xl mt-25 font-semibold text-center tracking-tighter bg-linear-to-t from-neutral-950 via-neutral-400 to-neutral-50 bg-clip-text text-transparent">
            {MISSION_VISION.values.title}
          </h2>

          <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {MISSION_VISION.values.items.map((value, i) => {
              const icons = [
                FaBalanceScale,
                FaHandshake,
                FaShieldAlt,
                FaCheckCircle,
              ];
              const Icon = icons[i] || FaCheckCircle;

              return (
                <motion.div key={i} className="bg-white p-6 rounded-xl shadow-lg text-center">
                  <Icon className="mx-auto text-2xl text-neutral-500" />
                  <h4 className="mt-4 font-semibold">{value.title}</h4>
                  <p className="mt-3 text-sm text-neutral-600">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
        
        {/* ========= LEADERSHIP ========= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut }}
          viewport={{ once: true }}
          className="mb-20 border-t border-neutral-800"
        >
          <h2 className="text-4xl mt-25 font-semibold text-center tracking-tighter bg-linear-to-t from-neutral-950 via-neutral-400 to-neutral-50 bg-clip-text text-transparent">
            {TEAM_SECTION.title}
          </h2>
          <p className="mt-4 text-center text-neutral-600 max-w-2xl mx-auto">
            {TEAM_SECTION.description}
          </p>

          <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {TEAM_SECTION.members.map((member, i) => (
              <motion.div              
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              key={i} className="bg-white rounded-xl p-6 shadow-lg text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="w-28 h-28 rounded-full mx-auto object-cover"
                />
                <h4 className="mt-4 font-semibold">{member.name}</h4>
                <p className="text-sm text-neutral-500">{member.role}</p>
                <p className="mt-3 text-sm italic text-neutral-600">{member.bio}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
        
        {/* ========= CERTIFICATIONS ========= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut }}
          viewport={{ once: true }}
          className="mb-20 border-t border-neutral-800"
        >
          <h2 className="text-4xl mt-25 font-semibold text-center tracking-tighter bg-linear-to-t from-neutral-950 via-neutral-400 to-neutral-50 bg-clip-text text-transparent">
            {CERTIFICATIONS.title}
          </h2>

          <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {CERTIFICATIONS.items.map((cert, i) => (
              <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}                            
              className="bg-white p-6 rounded-xl shadow-sm text-center">
                <FaCertificate className="mx-auto text-3xl text-neutral-500" />
                <h4 className="mt-4 font-semibold">{cert.title}</h4>
                <p className="mt-2 text-sm text-neutral-600">
                  {cert.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
        
        {/* ========= CTA ========= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut }}
          viewport={{ once: true }}
          className="border-t border-neutral-800"
        >
          <div className="bg-neutral-500 mt-16 rounded-3xl p-12 text-center text-white">
            <FaUsers className="mx-auto text-4xl mb-6" />
            <h2 className="text-3xl font-semibold">{ABOUT_CTA.title}</h2>
            <p className="mt-4 max-w-xl mx-auto">
              {ABOUT_CTA.description}
            </p>

            <button
            onClick={() => setContactOpen(true)}
              className="inline-block mt-8 px-8 py-3 bg-white text-neutral-500 font-medium rounded-full hover:bg-neutral-100 transition"
              >
              Contact Us
            </button>
          </div>
        </motion.div>
        <ContactModal
          open={contactOpen}
          onClose={() => setContactOpen(false)}
        />    
      </div>
    </section>
  );
};

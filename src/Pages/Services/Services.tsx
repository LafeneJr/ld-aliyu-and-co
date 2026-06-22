import { motion, easeOut } from "framer-motion";
import { useState } from "react";
import { ContactModal } from "../../Components/ContactModal";
import { SERVICES_HERO, SERVICES, SERVICES_CTA } from "../../constants/Services";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOut },
  },
};

export const Services = () => {

  const [contactOpen, setContactOpen] = useState(false);

  return (
    <section id="Services">
      <div className="max-w-7xl mx-auto px-6 py-24 space-y-28">

        {/* HERO */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="text-center mt-16 max-w-3xl mx-auto"
        >
          <h1 className="text-3xl lg:text-5xl font-semibold tracking-tighter bg-linear-to-t from-neutral-950 via-neutral-400 to-neutral-50 bg-clip-text text-transparent">
            {SERVICES_HERO.title}
          </h1>
          <p className="mt-6 text-neutral-600 leading-relaxed">
            {SERVICES_HERO.subtitle}
          </p>
        </motion.div>

        {/* SERVICES GRID */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={item}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow"
              >
                <Icon className="text-3xl text-neutral-500" />
                <h3 className="mt-4 text-xl font-semibold">
                  {service.title}
                </h3>
                <p className="mt-3 text-neutral-600">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2 text-sm text-neutral-600">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-neutral-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut }}
          viewport={{ once: true }}
          className="bg-neutral-500 rounded-3xl p-12 text-center text-white"
        >
          <h2 className="text-3xl font-semibold">
            {SERVICES_CTA.title}
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-neutral-100">
            {SERVICES_CTA.description}
          </p>
          <button
          onClick={() => setContactOpen(true)}            
            className="inline-block mt-8 bg-white text-neutral-700 px-8 py-3 rounded-xl font-medium hover:bg-neutral-200 transition"
          >
            {SERVICES_CTA.buttonText}
          </button>
        </motion.div>

        <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />          
      </div>
    </section>
  );
};

import { motion } from "framer-motion";
import { FaLinkedinIn, FaXTwitter, FaWhatsapp } from "react-icons/fa6";
import { Link } from "react-router-dom";


export const Footer = () => {
  return (
    <footer className="bg-neutral-500 mt-30">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-3"
      >
        {/* Company Info */}
        <div>
          <h3 className="text-xl font-semibold text-white">
            LD Aliyu & Co.
          </h3>
          <p className="mt-4 text-sm italic leading-relaxed text-neutral-300">
            Professional accounting, auditing, and financial advisory services.
            We help businesses stay compliant, efficient, and financially sound.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-medium text-white">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm text-neutral-300">
            <li>
              <Link to="/" className="hover:text-black transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="services" className="hover:text-black transition">
                Services
              </Link>
            </li>
            <li>
              <Link to="about" className="hover:text-black transition">
                About Us
              </Link>
            </li>
            <li>
              <Link to="faq" className="hover:text-black transition">
                FAQ
              </Link>
            </li>            
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-medium text-white">Contact</h4>
          <ul className="mt-4 space-y-2 text-sm text-neutral-300">
            <li>Email: info@ldaliyuco.com</li>
            <li>Phone: +234 XXX XXX XXXX</li>
            <li>Address: Shop B3, Ahmadu Bahago Plaza Tunga Minna.</li>
            <li>Location: Nigeria</li>
          </ul>
        </div>
      </motion.div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-400">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-neutral-300">
          
          {/* Social Links */}
          <div className="flex gap-4 text-md">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black transition"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn size={18} />
            </a>

            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black transition"
              aria-label="Twitter"
            >
              <FaXTwitter size={18} />
            </a>

            <a
              href="https://wa.me/234XXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black transition"
              aria-label="WhatsApp"
            >
              <FaWhatsapp size={18} />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-center md:text-right text-sm">
            © {new Date().getFullYear()} LD Aliyu & Co. All rights reserved.
          </p>

        </div>
      </div>

    </footer>
  );
};
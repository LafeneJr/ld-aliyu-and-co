import { useState } from "react";
import { motion, easeOut } from "framer-motion";
import type { Variants } from "framer-motion";
import emailjs from "@emailjs/browser";

export const Contacts = () => {
  const contactVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.5,
        ease: easeOut,
      },
    }),
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isSending) return;

    setIsSending(true);

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formData,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        alert("✅ Message sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
      })
      .catch((error) => {
        console.error("Email error:", error);
        alert("❌ Failed to send message. Try again later.");
      })
      .finally(() => {
        setIsSending(false);
      });
  };


  return (
    <section id="Contacts">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={contactVariants}
          className="text-center mb-12 border-t border-neutral-800"
        >
          <h2 className="text-3xl lg:text-5xl mt-20 tracking-tighter bg-linear-to-t from-neutral-950 via-neutral-400 to-neutral-50 bg-clip-text text-transparent">
            Contact Us
          </h2>
          <p className="mt-4 text-neutral-500 max-w-xl mx-auto">
            Have questions or need accounting support? Send us a message and we’ll respond shortly.
          </p>
        </motion.div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="grid gap-6 max-w-2xl mx-auto text-left"
        >
          <motion.input
            custom={0}
            initial="hidden"
            animate="visible"
            variants={contactVariants}
            type="text"
            name="name"
            placeholder="Your Name"
            className="p-3 rounded-lg border border-gray-400"
            onChange={handleChange}
            value={formData.name}
            required
          />

          <motion.input
            custom={1}
            initial="hidden"
            animate="visible"
            variants={contactVariants}
            type="email"
            name="email"
            placeholder="Your Email"
            className="p-3 rounded-lg border border-gray-400"
            onChange={handleChange}
            value={formData.email}
            required
          />

          <motion.input
            custom={0}
            initial="hidden"
            animate="visible"
            variants={contactVariants}
            type="text"
            name="subject"
            placeholder="Subject"
            className="p-3 rounded-lg border border-gray-400"
            onChange={handleChange}
            value={formData.subject}
            required
          />

          <motion.textarea
            custom={2}
            initial="hidden"
            animate="visible"
            variants={contactVariants}
            name="message"
            placeholder="Your Message"
            className="p-3 rounded-lg border border-gray-400 h-32"
            onChange={handleChange}
            value={formData.message}
            required
          />

          <motion.button
            custom={3}
            initial="hidden"
            animate="visible"
            variants={contactVariants}
            whileTap={{ scale: isSending ? 1 : 0.97 }}
            type="submit"
            disabled={isSending}
            className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg transition
              ${
                isSending
                  ? "bg-neutral-400 cursor-not-allowed"
                  : "bg-neutral-500 hover:bg-black text-white"
              }
            `}
          >
            {isSending ? (
              <>
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Sending...
              </>
            ) : (
              "Send Message"
            )}
          </motion.button>

        </form>
      </div>
    </section>
  );
};

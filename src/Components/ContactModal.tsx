import { motion, AnimatePresence, easeOut } from "framer-motion";
import { RiCloseFill } from "react-icons/ri";
import { Contacts } from "../Pages/Home/Contacts";
import { useEffect } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
}

export const ContactModal = ({ open, onClose }: Props) => {

    useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
    }, [onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* BACKDROP */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          />

          {/* MODAL */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ duration: 0.35, ease: easeOut }}
            className="fixed z-60 inset-0 flex items-center justify-center px-4"
          >
            <div className="relative w-full max-w-3xl bg-[#e4e0e0] pb-10 rounded-2xl shadow-2xl overflow-y-auto max-h-[90vh]">
              
              {/* CLOSE BUTTON */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-neutral-500 hover:text-black transition"
                aria-label="Close Contact Form"
              >
                <RiCloseFill size={26} />
              </button>

              {/* CONTACT FORM */}
              <Contacts  />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

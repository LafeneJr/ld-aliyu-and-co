import { useState } from "react";
import { RiCloseFill, RiMenu3Fill } from "react-icons/ri";
import { Link } from "react-router-dom";
import { ContactModal } from "./ContactModal";

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const [contactOpen, setContactOpen] = useState(false);

  return (
    <nav className="fixed top-4 left-0 right-0 z-50">
      <div
        className="bg-neutral-500  backdrop-blur-md 
        max-w-7xl mx-auto px-4 py-2 flex justify-between items-center 
        rounded-xl border border-neutral-200 shadow-md"
      >
        {/* Logo / Brand Name */}
        <Link
          to="/"
          className="tracking-wider font-extrabold text-white text-lg hover:text-black transition"
        >
          LD Aliyu & Co.
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          <Link to="/" className="text-white hover:text-black transition">
            Home
          </Link>
          <Link to="about" className="text-white hover:text-black transition">
            About
          </Link>
          <Link to="services" className="text-white hover:text-black transition">
            Services
          </Link>
          <Link to="faq" className="text-white hover:text-black transition">
            FAQ
          </Link>
        </div>

        {/* Right Buttons */}
        <div className="hidden md:flex space-x-4 items-center">          
          <button
            onClick={() => setContactOpen(true)}
            className="bg-neutral-200 text-black py-2 px-4 rounded-lg hover:bg-white transition"
          >
            Contact Us
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="text-white focus:outline-none"
            aria-label={isOpen ? "Close Menu" : "Open Menu"}
          >
            {isOpen ? <RiCloseFill size={24} /> : <RiMenu3Fill size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div
          className="md:hidden text-white bg-neutral-500 backdrop-blur-md 
          border border-neutral-700 p-4 rounded-xl mt-2 mx-4 space-y-4 shadow-lg"
        >
          <Link to="/" className="block hover:text-black transition">
            Home
          </Link>
          <Link to="about" className="block hover:text-black transition">
            About
          </Link>
          <Link to="services"
            className="block hover:text-black transition">
            Services
          </Link>
          <Link to="faq" className="block hover:text-black transition">
            FAQ
          </Link>          

          <div className="flex flex-col space-y-3 pt-4 border-t border-neutral-300">            
            <button
              onClick={() => {
                setContactOpen(true);
                setIsOpen(false);
              }}
              className="bg-neutral-200 text-black py-2 px-4 rounded-lg hover:bg-white transition text-center"
            >
              Contact Us
            </button>
          </div>
        </div>
      )}

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </nav>
  );
};

export default Navbar;

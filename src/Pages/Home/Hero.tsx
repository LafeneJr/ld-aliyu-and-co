import { motion} from "framer-motion"
import { Brand_Logos, Hero_Content } from "../../constants"
import { Link } from "react-router-dom";
import { ContactModal } from "../../Components/ContactModal";
import { useState } from "react";

const containerVariants = {
    hidden: { opacity: 0},
    visible: { opacity: 1, transition: { straggerChildren: 0.2}},
}

const fadeInto = {
    hidden: { opacity: 0, y: 20},
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 }}
}

const fadeIn = {
    hidden: { opacity: 0, y: 20},
    visible: { opacity: 1, y: 0, transition: {duration: 0.6}}
}

export const Hero = () => {

    const [contactOpen, setContactOpen] = useState(false);

  return (
    <motion.section
    variants={containerVariants}
    initial="hidden"
    animate="visible"
    className="pt-20 lg:pt-36">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center text-center">
            <motion.div
            variants={fadeInto}
            className="mb-8 border-neutral-800 px-3 py-2 rounded-full text-xs">
                {Hero_Content.badgeText}
            </motion.div>
            <motion.h1
            variants={fadeIn}
            className="text-5xl lg:text-8xl my-4 font-semibold tracking-tighter bg-linear-to-b from-neutral-900 via-neutral-400 to-neutral-500 bg-clip-text text-transparent">
                {Hero_Content.mainHeading.split("\n"). map((text, index) => (
                    <span key={index}>
                        {text}
                        <br />
                    </span>
                ))}
            </motion.h1>
            <motion.p className="mt-6 text-neutral-600 font-semi-bold max-w-xl">
                {Hero_Content.subHeading}
            </motion.p>
            <motion.div
            variants={fadeInto}
            className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
            <button
                onClick={() => setContactOpen(true)}
                className="w-full sm:w-auto bg-neutral-500 text-white py-2 px-4 rounded-lg hover:bg-black transition"
            >
                {Hero_Content.callToAction.primary}
            </button>

            <Link
                to="services"
                className="w-full sm:w-auto bg-neutral-500 text-white py-2 px-4 rounded-lg hover:bg-black transition text-center"
            >
                {Hero_Content.callToAction.secondary}
            </Link>
            </motion.div>

            <motion.div
            variants={fadeIn}
            className="py-10">
                <p className="text-gray-500 text-center mb-8">
                    {Hero_Content.trustedByText}
                </p>
                <motion.div
                variants={fadeInto}
                className="flex flex-wrap justify-center gap-8 text-4xl dancing-script">
                    {/* {Brand_Logos.map((logo, index) => (
                        // <img key={index} src={logo.src} alt={logo.alt}
                    ))} */}
                        <a >
                        {Brand_Logos.brand.brand1}
                        </a>
                        <a >
                        {Brand_Logos.brand.brand2}
                        </a>
                        <a >
                        {Brand_Logos.brand.brand3}
                        </a>
                        <a >
                        {Brand_Logos.brand.brand4}
                        </a>
                </motion.div>
            </motion.div>

            <ContactModal
            open={contactOpen}
            onClose={() => setContactOpen(false)}
            />
        </div>
    </motion.section>
  )
}

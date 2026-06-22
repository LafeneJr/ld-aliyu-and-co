import { easeOut, motion } from "framer-motion"
import type { Variants } from "framer-motion"
import { Our_Services } from "../../constants"


export const Services = () => {
    const stepVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.5,
        ease: easeOut,
      },
    }),
    }
  return (
    <section id="Services">
        <div className="max-w-7xl mx-auto px-4">
            <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="text-center mb-12 border-t border-neutral-800"
            >
            <h2 className="text-3xl lg:text-5xl mt-20 tracking-tighter bg-linear-to-t from-neutral-950 via-neutral-500 to-neutral-50 bg-clip-text text-transparent">
                {Our_Services.sectionTitle}
            </h2>          
            </motion.div>

            <motion.div
            initial= "hidden"
            whileInView="visible"
            variants={{
                visible: {
                    transition: { staggerChildren: 0.2},
                },
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Our_Services.services.map((service, index) => (
                    <motion.div
                    key={index}
                    custom={index}
                    variants={stepVariants}
                    className="bg-neutral-500 p-4 rounded-b-xl shadow-lg flex flex-col justify-between">
                    <div>
                        <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                        <p className="text-neutral-300 italic mb-4">{service.desc}</p>
                    </div>
                    <div className="flex justify-center">
                        <img
                        src={service.imageSrc}
                        alt="tax image"
                        className="rounded-lg" />
                    </div>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    </section>
  )
}

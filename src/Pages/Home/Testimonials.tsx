import { easeOut, motion } from "framer-motion";
import { Testimonials_Comments } from "../../constants";

export const Testimonials = () => {
    const qouteVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        ease: easeOut,
      },
    }),
  };
  return (
    <section>
        <div className="max-w-7xl mx-aut0 px-4 mt-20 mb-16">
            {/* Section heading */}
            <motion.div
            className="text-center mb-12 border-t border-neutral-500"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOut }}
            >
            <h2 className="text-3xl lg:text-5xl mt-20 tracking-tighter bg-linear-to-t from-neutral-950 via-neutral-500 to-neutral-50 bg-clip-text text-transparent">
                {Testimonials_Comments.sectionTitle}
            </h2>            
            </motion.div>

            {/* Reviews */}
            <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
                visible: {
                transition: { staggerChildren: 0.2 },
                },
            }}
            className="grid grid-cols-1 md:grid-cols-3 lg:gap-8"
            >
            {Testimonials_Comments.reviews.map((review, index) => (
                <motion.div
                key={index}
                custom={index}
                variants={qouteVariants}
                className="mt-8 flex flex-col items-center justify-center overflow-hidden rounded-2xl bg-neutral-950/50 border border-neutral-200 p-10"
                >
                <p className="mb-4 italic text-neutral-200">{review.quote}</p>
                <div className="flex items-center mt-4">
                    <img
                    src={review.image}
                    alt={review.name}
                    className="w-12 h-12 rounded-full mr-4"
                    />
                    <div>
                    <p className="text-sm font-bold text-white">{review.name}</p>
                    <p className="text-sm text-gray-900">{review.company}</p>
                    </div>
                </div>
                </motion.div>
            ))}
            </motion.div>
        </div>
    </section>
  )
}

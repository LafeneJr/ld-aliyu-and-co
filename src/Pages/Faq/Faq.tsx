import { motion, easeOut } from "framer-motion";
import { FAQ_HERO, FAQ_CATEGORIES } from "../../constants/Faq";
import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

export const Faq = () => {
  const [active, setActive] = useState<string | null>(null);
  const [showCategories, setShowCategories] = useState(false);


  return (
    <section id="FAQ">
      <div className="max-w-7xl mx-auto px-6 py-24 space-y-24">

        {/* HERO */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="text-center mt-16 max-w-3xl mx-auto"
        >
          <h1 className="text-3 xl lg:text-5xl font-semibold tracking-tighter bg-linear-to-t from-neutral-950 via-neutral-400 to-neutral-50 bg-clip-text text-transparent">
            {FAQ_HERO.title}
          </h1>
          <p className="mt-6 text-neutral-600 leading-relaxed">
            {FAQ_HERO.subtitle}
          </p>
        </motion.div>

        {/* MOBILE CATEGORY NAV */}
        <div className="lg:hidden">
        <button
            onClick={() => setShowCategories(!showCategories)}
            className="w-full flex justify-between items-center px-4 py-3 border border-neutral-300 rounded-xl text-neutral-700 font-medium"
        >
            Browse FAQ Categories
            <FiChevronDown
            className={`transition-transform ${
                showCategories ? "rotate-180" : ""
            }`}
            />
        </button>

        {showCategories && (
            <div className="mt-3 border border-neutral-200 rounded-xl overflow-hidden">
            {FAQ_CATEGORIES.map((cat) => (
                <a
                key={cat.id}
                href={`#${cat.id}`}
                onClick={() => setShowCategories(false)}
                className="block px-4 py-3 text-neutral-600 hover:bg-neutral-100 transition"
                >
                {cat.title}
                </a>
            ))}
            </div>
        )}
        </div>


        {/* DOCUMENTATION LAYOUT */}
        <div className="grid lg:grid-cols-[280px_1fr] gap-12">

          {/* SIDEBAR */}
          <aside className="hidden lg:block sticky top-24 h-fit space-y-4">
            <h3 className="text-sm font-semibold text-neutral-500 uppercase">
                Categories
            </h3>
            <ul className="space-y-2">
                {FAQ_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                    <a
                    href={`#${cat.id}`}
                    className="block px-3 py-2 rounded-lg text-neutral-600 hover:bg-neutral-100 transition"
                    >
                    {cat.title}
                    </a>
                </li>
                ))}
            </ul>
            </aside>

          {/* CONTENT */}
          <div className="space-y-20">
            {FAQ_CATEGORIES.map((category) => (
              <div key={category.id} id={category.id}>
                <h2 className="text-2xl font-semibold text-neutral-700 mb-8">
                  {category.title}
                </h2>

                <div className="space-y-4">
                  {category.faqs.map((faq, index) => {
                    const key = `${category.id}-${index}`;
                    const isOpen = active === key;

                    return (
                      <motion.div
                        key={key}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, ease: easeOut }}
                        className="border border-neutral-200 rounded-xl"
                      >
                        <button
                          onClick={() =>
                            setActive(isOpen ? null : key)
                          }
                          className="w-full flex justify-between items-center p-5 text-left"
                        >
                          <span className="font-medium text-neutral-700">
                            {faq.q}
                          </span>
                          <FiChevronDown
                            className={`transition-transform ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="px-5 pb-5 text-neutral-600 leading-relaxed">
                            {faq.a}
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

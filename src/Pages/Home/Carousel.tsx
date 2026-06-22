import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { images } from "../../constants";

export const Carousel = () => {
  const [[index, direction], setIndex] = useState<[number, number]>([0, 0]);

  const paginate = useCallback((newDirection: number) => {
    setIndex(([prev]) => [prev + newDirection, newDirection]);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => paginate(1), 3000);
    return () => clearInterval(timer);
  }, [paginate]);

  const imageIndex =
    ((index % images.length) + images.length) % images.length;

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? "-100%" : "100%",
      opacity: 0,
    }),
  };

  return (
    <div className=" relative w-full max-w-2xl md:max-w-4xl lg:max-w-6xl px-2 sm:px-4 mx-auto mb-16">
      {/* FIXED HEIGHT CONTAINER */}
      <div className="relative h-70 lg:h-[500px] overflow-hidden rounded-xl bg-black">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={imageIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "tween", ease: "easeInOut", duration: 0.5 },
              opacity: { duration: 0.3 },
            }}
            className="absolute inset-0"
          >
            <img
              src={images[imageIndex]}
              alt=""
              className="h-full w-full object-cover select-none"
            />
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <button
          onClick={() => paginate(-1)}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-black/50 text-white p-2 rounded-full"
        >
          ‹
        </button>

        <button
          onClick={() => paginate(1)}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-black/50 text-white p-2 rounded-full"
        >
          ›
        </button>

        {/* Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() =>
                setIndex([i, i > imageIndex ? 1 : -1])
              }
              className={`h-2 w-2 rounded-full ${
                i === imageIndex ? "bg-white" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
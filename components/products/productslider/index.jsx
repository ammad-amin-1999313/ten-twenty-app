"use client";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSwipeable } from "react-swipeable";

const images = [
  {
    url: "https://images.unsplash.com/photo-1745563115146-aec349b7cadf?q=80",
    text: "Client 1",
    Description: "Dubai, United Arab Emirates",
  },
  {
    url: "https://images.unsplash.com/flagged/photo-1557807846-8c74a112244a?q=80",
    text: "Client 2",
    Description: "Dubai, United Arab Emirates",
  },
  {
    url: "https://images.unsplash.com/photo-1747573285174-194401aa104a?q=80",
    text: "Client 3",
    Description: "Dubai, United Arab Emirates",
  },
];

const CircularSlider = () => {
  const [[index, direction], setIndex] = useState([0, 0]);

  const swipeTo = (dir) => {
    setIndex([(index + dir + images.length) % images.length, dir]);
  };

  const handlers = useSwipeable({
    onSwipedLeft: () => swipeTo(1),
    onSwipedRight: () => swipeTo(-1),
    preventDefaultTouchmoveEvent: true,
    trackMouse: true,
  });

  const current = images[index];
  const prev = images[(index - 1 + images.length) % images.length];
  const next = images[(index + 1) % images.length];
  const parts = current.text.split("\n");

  const imageVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 300 : -300,
      y: 100,
      opacity: 0,
      scale: 0.8,
      rotate: dir > 0 ? 20 : -20,
    }),
    center: {
      x: 0,
      y: 0,
      opacity: 1,
      scale: 1,
      rotate: 0,
      zIndex: 20,
    },
    exit: (dir) => ({
      x: dir > 0 ? -300 : 300,
      y: 100,
      opacity: 0,
      scale: 0.8,
      rotate: dir > 0 ? -20 : 20,
    }),
  };

  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen overflow-hidden"
      {...handlers}
    >
      <div className="relative w-full lg:w-[1000px] h-[550px] flex items-center justify-center">
        {/* Previous Image (left/11 o'clock) */}
        <motion.img
          key={`prev-${prev.url}`}
          src={prev.url}
          alt="Previous"
          initial={false}
          animate={{
            x: -300,
            y: 100,
            scale: 0.8,
            rotate: -15,
          }}
          transition={{ duration: 0.5 }}
          className="absolute md:w-64 md:h-96 object-cover rounded-xl z-10"
        />

        {/* Current Image (center/12 o'clock) */}
        <AnimatePresence custom={direction}>
          <motion.img
            key={current.url}
            src={current.url}
            custom={direction}
            variants={imageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 1 }}
            className="absolute md:w-72 md:h-[30rem] object-cover rounded-xl z-20 shadow-xl"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(e, { offset }) => {
              if (offset.x < -100) swipeTo(1);
              else if (offset.x > 100) swipeTo(-1);
            }}
          />
        </AnimatePresence>

        {/* Next Image (right/1 o'clock) */}
        <motion.img
          key={`next-${next.url}`}
          src={next.url}
          alt="Next"
          initial={false}
          animate={{
            x: 300,
            y: 100,
            scale: 0.8,
            rotate: 15,
          }}
          transition={{ duration: 1 }}
          className="absolute md:w-64 md:h-96 object-cover rounded-xl z-10"
        />
      </div>

      {/* Text Area */}
      {/* Text Area */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-[20px] items-center text-black text-center"
        >
          <div className="text-[36px] font-normal font-display">
            {current.text}
          </div>
          <div className="text-[24px] font-normal font-display">
            {current.Description}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default CircularSlider;

"use client";
import React, { useEffect, useRef, useState } from "react";
import Navbar from "../nav";
import HeroText from "./herotext";
import ImageBackground from "./imagebackground";
import ProgressBox from "./progressbar";

const images = [
  "/Maskgroup.svg",
  "/Maskgroup.svg",
  "/Maskgroup.svg",
  "/Maskgroup.svg",
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef(null);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    startProgress();
    return () => clearInterval(intervalRef.current);
  }, [current]);

  const startProgress = () => {
    setProgress(0);
    setAnimating(false);
    let time = 0;
    intervalRef.current = setInterval(() => {
      time += 100;
      const percent = (time / 5000) * 100;
      setProgress(percent);

      if (percent >= 100) {
        clearInterval(intervalRef.current);
        setAnimating(true);
        setTimeout(() => {
          setCurrent((prev) => (prev + 1) % images.length);
        }, 500); // animation delay
      }
    }, 100);
  };

  return (
    <div className="relative w-full min-h-screen bg-black overflow-hidden">
      <div className="absolute top-0 md:p-[10px] z-20 w-full">
        <Navbar />
      </div>
      <div className="absolute bg-black">
        {/* Animated background image */}
        <ImageBackground image={images[current]} animating={animating} />

        {/* Bottom Left Next Button with Border Progress */}
        <div className="absolute bottom-10 left-10 lg:pl-30 flex items-center gap-6">
          {/* Progress Box */}
          <ProgressBox
            image={images[(current + 1) % images.length]}
            progress={progress}
          />

          {/* Right section: current / total */}
          <div className="flex items-center text-white text-lg font-light">
            {String(current + 1).padStart(2, "0")}
            <div className="w-15 md:w-30 h-[1px] bg-white mx-3" />
            {String(images.length).padStart(2, "0")}
          </div>
        </div>

        {/* Hero text */}
        <HeroText />
      </div>
    </div>
  );
};

export default HeroSection;

"use client";
import Image from "next/image";
import React, { useState } from "react";
import Shape from "@/assets/shape.svg";
import { Menu, X } from "lucide-react";
import Hamburger from "@/assets/hamburger.svg";

const HeadData = ["About", "News", "Services", "Our Team", "Make Enquiry"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white w-full h-[80px] px-4 md:px-10 flex items-center justify-between relative">
      {/* Desktop Navigation */}
      <div className="hidden md:flex gap-5 lg:gap-[20px]">
        {HeadData.map((item, index) => (
          <div
            key={index}
            className="text-sm font-display cursor-pointer hover:text-gray-500"
          >
            {item}
          </div>
        ))}
      </div>

      {/* Mobile Layout */}
      <div className="flex w-full justify-between items-center md:hidden absolute top-0 left-0 px-4 h-[80px] z-20">
        {/* Contact Button on Left */}
        <button className="border-2 w-[140px] h-[36px] flex items-center justify-between px-4">
          <span className="font-display text-sm">Contact Us</span>
          <Image src={Shape} alt="shape" width={16} height={16} />
        </button>

        {/* Hamburger Menu on Right */}
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? (
            <X size={34} />
          ) : (
            <Image src={Hamburger} alt="menu" width={34} height={34} />
          )}
        </button>
      </div>

      {/* Contact Button for Desktop */}
      <div className="hidden md:block">
        <button className="border-2 w-[140px] h-[36px] flex items-center justify-between px-4">
          <span className="font-display text-sm">Contact Us</span>
          <Image src={Shape} alt="shape" width={16} height={16} />
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isOpen && (
        <div className="absolute top-[80px] left-0 w-full bg-white shadow-md flex flex-col items-start px-4 pt-4 pb-6 md:hidden z-10">
          {HeadData.map((item, index) => (
            <div
              key={index}
              className="text-sm font-display py-2 w-full border-b cursor-pointer"
            >
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Navbar;

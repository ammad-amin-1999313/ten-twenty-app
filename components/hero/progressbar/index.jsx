import Image from "next/image";
import React from "react";

const ProgressBox = ({ image, progress }) => {
  return (
    <div className="relative w-[138px] h-[138px] group p-[23px] border-2 border-gray-500 overflow-hidden">
      <Image
        src={image}
        alt="next"
        fill
        className="object-cover z-0 p-[23px]"
      />

      {/* Top */}
      <div
        className="absolute top-0 left-0 h-[7px] bg-white z-10 transition-all duration-100"
        style={{ width: `${Math.min(progress, 25) * 4}%` }}
      />
      {/* Right */}
      <div
        className="absolute top-0 right-0 w-[7px] bg-white z-10 transition-all duration-100"
        style={{
          height: `${progress > 25 ? Math.min((progress - 25) * 4, 100) : 0}%`,
        }}
      />
      {/* Bottom */}
      <div
        className="absolute bottom-0 right-0 h-[7px] bg-white z-10 transition-all duration-100"
        style={{
          width: `${progress > 50 ? Math.min((progress - 50) * 4, 100) : 0}%`,
        }}
      />
      {/* Left */}
      <div
        className="absolute bottom-0 left-0 w-[7px] bg-white z-10 transition-all duration-100"
        style={{
          height: `${progress > 75 ? Math.min((progress - 75) * 4, 100) : 0}%`,
        }}
      />

      <div className="w-full h-full text-white flex items-center justify-center z-20 relative">
        <div className="text-xs">Next</div>
      </div>
    </div>
  );
};

export default ProgressBox;

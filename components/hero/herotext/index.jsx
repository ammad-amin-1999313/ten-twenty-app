import React from "react";

const HeroText = () => {
  return (
    <div className="absolute top-[-60px] left-0 bottom-0 right-0 flex flex-col justify-center pl-[25px] lg:pl-38">
      <p className="text-red text-white font-normal mb-[15px] lg:mb-[24px] font-display text-textwhite">
        Welcome To TenTwenty Farms
      </p>
      <div className="flex flex-col gap-2 text-white">
        <h1 className="text-5xl font-normal font-display text-textwhite">
          From Our Farms
        </h1>
        <h1 className="text-5xl font-normal font-display text-textwhite">
          To Your Hands
        </h1>
      </div>
    </div>
  );
};

export default HeroText;

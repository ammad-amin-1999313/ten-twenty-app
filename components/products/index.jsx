import React from "react";
import ProductSlider from "./productslider";

const QualityProduct = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center pt-[70px] lg:pt-[150px] justify-center">
      {/* context */}
      <div className="flex flex-col items-center gap-[30px] px-4 max-w-3xl text-center">
        <h1 className="text-[30px] lg:text-5xl font-normal text-black font-display">
          Quality Products
        </h1>
        <p className="lg:text-[24px] font-display font-normal">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </p>
      </div>
      {/* slider */}
      <div>
        <ProductSlider />
      </div>
    </div>
  );
};

export default QualityProduct;

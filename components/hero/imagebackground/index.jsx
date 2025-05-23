import classNames from "classnames";
import React from "react";

const ImageBackground = ({ image, animating }) => {
  return (
    <div className="relative w-screen h-screen overflow-hidden z-0">
      <div
        className={classNames(
          "absolute inset-0 bg-cover bg-center origin-center transition-transform duration-700 ease-in-out",
          animating ? "scale-y-0 opacity-0" : "scale-y-100 opacity-100"
        )}
        style={{ backgroundImage: `url(${image})` }}
      ></div>
    </div>
  );
};

export default ImageBackground;

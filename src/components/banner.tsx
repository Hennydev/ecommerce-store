import React from "react";

type BannerProps = {
  onClose: () => void;
};

const Banner = ({ onClose }: BannerProps) => {
  return (
    <div className="relative w-full bg-amber-50/50 py-4 px-4">
      {/* Content */}
      <div className="flex flex-col md:w-full w-[95%] md:flex-row items-center  justify-start md:justify-center gap-3 md:gap-6 text-center">
        <h1 className="text-xs md:text-base font-semibold text-gray-800">
          Shop our new arrivals from established brands
        </h1>

        <button className="py-1 md:py-2 md:px-6 px-3 text-xs md:text-sm rounded-lg bg-pink-500 text-white transition-colors hover:bg-[#383838]">
          Shop Now
        </button>
      </div>

      {/* Close Button */}
      <div
        onClick={onClose}
        className="absolute top-4 right-3 md:top-4 md:right-6 cursor-pointer"
      >
        <img src="/asset/close.svg" alt="close button" className="w-4 h-4" />
      </div>
    </div>
  );
};

export default Banner;

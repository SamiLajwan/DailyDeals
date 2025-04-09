import React from "react";
import hero from "../assets/model.jpg";

const Hero = () => {
    return (
        <div className="flex flex-col md:!flex-row border border-gray-400">
            {/* Left Side of Hero Section */}
            <div className="w-full md:!w-1/2 flex items-center justify-center py-10 sm:py-0">
                <div className="text-[#414141] flex flex-col items-start justify-center px-6">
                    <div className="flex items-center gap-2">
                        <p className="w-8 h-[2px] md:w-11 bg-[#414141]"></p>
                        <p className="font-medium text-sm md:text-base">OUR BESTSELLER</p>
                    </div>
                    <h1 className="prata-regular text-3xl leading-relaxed sm:py-3 lg:text-5xl">
                        Latest Arrivals
                    </h1>
                    <div className="flex items-center gap-2">
                        <p className="font-semibold text-sm md:text-base">SHOP NOW</p>
                        <p className="w-8 h-[1px] md:w-11 bg-[#414141]"></p>
                    </div>
                </div>
            </div>

            {/* Right Side of Hero Section */}
            <img src={hero} alt="heroimg" className="w-full md:!w-1/2" />
        </div>
    );
};

export default Hero;

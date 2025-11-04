import React from "react";

const Hero = (props) => {
  return (
    <div className=" flex flex-col items-center lg:flex-row lg:justify-between my-14 lg:gap-x-4 gap-y-12">
      <div className="w-[100%]     lg:w-[48%] flex flex-col lg:justify-center  gap-y-6 px-4">
        <p className=" text-[#1F2937] font-black text-2xl sm:text-5xl lg:text-3xl text-center lg:text-start uppercase leading-tight">
          {props.title}
        </p>
        <p className="text-gray-700 font-sans">{props.description}</p>
        <div className="flex gap-x-4 lg:justify-start justify-center">
          <button className="bg-[#EC4899] hover:bg-[#F472B6] cursor-pointer rounded-lg border text-white uppercase text-lg py-2 px-3">
            Get started
          </button>
          <button className="hover:bg-[#EC4899] cursor-pointer rounded-lg border-2 border-[#EC4899] hover:text-white text-[#EC4899] uppercase text-lg py-2 px-3">
            Read more
          </button>
        </div>
      </div>
      <div className="lg:w-[48%] w-[80%]">
        <img src={props.img} alt="" />
      </div>
    </div>
  );
};

export default Hero;

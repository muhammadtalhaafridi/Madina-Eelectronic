import React from "react";

const AboutIntro = (props) => {
  return (
    <div className="flex lg:flex-row flex-col items-center gap-y-12 mt-16">
      <div className="flex flex-col gap-y-6 w-full lg:w-[48%] justify-center">
        <h1 className="font-medium text-4xl text-[#1C3D5A]">{props.title}</h1>
        <p className="text-gray-600 text-lg">{props.description}</p>
      </div>
      <div className="  lg:w-[52%] flex  lg:justify-end">
        <img src={props.img} alt="" className="w-[250px] rounded-full " />
      </div>
    </div>
  );
};

export default AboutIntro;

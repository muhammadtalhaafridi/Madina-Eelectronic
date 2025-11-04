import React from "react";
import teamImage from "../assets/team.JPEG";
const TeamsCard = (props) => {
  return (
    <div>
      <div className="h-[350px] w-[380px]  md:w-full  pb-5  shadow-lg shadow-gray-500 hover:scale-90 transition-all duration-500 cursor-pointer rounded-lg overflow-hidden bg-white">
        <img src={props.image} alt="" className="h-[80%] w-full " />
        <h1 className="font-bold text-lg text-black text-center pt-4">
          {props.name}
        </h1>
        <p className="font-bold text-lg text-black text-center ">
          {props.skill}
        </p>
      </div>
    </div>
  );
};

export default TeamsCard;

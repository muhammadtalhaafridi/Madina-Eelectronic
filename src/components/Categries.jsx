import React from "react";

const Categries = (props) => {
  return (
    <div>
      <div className="relative group  hover:border-4 shadow-[#30303082] shadow-lg hover:border-gray-400 h-[300px] rounded-lg overflow-hidden hover:scale-110 transition-all ease-in-out duration-300 cursor-pointer ">
        <img src={props.image} alt="" className="h-full w-full " />

        <div className=" absolute top-0 left-0 flex justify-center items-end w-full h-full hover:bg-[#30303082]">
          <h1 className="text-2xl font-semibold text-white pb-3">
            {props.name}
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Categries;

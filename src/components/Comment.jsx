import React from "react";
import { Star } from "lucide-react";
const Comment = (props) => {
  return (
    <div>
      <div className="flex flex-col gap-y-4 bg-[#82828338] rounded-lg items-center px-4 py-4  ">
        <h1 className="font-medium uppercase text-lg  ">{props.name}</h1>
        <p className="text-xl italic leading-7 text-center text-gray-700">
          {props.Comment}
          <div className="flex gap-x-4  justify-center mt-4">
            <Star size={17} className="fill-amber-500  text-amber-500  " />
            <Star size={17} className="fill-amber-500  text-amber-500  " />
            <Star size={17} className="fill-amber-500  text-amber-500  " />
            <Star size={17} className="fill-amber-500  text-amber-500  " />
            <Star size={17} className="fill-amber-500  text-amber-500  " />
          </div>
        </p>
      </div>
    </div>
  );
};

export default Comment;

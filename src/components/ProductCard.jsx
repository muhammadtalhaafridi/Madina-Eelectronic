import React from "react";

const ProductCard = (props) => {
  return (
    <div>
      <div className="  w-[380px] md:w-full rounded-xl shadow-xl shadow-[#F2F2F2] overflow-hidden cursor-pointer group ">
        <div className="flex flex-col  ">
          <img src={props.image} alt="" className="w-full  h-[280px]" />
          <div className="flex flex-col px-6 gap-y-4  group-hover:bg-[#F2F2F2] pt-6">
            <h1 className="text-xl text-start font-medium">{props.title}</h1>
            <p className="text-gray-600 text-[15px] leading-6  text-start">
              {props.description}
            </p>
            <div className="flex justify-between pb-3">
              <p className="text-xl font-bold">PKR:{props.price}</p>
              <p className="text-amber-500 text-[16px]">{props.review}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

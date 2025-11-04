import React from "react";

const Footer = () => {
  return (
    <div className="bg-gradient-to-t from-[#22425E] to-[#8899AF]">
      <div className=" grid md:grid-cols-2 grid-cols-1 lg:grid-cols-3 mx-auto gap-8 p-8 ">
        <div className="sm:pr-4">
          <h1 className="font-medium text-2xl text-[#EE9E5F] pb-4">
            Madina Electronics
          </h1>
          <p className="leading-6 text-white">
            Madina Electronics offers top-quality electronics and kitchen
            appliances. Founded by Muhammad Gul Muhammadi, we are committed to
            delivering the latest tech and innovative products.
          </p>
        </div>
        <div className="mx-10">
          <h1 className="font-medium text-2xl text-[#EE9E5F]">Quick Links</h1>
          <ul className="mt-2 flex flex-col gap-y-2">
            <li className="list-disc hover:scale-105 transition-all  text-lg duration-300 text-white  hover:text-[#1D4ED8]">
              <a href="">Home</a>
            </li>
            <li className="list-disc hover:scale-105 transition-all text-lg duration-300 text-white  hover:text-[#1D4ED8]">
              <a href="">About</a>
            </li>
            <li className="list-disc hover:scale-105 transition-all text-lg duration-300 text-white  hover:text-[#1D4ED8]">
              <a href="">Products</a>
            </li>
            <li className="list-disc hover:scale-105 transition-all text-lg duration-300 text-white  hover:text-[##1D4ED8]">
              <a href="">Contact</a>
            </li>
          </ul>
        </div>
        <div className=" text-white ">
          <h1 className="font-medium text-xl pb-6">Follow us</h1>
          <div className="mb-4 text-sm">
            <span>+923359353533 +923129100366</span>
            <p>muhammadgul@madinaelectronicsshop.com</p>
          </div>
          <div className="text-sm pl-8">
            <p>
              Address: Khalid shopping plaza shop no 5 block A karkhano market
              industrial area jamrud road peshawar
            </p>
          </div>
        </div>
      </div>
      <div className="flex justify-center text-white opacity-60 text-sm w-full pb-8 ">
        <p>© 2025 Muhammad Gul Muhammadi. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;

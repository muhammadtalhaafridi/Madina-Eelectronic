import React from "react";

const Form = () => {
  return (
    <div>
      <div className=" flex justify-center flex-col items-center bg-gradient-to-r from-[#23405A] via-[#F0A061] mt-12 to-[#23405A]  w-full">
        <h1 className="mt-12 text-center text-4xl text-white font-black">
          Get in Touch
        </h1>
        <form className="bg-[#1F2937] w-[370px] sm:w-[450px] md:w-[480px]  lg:w-[580px]  p-6 mt-8 mb-12 rounded-lg ">
          <div className="flex flex-col  gap-y-4">
            <div className="flex flex-col gap-y-2">
              <label className="text-white text-lg font-medium">Name</label>
              <input
                type="name"
                name=""
                id="name"
                placeholder=" Your Name"
                className="w-full bg-white  h-[60px] rounded-lg   p-4"
              />
            </div>
            <div className="flex flex-col gap-y-2">
              <label className="text-white text-lg font-medium">Email</label>
              <input
                type="email"
                name=""
                id="email"
                placeholder=" Your Email"
                className="w-full bg-white  h-[60px] rounded-lg   p-4"
              />
            </div>
            <div className="flex flex-col gap-y-2">
              <label className="text-white text-lg font-medium">Subject</label>
              <input
                type="subject"
                name=""
                id="email"
                placeholder="Subject"
                className="w-full bg-white  h-[60px] rounded-lg   p-4"
              />
            </div>
            <div className="flex flex-col gap-y-2">
              <label className="text-white text-lg font-medium">Message</label>
              <input
                type="message"
                name=""
                id="meassage"
                placeholder=" Your Message"
                className="w-full bg-white  h-[80px] rounded-lg   p-4"
              />
            </div>
            <div className="text-white">
              <button className="w-full bg-[#1F3F5A]  h-[50px] rounded-lg text-lg font-semibold  text-center transform:none hover:scale-105 transition-all ease-in-out duration-300  hover:bg-[#1D4ED8]">
                Send Message
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Form;

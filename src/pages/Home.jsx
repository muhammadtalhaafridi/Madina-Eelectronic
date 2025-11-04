import React, { useEffect, useState } from "react";
import Hero from "../components/Hero";
import homeImage from "../assets/home.JPEG";
import shopImage from "../assets/shop.JPEG";
import AboutIntro from "../components/AboutIntro";
import ProductCard from "../components/ProductCard";
import { allProducts } from "../constants/products";
import ownerImage from "../assets/Owner.JPEG";
import { allComments } from "../constants/allComments";
import Comment from "../components/Comment";
import { allCategries } from "../constants/allCategries";
import Categries from "../components/Categries";
import TeamsCard from "../components/TeamsCard";
import { allTeam } from "../constants/allTeam";
import Form from "../components/Form";
import Footer from "../components/Footer";
const Home = () => {
  return (
    <div>
      <Hero
        title="welcome to Madina Electronics & Crockery"
        description="Dimension of reality that makes change possible and understandable. An indefinite and homogeneous environment in which natural events and human existence take place."
        img={homeImage}
      />
      <img src={shopImage} alt="" className=" h-[35vh] sm:h-[55vh] w-full" />
      <div className="mt-11 mb-8 ">
        <h1 className="font-medium text-2xl md:text-4xl text-[#1C3D5A] text-center">
          Our Best Selling Products
        </h1>
        <div className="place-items-center grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 w-full">
          {allProducts.map((item) => (
            <ProductCard
              image={item.image}
              title={item.title}
              description={item.description}
              price={item.price}
              review={item.review}
            />
          ))}
        </div>
        <div className="flex justify-center lg:justify-end mt-8 ">
          <button className="bg-[#EC4899] hover:bg-[#F472B6] cursor-pointer  rounded-lg border text-white uppercase  py-2 px-3">
            Learn More
          </button>
        </div>
      </div>
      <AboutIntro
        title="About Me"
        description=" Welcome to Madina Electronics, your one-stop shop for all things
                electronics and cooking. Founded by Muhammad Gul Muhammadi, a
                passionate expert in both the tech and culinary fields, Madina
                Electronics offers a wide range of high-quality electronic products
                and kitchen appliances. With a commitment to providing the best
                service and the most reliable products, we strive to enhance your
                daily life with the latest innovations."
        img={ownerImage}
      />
      <div className="flex justify-center  mt-20 mb-8">
        <h1 className="font-black  text-3xl uppercase">
          What Client Are Saying
        </h1>
      </div>
      <div className="place-content-center grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-8 gap-x-6  mt-12 mb-16">
        {allComments.map((item) => (
          <Comment name={item.name} Comment={item.Comment} />
        ))}
      </div>
      <div className="mt-12">
        <h1 className="font-bold text-4xl lg:text-5xl text-black text-center">
          Our Categories
        </h1>
        <div className="mt-12   grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          {allCategries.map((item) => (
            <Categries image={item.Image} name={item.name} />
          ))}
        </div>
      </div>

      {/* *********Owner******* */}
      <div className="mt-14 ">
        <h1 className="font-medium text-2xl text-center md:text-start md:text-3xl text-[#1C3D5A]">
          Meet Our Experienced Team
        </h1>
        <div className="mt-8 grid place-content-center sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6  ">
          {allTeam.map((item) => (
            <TeamsCard image={item.image} name={item.name} skill={item.skill} />
          ))}
        </div>
      </div>

      {/* *********form********** */}
      <div>
        <Form />
      </div>
      {/* *************Footer****** */}
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default Home;

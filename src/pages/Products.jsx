import React from "react";
import Hero from "../components/Hero";
import productImage from "../assets/product.JPEG";
import { allProducts } from "../constants/products";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
const Products = () => {
  return (
    <div>
      <Hero
        title="Our Products"
        description="At Madina Electronic, we bring you the finest selection of cutting-edge electronics and home appliances to enhance your lifestyle. From powerful smartphones and wireless headphones to home entertainment systems and smart appliances, we have something for everyone. Whether you're a tech enthusiast or someone looking to upgrade their home with the latest gadgets, we source only the best products so you can shop with confidence."
        img={productImage}
      />
      <div className="mt-16 mb-8">
        <h1 className="font-medium text-2xl md:text-4xl text-[#1C3D5A] text-center">
          Our Best Selling Products
        </h1>
        <div className="grid grid-cols-1 justify-center mx-auto max-w-[1250px] md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 w-full">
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
        <div className="flex justify-center my-12 ">
          <button className="bg-[#1F3F5A] hover:bg-[#F4A261] cursor-pointer  rounded-lg border text-white uppercase text-sm py-3 px-5 font-bold transition-all duration-200">
            More product
          </button>
        </div>
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default Products;

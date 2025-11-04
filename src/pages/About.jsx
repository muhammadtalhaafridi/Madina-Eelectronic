import React from "react";
import Hero from "../components/Hero";
import aboutImage from "../assets/about.webp";
import AboutIntro from "../components/AboutIntro";
import ownerImage from "../assets/Owner.JPEG";
import { allTeam } from "../constants/allTeam";
import TeamsCard from "../components/TeamsCard";
import Footer from "../components/Footer";
const About = () => {
  return (
    <div>
      <Hero
        title="About"
        description="At Madina Electronic, we are dedicated to providing top-quality electronics and innovative home appliances that simplify your life. Whether you're looking for cutting-edge smart devices, home entertainment solutions, or everyday essentials, we have a wide range of products to meet your needs."
        img={aboutImage}
      />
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
      <div className="my-14">
        <h1 className="font-medium text-2xl md:text-3xl text-[#1C3D5A]">
          Meet Our Experienced Team
          <div className="mt-8 grid mx-auto grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:mx-auto">
            {allTeam.map((item) => (
              <TeamsCard
                image={item.image}
                name={item.name}
                skill={item.skill}
              />
            ))}
          </div>
        </h1>
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default About;

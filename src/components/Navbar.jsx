import React from "react";

import { NavLink } from "react-router-dom";
const Navbar = () => {
  return (
    <div>
      <div className="flex justify-between items-center  ">
        <div>
          <h1 className="font-black text-xl uppercase">Madina Electronic</h1>
        </div>

        <div className=" hidden md:flex gap-x-12">
          <NavLink
            to={"/"}
            className={({ isActive }) =>
              ` font-sans text-xl  hover:text-amber-700 ${
                isActive ? "text-amber-700 pt-2 " : ""
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `font-sans text-xl hover:text-amber-700 ${
                isActive ? "text-amber-700  " : ""
              }`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/products"
            className={({ isActive }) =>
              `font-sans text-xl  ${isActive ? "text-amber-700  " : ""}`
            }
          >
            Products
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              ` font-sans text-xl hover:text-amber-700 ${
                isActive ? "text-amber-700  " : ""
              }`
            }
          >
            Contact
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Navbar;

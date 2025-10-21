import React from "react";
import { Link } from "react-router-dom";
import { FaLinkedinIn, FaBehance, FaTwitter } from "react-icons/fa";
import photo from "../assets/imgB/photo.png";
import logo1 from "../assets/imgB/logo1.png";
import logo2 from "../assets/imgB/logo2.png";
import logo3 from "../assets/imgB/logo3.png";
import logo4 from "../assets/imgB/logo4.png";
import logo5 from "../assets/imgB/logo5.png";

const MyPageB = () => {
  return (
    <div className="w-full min-h-screen bg-black flex flex-col">
      {/* Navbar */}
      <div className="container mx-auto bg-[#1B1B1B] flex justify-start items-center py-8 rounded-b-xl">
        <div
          className="ml-25 flex gap-30 text-[#9C9C9C] text-lg"
          style={{ fontFamily: "IBM Plex Mono" }}
        >
          <Link to="/">
            <button className="hover:text-[#01D5A2] transition duration-400">
              Home
            </button>
          </Link>
          <h1 className="hover:text-[#01D5A2] transition duration-400">
            Case Studies
          </h1>
          <h1 className="hover:text-[#01D5A2] transition duration-400">
            Testimonials
          </h1>
          <h1 className="hover:text-[#01D5A2] transition duration-400">
            Recent Work
          </h1>
          <h1 className="hover:text-[#01D5A2] transition duration-400">
            Get In Touch
          </h1>
        </div>

        <div className="flex gap-10 ml-30 mr-25 text-[#9C9C9C] text-2xl">
          <FaBehance className="hover:text-[#01D5A2] transition duration-400" />
          <FaLinkedinIn className="hover:text-[#01D5A2] transition duration-400" />
          <FaTwitter className="hover:text-[#01D5A2] transition duration-400" />
        </div>
      </div>

      {/* Main Section */}
      <div className="flex ml-75 mt-30">
        <div className="w-140 h-40 flex-col mt-20">
          <h1
            className="text-white text-5xl flex font-extrabold"
            style={{ fontFamily: "Raleway" }}
          >
            KITTIPONG JANTHANA
          </h1>
          <h1
            className="text-[#9C9C9C] mt-5"
            style={{ fontFamily: "IBM Plex Mono" }}
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi,
            tempore quasi ut eius, totam modi ab itaque fuga repudiandae dicta
            consectetur et beatae quas suscipit autem libero illum quae nam
            explicabo eveniet ipsum dignissimos amet? Ipsa quos dolor commodi.
            Error animi distinctio ea ullam? Minus cupiditate odit fugit nam ea.
          </h1>
          <button
            className="shadow-[0_0_15px_#3F8E00] hover:shadow-[0_0_10px_#45A000] flex text-xl border-2 border-[#3F8E00] px-21 py-5 rounded-sm font-semibold bg-[#3F8E00] hover:bg-white text-white hover:text-[#01D5A2] transition duration-300 mt-10"
            style={{ fontFamily: "IBM Plex Mono" }}
          >
            Let's get started &gt;
          </button>
        </div>

        <div className="ml-70">
          <img src={photo} alt="photo" className="w-110 h-110" />
        </div>
      </div>

      {/* Brand Section */}
      <div className="ml-75">
        <h1
          className="text-white mt-25"
          style={{ fontFamily: "IBM Plex Mono" }}
        >
          Worked with
        </h1>
      </div>

      <div className="flex gap-30 ml-75 mt-6 w-50 h-18">
        <img src={logo1} alt="logo1" />
        <img src={logo2} alt="logo2" />
        <img src={logo3} alt="logo3" />
        <img src={logo4} alt="logo4" />
        <img src={logo5} alt="logo5" />
      </div>
    </div>
  );
};

export default MyPageB;

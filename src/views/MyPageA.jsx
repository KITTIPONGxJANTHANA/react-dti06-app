import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/imgA/logo.png";
import profile from "../assets/imgA/profile.png";
import { FaGithub } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { AiFillTwitterCircle } from "react-icons/ai";
import { FaLinkedin } from "react-icons/fa";
import { RiFacebookBoxFill } from "react-icons/ri";

const MyPageA = () => {
  return (
    <div
      style={{ fontFamily: "Monomaniac One" }}
      className="w-full min-h-screen flex flex-col items-center bg-black"
    >
      {/* Navbar */}
      <div className="w-10/12 mx-auto flex mt-15 items-center">
        <div className="flex-1 flex gap-10 text-2xl">
          <button className="text-white hover:text-[#01D5A2] transition duration-400">
            Portfolio
          </button>
          <button className="text-white hover:text-[#01D5A2] transition duration-400">
            About Me
          </button>
          <button className="text-white hover:text-[#01D5A2] transition duration-400">
            Get In Touch
          </button>
        </div>

        <div className="ml-50 flex-1 flex gap-10 text-2xl justify-center">
          <Link to="/">
            <img src={logo} alt="logo" />
          </Link>
        </div>

        <div className="text-white flex gap-10 text-4xl justify-end">
          <FaGithub className="hover:text-[#01D5A2] transition duration-400" />
          <FaInstagram className="hover:text-[#01D5A2] transition duration-400" />
          <AiFillTwitterCircle className="hover:text-[#01D5A2] transition duration-400" />
          <FaLinkedin className="hover:text-[#01D5A2] transition duration-400" />
          <RiFacebookBoxFill className="hover:text-[#01D5A2] transition duration-400" />
        </div>
      </div>

      {/* Main Content */}
      <div className="text-center mt-40">
        <h1 className="text-white text-4xl">KITTIPONG JANTHANA</h1>
        <h1 className="text-[#01D5A2] text-4xl mt-5">
          Freelance Web Developer
        </h1>
        <h1 className="text-white text-4xl mt-5">Based In THAILAND</h1>
      </div>

      {/* Profile Image */}
      <div className="mt-10 flex justify-center">
        <img
          src={profile}
          alt="profile"
          className="border-2 border-[#01D5A2] rounded-full p-3"
        />
      </div>
    </div>
  );
};

export default MyPageA;

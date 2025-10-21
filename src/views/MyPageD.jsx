import React from "react";
import { Link } from "react-router-dom";
import bg1 from "../assets/imgD/bg1.png";
import bg2 from "../assets/imgD/bg2.png";
import bg3 from "../assets/imgD/bg3.png";
import brand from "../assets/imgD/brand.png";
import bg from "../assets/imgD/bg.png";
import bun1 from "../assets/imgD/bun1.png";
import bun2 from "../assets/imgD/bun2.png";
import bun3 from "../assets/imgD/bun3.png";
import bun4 from "../assets/imgD/bun4.png";
import bun5 from "../assets/imgD/bun5.png";
import bun6 from "../assets/imgD/bun6.png";
import offer from "../assets/imgD/offer.png";
import dessert1 from "../assets/imgD/dessert1.png";
import dessert2 from "../assets/imgD/dessert2.png";
import dessert3 from "../assets/imgD/dessert3.png";
import dessert4 from "../assets/imgD/dessert4.png";
import dessert5 from "../assets/imgD/dessert5.png";
import dessert6 from "../assets/imgD/dessert6.png";
import dessert01 from "../assets/imgD/dessert01.png";
import dessert02 from "../assets/imgD/dessert02.png";
import dessert03 from "../assets/imgD/dessert03.png";
import dessert001 from "../assets/imgD/dessert001.png";
import dessert002 from "../assets/imgD/dessert002.png";
import { FaFacebook } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { AiFillInstagram } from "react-icons/ai";

const MyPageD = () => {
  return (
    <>
      {/* Header Section */}
      <div
        className="w-full h-[1250px] bg-cover bg-center flex flex-col"
        style={{ backgroundImage: `url(${bg1})` }}
      >
        <div className="flex ml-25 mt-10">
          <Link to="/">
            <img src={brand} alt="brand" className="w-[120px]" />
          </Link>
          <div
            className="flex items-center gap-10 text-white ml-50 text-2xl font-semibold"
            style={{ fontFamily: "Poppins" }}
          >
            <button className="text-[#E9BD8C]">Home</button>
            <button className="hover:text-[#E9BD8C] transition duration-400">
              Blog
            </button>
            <button className="hover:text-[#E9BD8C] transition duration-400">
              Contact Us
            </button>
            <button className="hover:text-[#E9BD8C] transition duration-400">
              Service
            </button>
          </div>
        </div>

        <div className="flex-col ml-30 mt-60">
          <p
            className="text-[#E9BD8C] text-3xl font-medium"
            style={{ fontFamily: "Inter" }}
          >
            Delicious Cafe
          </p>
          <h1
            className="text-white text-8xl leading-tight"
            style={{ fontFamily: "Sansita Swashed" }}
          >
            Sweet Treats,
            <br />
            Perfect Eats
          </h1>
          <div className="flex mt-40 gap-10" style={{ fontFamily: "Inter" }}>
            <button className="text-white text-xl font-semibold bg-[#933C24] px-12 py-5 flex items-center justify-center rounded-lg hover:bg-[#E9BD8C] hover:text-[#933C24] transition duration-400">
              Shop Now
            </button>
            <button className="text-[#E9BD8C] flex justify-center items-center text-xl font-semibold hover:text-[#933C24] transition duration-400">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Top Products Section */}
      <div className="mt-50">
        <p
          className="flex justify-center items-center text-7xl font-semibold"
          style={{ fontFamily: "Sansita Swashed" }}
        >
          Top Products
        </p>

        {/* Product Row 1 */}
        <div className="ml-18 mt-30 flex">
          {[bun1, bun2, bun3].map((bun, index) => (
            <div key={index} className={`ml-${index === 0 ? "0" : "10"}`}>
              <div
                className="w-140 h-165 rounded-xl"
                style={{
                  backgroundImage: `url(${bg})`,
                  backgroundSize: "cover",
                }}
              >
                <img
                  src={bun}
                  alt="bun"
                  className="w-80 h-80 ml-37 mt-20 flex items-center justify-center"
                />
                <div
                  className="text-white font-semibold text-3xl ml-9 mt-20 flex gap-75"
                  style={{ fontFamily: "Inter" }}
                >
                  <p className="mt-2">40 Baht</p>
                  <span className="font-normal border-2 p-1 rounded-4xl px-5">
                    i
                  </span>
                </div>
                <div
                  className="text-white font-semibold text-3xl ml-9 mt-15 flex gap-55 mt-10"
                  style={{ fontFamily: "Inter" }}
                >
                  <h1>
                    Whole Grain <br /> Bread
                  </h1>
                  <button className="bg-[#933C24] px-4 py-2 flex items-center justify-center rounded-lg hover:bg-[#E9BD8C] hover:text-[#933C24] transition duration-400">
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Offer Section */}
      <div
        className="mt-50 w-full h-[700px] bg-cover bg-center flex flex-col items-center justify-center"
        style={{ backgroundImage: `url(${offer})` }}
      >
        <h2
          className="text-[#933C24] text-6xl font-semibold mb-10 tracking-widest leading-19"
          style={{ fontFamily: "Sansita Swashed" }}
        >
          20% Off Your <br />
          <span className="ml-5">First Order</span>
        </h2>
        <p
          className="text-[#5D5D5D] text-center text-2xl mt-5"
          style={{ fontFamily: "Inter" }}
        >
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. <br />
          Voluptatibus sed tempore distinctio, minima nihil incidunt amet soluta
          cupiditate magnam?
        </p>
        <button className="font-semibold text-2xl mt-23 bg-[#933C24] text-white px-8 py-4 rounded-xl hover:bg-[#E9BD8C] hover:text-[#933C24] transition duration-400">
          Learn More
        </button>
      </div>

      {/* Footer Section */}
      <div
        className="mt-50 w-full h-[1000px] bg-cover bg-center flex-col"
        style={{ backgroundImage: `url(${bg3})` }}
      >
        <div className="ml-30 flex justify-between">
          <img src={brand} alt="brand" className="w-[150px] pt-20" />
          <div
            className="flex justify-center items-center mt-12 pr-80 text-[#E9BD8D] gap-15"
            style={{ fontFamily: "Inter" }}
          >
            <button className="text-2xl font-semibold hover:text-[#933C24] transition duration-400">
              Follow us
            </button>
            <div className="flex gap-20 text-5xl">
              {[FaFacebook, FaPinterest, IoLogoWhatsapp, AiFillInstagram].map(
                (Icon, i) => (
                  <Icon
                    key={i}
                    className="hover:text-[#933C24] transition duration-400"
                  />
                )
              )}
            </div>
          </div>
        </div>

        <div className="ml-35 mr-35 h-[2px] bg-[#E9BD8D] opacity-100 mt-8"></div>

        <span
          className="flex justify-center items-center text-[#737373] text-3xl font-semibold mt-30"
          style={{ fontFamily: "Inter" }}
        >
          © 2025 Bake House. All rights reserved
        </span>
      </div>
    </>
  );
};

export default MyPageD;

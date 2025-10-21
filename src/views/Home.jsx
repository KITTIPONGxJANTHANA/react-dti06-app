import React from "react";
import { Link } from "react-router-dom";
import img1 from "../assets/imgA/img1.png";
import img2 from "../assets/imgA/img2.png";
import img3 from "../assets/imgA/img3.png";
import img4 from "../assets/imgA/img4.png";

const Home = () => {
  return (
    <div
      className="bg-[#91FFB2] min-h-screen flex flex-col justify-between"
      style={{ fontFamily: "Roboto Mono" }}
    >
      <div className="flex flex-row justify-center items-center flex-grow">
        <div className="flex py-20 flex-col">
          <div className="flex flex-col">
            <h1 className="text-5xl font-bold">My Web Design By</h1>
            <h1 className="text-5xl font-bold">React + TailwindCSS</h1>
          </div>

          <div className="mt-20 text-xl">
            Lorem ipsum dolor sit amet consectetur <br />
            adipisicing elit. Doloribus tempore <br />
            ab voluptas soluta odio esse, <br />
            voluptate eveniet libero exercitationem sunt?
          </div>

          <div className="mt-20">
            <button className="border-2 border-black px-5 py-2 rounded-full font-bold bg-black hover:bg-white text-white hover:text-black transition duration-300">
              Follow me
            </button>
          </div>

          <div className="mt-27 flex gap-10">
            <Link to="/mypagea">
              <img src={img1} alt="img1" />
            </Link>
            <Link to="/mypageb">
              <img src={img2} alt="img2" />
            </Link>
          </div>
        </div>

        <div className="flex gap-20 ml-20 items-center justify-center">
          <Link to="/mypagec">
            <img src={img3} alt="img3" />
          </Link>
          <Link to="/mypaged">
            <img src={img4} alt="img4" />
          </Link>
        </div>
      </div>

      <div className="text-[#333333] text-center text-xl py-3 bg-[#91FFB2]">
        <h1>(รูปและเนื้อหาทั้งหมดใช้เพื่อการศึกษาเท่านั้น)</h1>
        <h1>Created by Lnw Soda SAU</h1>
        <h1>Copyright © 2025</h1>
      </div>
    </div>
  );
};

export default Home;

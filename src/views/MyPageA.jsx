import hello from "../assets/imgA/img1.png";
import profiler from "../assets/imgA/img2.png";
import { FaGithub, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

const MyPageA = () => {
  return (
    <div
      className="w-full h-lvh bg-black text-white flex flex-col items-center justify-between py-10"
      style={{ fontFamily: "Monomaniac One" }}
    >
      {/* เมนู */}
      <div className="w-10/12 flex items-center justify-between">
        <div className="flex gap-10 text-sm ">
          <a href="#">
            Portfolio
          </a>
          <a href="#" >
            About Me
          </a>
          <a href="#" >
            Get In Touch
          </a>
        </div>

        {/* Hello */}
        <div className="flex justify-center">
          <img src={hello} alt="hello" className="w-20" />
        </div>

        {/* icon */}
        <div className="flex gap-5 text-lg">
          <FaGithub />
          <FaInstagram />
          <FaTwitter />
          <FaLinkedinIn />
        </div>
      </div>

      {}
      <div className="flex flex-col items-center mb-10 ml-15">
        <h1 className="text-4xl flex">Somrak Sudyodjing</h1>
        <h2 className="text-3xl text-[#00ffcc] mb-1">Freelance Web Developer</h2>
        <h3 className="text-2xl mb-6">Based In THAILAND</h3>

        {/* รูป */}
        <div className="relative w-65 h-65 rounded-full border-4 border-[#01D5A2] flex items-center justify-center">
          <img
            src={profiler}
            alt="profile"
            className="w-60 h-60 object-cover rounded-full"
          />
        </div>
      </div>
    </div>
  );
};

export default MyPageA;

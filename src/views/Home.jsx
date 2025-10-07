
import { Link } from "react-router-dom";  
import img1 from "../assets/imgH/img1.png";
import img2 from "../assets/imgH/img2.png";
import img3 from "../assets/imgH/img3.png";
import img4 from "../assets/imgH/img4.png";

const Home = () => {
  return (
    <>
      {/* พื้นหลัง */}
      <div
        className="min-h-screen bg-[#91FFB2]"
        style={{ fontFamily: "Roboto Mono" }}
      >
        <div className="w-8/12 mx-auto flex justify-between">
          <div className="flex flex-col mt-10">
            <div>
              <h1 className="text-3xl font-bold text-black">My Web Design by</h1>
              <h1 className="text-3xl font-bold text-black">React + TailwindCSS</h1>
            </div>

            <div className="mt-10">
              <span>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit
                ducimus explicabo corrupti exercitationem numquam molestias,
                quod, itaque inventore sunt, laborum quaerat ipsam molestiae eum
                nulla dolores quasi vel dolore necessitatibus.
              </span>
            </div>

            <div className="mt-7">
              <a
                href="https://github.com/KITTIPONGxJANTHANA"
                className="bg-black text-white rounded-2xl py-2 px-6 border-2 hover:bg-gray-900 inline-block"
              >
                Follow Me
              </a>
            </div>

            <div className="mt-10 flex space-x-5">
              <Link to="/MyPageA">
                <img src={img1} alt="img1" className="w-[250px] h-auto" />
              </Link>
              <Link to="/MyPageB">
                <img src={img2} alt="img2" className="w-[250px] h-auto" />
              </Link>
            </div>
          </div>

          {/* รูปขวา */}
          <div className="flex gap-5 mt-10">
            <Link to="/MyPageC">
              <img src={img3} alt="img3" className="w-[500px] h-auto" />
            </Link>
            
            <Link to="/MyPageD">
              <img src={img4} alt="img4" className="w-[300px] h-auto" />
            </Link>

          </div>
        </div>

        {/* ล่าง */}
        <div className="w-8/12 text-center text-xs py-2 mx-auto">
          <p>(รูปและเนื้อหาทั้งหมดใช้เพื่อการศึกษาเท่านั้น)</p>
          <p>Created by NinniN SAU</p>
          <p>Copyright © 2025 WoW WoW WoW</p>
        </div>
      </div>
    </>
  );
};

export default Home;

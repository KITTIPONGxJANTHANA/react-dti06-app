import React from "react";
import { Link } from "react-router-dom";
import { BsExclamationTriangleFill } from "react-icons/bs";

const NotFound = () => {
  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-center text-white px-6">
        <div className="animate-bounce">
          <BsExclamationTriangleFill className="text-yellow-400 text-[120px] drop-shadow-[0_0_25px_#facc15]" />
        </div>

        <h1 className="text-5xl font-extrabold mt-6 tracking-wide">
          404 — ไม่พบหน้าที่คุณต้องการ
        </h1>
        <p className="text-gray-400 text-lg mt-3">
          ดูเหมือนว่าหน้านี้จะไม่มีอยู่จริง หรืออาจถูกย้ายไปแล้ว
        </p>

        <Link to="/">
          <button className="mt-10 px-8 py-3 text-lg font-semibold rounded-xl bg-yellow-400 hover:bg-yellow-500 text-black shadow-[0_0_20px_#facc15] hover:shadow-[0_0_30px_#fde047] transition duration-300">
            ⬅️ กลับหน้าแรก
          </button>
        </Link>
      </div>
    </>
  );
};

export default NotFound;

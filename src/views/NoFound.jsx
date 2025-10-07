import React from 'react'
import { MdError } from 'react-icons/md'
import { Link } from 'react-router-dom'

const NoFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
      <MdError className="text-red-500 text-6xl mb-4" />
      <h1 className="text-5xl font-bold text-red-600 mb-2">404</h1>
      <h2 className="text-xl text-gray-800 mb-2">ไม่พบหน้าที่ต้องการ</h2>
      <p className="text-gray-600 mb-4">
        หน้านี้ไม่มีอยู่ในระบบ หรืออาจถูกย้ายไปแล้ว
      </p>
      <Link to="/" className="text-red-500 underline hover:text-red-700">
        กลับสู่หน้าแรก
      </Link>
    </div>
  )
}

export default NoFound

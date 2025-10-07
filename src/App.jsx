import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './views/Home'
import MyPageA from './views/MyPageA'
import MyPageB from './views/MyPageB'
import MyPageC from './views/MyPageC'
import MyPageD from './views/MyPageD'
import NoFound from './views/NoFound'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/MyPageA' element={<MyPageA />} />
        <Route path='/MyPageB' element={<MyPageB />} />
        <Route path='/MyPageC' element={<MyPageC />} />
        <Route path='/MyPageD' element={<MyPageD />} />
        <Route path='*' element={<NoFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

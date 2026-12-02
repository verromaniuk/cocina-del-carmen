import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Hero from "./components/hero.jsx"
import Navbar from "./components/navbar.jsx"
import Blog from "./components/blog.jsx"
import Contact from "./components/contact.jsx"

export default function App() {


  return (
    <BrowserRouter>
    
        <Navbar />

        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

    </BrowserRouter>
  )
}
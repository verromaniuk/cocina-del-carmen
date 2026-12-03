'use client';

import { useState } from "react";
import Link from "next/link";


export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)


  
  return (
    <nav>
    <div className="w-screen h-[60px] sticky inset-x-0 top-0 flex items-center justify-between 
                    bg-white drop-shadow-lg px-2">
      <Link href="/" className="relative z-[2]">
      Cocina del Carmen
      </Link>
      <div className="relative z-[2] flex justify-between gap-4" id="menu-buttons">
        <Link href="/contact" className="relative z-[2] flex justify-end">Contact Form</Link>
        <button className="relative z-[2] flex justify-between" 
          id="menu-toggle" 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          ...</button>
      </div>
    </div>
    {menuOpen &&     <div className="menu">
      <a href="/#behindtheoven" className="menu-button">BEHIND THE OVEN</a>
      <a href="/#thebread" className="menu-button">THE BREAD</a>
      <Link href="/blog" className="menu-button">BLOG</Link>
      <Link href="/contact" className="menu-button">CONTACT</Link>
    </div>}
    </nav>
  )
}
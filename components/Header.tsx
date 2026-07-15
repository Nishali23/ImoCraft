"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLink =
    "relative uppercase text-sm font-medium tracking-[2px] text-[#4F4A45] transition-all duration-300 hover:text-[#7A6F63] after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:bg-[#7A6F63] after:transition-all after:duration-300 hover:after:w-full";

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-transparent">
      <div className="max-w-7xl mx-auto flex items-center justify-center px-6 lg:px-12 py-6">

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-14">
          <Link href="#home" className={navLink}>
            Home
          </Link>

          <Link href="#about" className={navLink}>
            About
          </Link>

          <Link href="#resin-arts" className={navLink}>
            Resin Arts
          </Link>

          <Link href="#resin-products" className={navLink}>
            Resin Products
          </Link>

          <Link href="#classes" className={navLink}>
            Classes
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden ml-auto text-[#4F4A45]"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed top-0 right-0 h-screen w-72 bg-[#EFE4D2] shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-6">
          <button
            onClick={() => setIsOpen(false)}
            className="text-[#4F4A45]"
          >
            <X size={28} />
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav className="flex flex-col items-center gap-8 mt-10">
          <Link
            href="#home"
            className={navLink}
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>

          <Link
            href="#about"
            className={navLink}
            onClick={() => setIsOpen(false)}
          >
            About
          </Link>

          <Link
            href="#resin-arts"
            className={navLink}
            onClick={() => setIsOpen(false)}
          >
            Resin Arts
          </Link>

          <Link
            href="#resin-products"
            className={navLink}
            onClick={() => setIsOpen(false)}
          >
            Resin Products
          </Link>

          <Link
            href="#classes"
            className={navLink}
            onClick={() => setIsOpen(false)}
          >
            Classes
          </Link>
        </nav>
      </div>
    </header>
  );
}
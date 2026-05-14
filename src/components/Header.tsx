// components/Header.jsx
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    "Avada",
    "Avada For",
    "Hosting",
    "Customization",
    "Resources",
  ];

  return (
    <header className="sticky top-0 z-50 w-full mx-auto border-b border-gray-200 bg-white/80 backdrop-blur-lg">
      <div className="mx-auto flex h-20 max-w-7xl  items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <div className="flex cursor-pointer items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500 text-xl font-bold text-white">
            A
          </div>

          <h1 className="text-3xl font-bold text-[#222]">
            Avada<span className="text-green-500">.</span>
          </h1>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href="/"
              className="group flex items-center gap-1 text-[15px] font-medium text-gray-700 transition hover:text-black"
            >
              {link}

              <ChevronDown
                size={16}
                className="transition group-hover:rotate-180"   
              />
            </a>
          ))}
        </nav>

        {/* Desktop Button */}
        <button className="hidden rounded-xl border border-black px-6 py-3 text-sm font-semibold transition hover:bg-black hover:text-white lg:block">
          My Avada
        </button>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden bg-white transition-all duration-300 lg:hidden ${
          open ? "max-h-125 py-5" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col gap-5 px-6">
          {navLinks.map((link) => (
            <a
              key={link}
              href="/"
              className="border-b border-gray-100 pb-3 text-base font-medium text-gray-700"
            >
              {link}
            </a>
          ))}

          <button className="mt-3 rounded-xl bg-black px-5 py-3 text-white">
            My Avada
          </button>
        </nav>
      </div>
    </header>
  );
}
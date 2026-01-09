import { useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
    setOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-[#0b0f1a] via-[#0e1325] to-[#0b0f1a] px-6 py-4">
      
      {/* Main Row */}
      <div className="flex items-center justify-between max-w-7xl mx-auto">

        {/* LEFT: Logo */}
        <div
          className="w-12 h-12 rounded-full bg-gradient-to-tr from-pink-400 to-purple-500 flex items-center justify-center text-white font-bold cursor-pointer"
          onClick={() => scrollTo("Home")}
        >
          BHAVIN
        </div>

        {/* CENTER: Desktop Menu */}
        <div className="hidden md:flex gap-10 text-gray-400 absolute left-1/2 -translate-x-1/2">
          <button onClick={() => scrollTo("Home")} className="hover:text-white">
            Home
          </button>
          <button onClick={() => scrollTo("My Skills")} className="hover:text-white">
            Skills
          </button>
          <button onClick={() => scrollTo("Project")} className="hover:text-white">
            Projects
          </button>
          <button onClick={() => scrollTo("Education")} className="hover:text-white">
            Education
          </button>
        </div>

        {/* RIGHT: Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Spacer (Desktop only, balances logo) */}
        <div className="hidden md:block w-12 h-12" />
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden mt-6 flex flex-col items-center gap-6 text-gray-300">
          <button onClick={() => scrollTo("Home")} className="hover:text-white">
            Home
          </button>
          <button onClick={() => scrollTo("My Skills")} className="hover:text-white">
            Skills
          </button>
          <button onClick={() => scrollTo("Project")} className="hover:text-white">
            Projects
          </button>
          <button onClick={() => scrollTo("Education")} className="hover:text-white">
            Education
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;

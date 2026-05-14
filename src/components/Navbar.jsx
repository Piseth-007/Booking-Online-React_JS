import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Globe, RefreshCw, Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navLinkStyle = ({ isActive }) =>
    isActive
      ? "text-[#0B3B75] border-b-2 border-[#C8A44D] pb-1 font-semibold"
      : "text-gray-700 hover:text-[#0B3B75] transition duration-300";

  return (
    <header className="fixed top-0 right-0  w-full z-50">
      <nav className="bg-white/90 backdrop-blur-md border border-gray-200 shadow-xl px-5 lg:px-10 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-bold text-[#0B3B75]">
            KhmerStay
          </h1>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-10 font-medium text-gray-700">
            <li>
              <NavLink to="/" className={ navLinkStyle }>
                Destinations
              </NavLink>
            </li>

            <li>
              <NavLink to="/experience" className={ navLinkStyle }>
                Experiences
              </NavLink>
            </li>

            <li>
              <NavLink to="/stays" className={ navLinkStyle }>
                Stays
              </NavLink>
            </li>

            <li>
              <NavLink to="/aboutus" className={ navLinkStyle }>
                About Us
              </NavLink>
            </li>
          </ul>

          {/* Desktop Right Side */}
          <div className="hidden lg:flex items-center gap-5">
            <div className="flex items-center gap-4 text-[#0B3B75]">
              <Globe className="w-5 h-5 cursor-pointer hover:scale-110 transition" />
              <NavLink to="/">
                <RefreshCw className="w-5 h-5 cursor-pointer hover:scale-110 transition" />
              </NavLink>
            </div>

            <NavLink to="/signin">
              <button className="border border-[#C8A44D] text-[#A67C1B] px-5 py-2 rounded-xl font-semibold hover:bg-[#C8A44D] hover:text-white transition">
                Sign In
              </button>
            </NavLink>

            <button className="bg-[#0B3B75] text-white px-6 py-2 rounded-xl font-semibold hover:bg-[#072B55] transition shadow-md">
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-[#0B3B75]"
          >
            {open ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="lg:hidden mt-6 flex flex-col gap-5 border-t pt-5">
            <NavLink
              to="/"
              onClick={() => setOpen(false)}
              className="font-medium text-gray-700 hover:text-[#0B3B75]"
            >
              Destinations
            </NavLink>

            <NavLink
              to="/experience"
              onClick={() => setOpen(false)}
              className="font-medium text-gray-700 hover:text-[#0B3B75]"
            >
              Experiences
            </NavLink>

            <NavLink
              to="/stays"
              onClick={() => setOpen(false)}
              className="font-medium text-gray-700 hover:text-[#0B3B75]"
            >
              Stays
            </NavLink>

            <NavLink
              to="/aboutus"
              onClick={() => setOpen(false)}
              className="font-medium text-gray-700 hover:text-[#0B3B75]"
            >
              About Us
            </NavLink>

            {/* Mobile Icons */}
            <div className="flex items-center gap-4 text-[#0B3B75]">
              <Globe className="w-5 h-5" />
              <RefreshCw className="w-5 h-5" />
            </div>

            {/* Mobile Buttons */}
            <div className="flex flex-col gap-3 pt-2">
              <button className="border border-[#C8A44D] text-[#A67C1B] py-2 rounded-xl font-semibold hover:bg-[#C8A44D] hover:text-white transition">
                Sign In
              </button>

              <button className="bg-[#0B3B75] text-white py-2 rounded-xl font-semibold hover:bg-[#072B55] transition">
                Book Now
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;

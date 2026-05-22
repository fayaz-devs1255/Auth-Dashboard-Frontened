
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../store/userSlice";

import usePasswordToggle from "../custom-hooks/usePasswordToggle";

function Navbar() {
  const navigate = useNavigate();
  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();
  
  const {
    handleMouseEnter,
    handleMouseLeave,
    services
  } = usePasswordToggle();

  const handleLogout = () => {
    localStorage.removeItem("token");
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="w-full px-10 py-4 flex items-center justify-between border-b border-gray-100/90 sticky top-0 z-50 shadow-lg bg-white">
      
      {/* Logo Section */}
      <NavLink to="/" className="flex items-center gap-3">
        <img src={logo} alt="logo" className="h-12 rounded-sm shadow-md" />
      </NavLink>

      {/* Navigation Links */}
      <ul className="flex items-center gap-10 font-medium">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `p-2 rounded-sm transition-all duration-300 ${isActive ? "text-[#F97300] bg-[#e3e9e9]" : "text-gray-400 hover:text-[#F97316]"}`
          }
        >
          Dashboard
        </NavLink>

        {/* Dropdown Services Menu */}
        <div
          className="relative"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <NavLink
            to="/services"
            className={({ isActive }) =>
              `p-2 rounded-sm transition-all duration-300 ${isActive ? "text-[#F97300] bg-[#e3e9e9]" : "text-gray-400 hover:text-[#F97316]"}`
            }
          >
            Services
          </NavLink>

          {services && (
            <div className="absolute top-full left-1 bg-white shadow-lg rounded-md text-center w-40">
              <ul className="space-y-2">
                <li className="hover:bg-gray-400 rounded-sm cursor-pointer">Web Development</li>
                <li className="hover:bg-gray-400 rounded-sm cursor-pointer">App Development</li>
                <li className="hover:bg-gray-400 rounded-sm cursor-pointer">UI/UX</li>
                <li className="hover:bg-gray-400 rounded-sm cursor-pointer">SEO</li>
              </ul>
            </div>
          )}
        </div>

        <NavLink
          to="/solutions"
          className={({ isActive }) =>
            `p-2 rounded-sm transition-all duration-300 ${isActive ? "text-[#F97300] bg-[#e3e9e9]" : "text-gray-400 hover:text-[#F97316]"}`
          }
        >
          Solutions
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `p-2 rounded-sm transition-all duration-300 ${isActive ? "text-[#F97300] bg-[#e3e9e9]" : "text-gray-400 hover:text-[#F97316]"}`
          }
        >
          Contact
        </NavLink>
      </ul>

      {/* Auth Buttons Section */}
      <div className="flex items-center gap-4">
        {!user ? (
          <>
            <button
              className="border-2 border-[#1E3A8A] text-[#1E3A8A] px-5 py-2 rounded-lg hover:bg-[#1E3A8A] hover:text-white"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
            <button
              className="bg-[#F97316] text-white px-5 py-2 rounded-lg shadow-md"
              onClick={() => navigate("/signup")}
            >
              Get Started
            </button>
          </>
        ) : (
          <button
            onClick={handleLogout}
            className="border-2 border-[#1E3A8A] text-[#1E3A8A] px-5 py-2 rounded-lg hover:bg-[#1E3A8A] hover:text-white"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
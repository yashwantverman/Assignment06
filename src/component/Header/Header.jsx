import React from "react";
import logo from "../../assets/website-logo.png";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <>
      <div className="flex flex-row py-2 px-auto items-center justify-around bg-gray-600 text-white">
        <div>
          <img src={logo} alt="" className="h-17" />
        </div>
        <div>
          <ul className="flex flex-row gap-6 items-center p-2 text-lg">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `hover:underline hover:text-orange-500 ${
                    isActive ? "text-orange-600" : "text-white"
                  }`
                }
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="service"
                 className={({ isActive }) =>
                  `hover:underline hover:text-orange-500 ${
                    isActive ? "text-orange-600" : "text-white"
                  }`
                }
              >
                Service
              </NavLink>
            </li>

            <li>
              <NavLink
                to="about"
                 className={({ isActive }) =>
                  `hover:underline hover:text-orange-500 ${
                    isActive ? "text-orange-600" : "text-white"
                  }`
                }
              >
                About
              </NavLink>
            </li>

            <li>
              <NavLink
                to="contactUs"
                 className={({ isActive }) =>
                  `hover:underline hover:text-orange-500 ${
                    isActive ? "text-orange-600" : "text-white"
                  }`
                }
              >
                Contact Us
              </NavLink>
            </li>
          </ul>
        </div>
        <div>
          <input
            type="text"
            className="outline-none placeholder:text-center text-lg bg-amber-50 text-gray-800 w-56 py-2 text-center rounded-xl"
            placeholder="Username "
          />
        </div>
      </div>
    </>
  );
};

export default Header;

import React from "react";
import facebook from "../../assets/facebook.png";
import instagram from "../../assets/instagram.png";
import twitter from "../../assets/twitter.png";
import youtube from "../../assets/youtube.png";
import { Link, NavLink } from "react-router-dom";


const Footer = () => {
  return (
    <>
      <div className="flex flex-row justify-center gap-28 bg-gray-800 text-white py-4 ">
        <div className="flex flex-row gap-28 ">
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl text-gray-300">About</h3>
            <p className="w-80 text-lg text-gray-400">
              A modern dry cleaner website offers 24/7 online booking,
              pickup/delivery scheduling, price lists, and secure payments for
              premium garment care.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-2xl text-gray-300">Important link</h3>
             <ul className="flex flex-col gap-2 items-center p-2 text-sm">
                <li>
                    <NavLink to="/" className="hover:underline text-gray-400 hover:text-orange-500 text-lg">
                    Home
                    </NavLink>
                </li>

                <li>
                    <NavLink to="service" className="hover:underline text-gray-400 hover:text-orange-500 text-lg">
                    Service
                    </NavLink>
                </li>

                <li>
                    <NavLink to="about" className="hover:underline text-gray-400 hover:text-orange-500 text-lg">
                    About
                    </NavLink>
                </li>

                <li>
                    <NavLink to="contactUs" className="hover:underline text-gray-400 hover:text-orange-500 text-lg">
                    Contact Us
                    </NavLink>
                </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-row gap-28">
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl text-gray-300">Contact Us</h3>
            <p className="text-gray-400">superdrycleaner@gmail.com</p>
            <p className="text-gray-400">85882526278</p>
            
          </div>
          <div className="flex flex-col">
            <h3 className="text-2xl text-gray-300">Social media link</h3>
            <div>
                <ul className="flex flex-row gap-3 my-3">
                    <li><a  href="#"><img  className="h-6 w-6" src={facebook} alt="" /></a></li>
                    <li><a  href="#"><img  className="h-6 w-6" src={instagram} alt="" /></a></li>
                    <li><a  href="#"><img  className="h-6 w-6" src={twitter} alt="" /></a></li>
                    <li><a  href="#"><img  className="h-6 w-6" src={youtube} alt="" /></a></li>
                </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;

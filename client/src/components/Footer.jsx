import React from "react";
import logo from "../assets/ddlogo1.png";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div>
      <div className="flex flex-col sm:!grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        <div>
          <p className="text-2xl">DailyDeals</p>
          <p className="w-full md:!w-2/3 text-gray-600">
            DailyDeals is your one-stop destination for quality products at unbeatable prices.
            We bring you a wide range of carefully selected items — from everyday essentials to
            trending products — ensuring fast delivery and trusted service. Our mission is to
            simplify your shopping experience while delivering value and satisfaction.
          </p>
        </div>

        <div>
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/collection">Collection</Link></li>
            <li><Link to="/privacy-policy">Privacy policy</Link></li>
            <li><Link to="/contact">Contact us</Link></li>

          </ul>
        </div>

        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-1 text-gray-600">
          
            <li>support@dailydeals.com</li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col text-center">
        <hr />
        <p className="text-center py-5 text-sm">
          Copyright 2025@dailydeals.com - All Right Reserved
        </p>

      </div>
    </div>
  );
};

export default Footer;

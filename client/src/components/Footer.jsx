import React from "react";
import logo from "../assets/ddlogo1.png";

const Footer = () => {
  return (
    <div>
      <div className="flex flex-col sm:!grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        <div>
          <img src={logo} alt="logo" className="mb-5 w-32" />
          <p className="w-full md:!w-2/3 text-gray-600">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Placeat
            nam autem fugiat recusandae nulla aspernatur, fuga atque ipsam iure
            libero debitis dolores ullam esse neque itaque soluta nihil cum
            architecto?
          </p>
        </div>

        <div>
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>

        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>+12-8992929212</li>
            <li>contact@dailydealsforyou.com</li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col text-center">
        <hr />
        <p className="text-center py-5 text-sm">
          Copyright 2025@ dailydeals.com - All Right Reserved
        </p>
        <p className="text-xs text-gray-600">By Sahil Sharma</p>
      </div>
    </div>
  );
};

export default Footer;

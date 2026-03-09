import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Collection from "./components/Collection";
import Cart from "./components/Cart";
import About from "./components/About";
import Contact from "./components/Contact";
import Login from "./components/Login";
import Product from "./components/Product";
import PlaceOrder from "./components/PlaceOrder.jsx";
import Orders from "./components/Orders";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Search from "./components/Search";
import { ToastContainer } from 'react-toastify';
import PrivacyPolicy from "./components/PrivacyPolicy.jsx";
import Verify from "./components/Verify.jsx";
import Profile from "./components/Profile.jsx";

function App() {
  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]">
      <ToastContainer />
      <Navbar />
      <Search />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/about" element={<About />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/product/:productId" element={<Product />} />
        <Route path="/place-order" element={<PlaceOrder />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/verify" element={<Verify />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;

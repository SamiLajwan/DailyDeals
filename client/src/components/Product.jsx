import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import staricon from "../assets/star_icons.png";
import dullstaricon from "../assets/dull_star_icon.png";
import RelatedProduct from "./RelatedProduct";

const Product = () => {
  const { productId } = useParams();
  const [productData, setProductData] = useState(false);
  const { products, currency, addToCart } = useContext(ShopContext);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");

  const fetchProductData = async () => {
    products.map((item) => {
      if (item._id === productId) {
        setProductData(item);
        setImage(item.image[0]);
        return null;
      }
    });
  };

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  return productData ? (
    <div className=" border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100">
      <div className=" flex gap-12 sm:gap-12 flex-col sm:!flex-row">
        {/* image div */}
        <div className="flex-1 flex gap-3 sm:flex-row">
          <div className="flex-col overflow-x-auto sm:overflow-y-scroll sm:justify-normal w-full sm:!w-[18.7%] ">
            {productData.image.map((item, index) => (
              <img
                onClick={() => setImage(item)}
                src={item}
                key={index}
                className="w-[24%] border-2  mb-3 sm:!mt-0 flex-col sm:!flex-row sm:!w-full sm:mb-3 flex-shrink-0 cursor-pointer"
                alt=""
              />
            ))}
          </div>
          <div className="w-full sm:!w-[80%]">
            <img className="w-full h-auto" src={image} alt="" />
          </div>
        </div>

        {/* Prduct info */}
        <div className="flex-1">
          <h1 className="font-medium text-2xl mt-2">{productData.name}</h1>
          <div className="flex item-center gap-1 mt-2">
            <img src={staricon} alt="star" className="w-5" />
            <img src={staricon} alt="star" className="w-5" />
            <img src={staricon} alt="star" className="w-5" />
            <img src={staricon} alt="star" className="w-5" />
            <img src={dullstaricon} alt="star" className="w-5" />
            <p className="pl-3">(122)</p>
          </div>
          <p className="mt-3 text-3xl font-medium ">
            {currency}
            {productData.price}
          </p>
          <p className="mt-5 text-gray-600 w-sm md:!w-4/5">
            {productData.description}
          </p>
          <div className="flex flex-col gap-4 my-8">
            <p>Select Size</p>
            <div className="flex gap-2">
              {productData.sizes.map((item, index) => (
                <button
                  onClick={() => setSize(item)}
                  className={`border py-2 px-4 bg-gray-100 ${
                    item === size ? "border-gray-900" : ""
                  }`}
                  key={index}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <button onClick={()=>addToCart(productData._id, size)} className="bg-black text-white px-8 text-sm py-3 active:bg-gray-700">
            ADD TO CART
          </button>
          <hr className="mt-8 sm:!w-4/5" />
          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>100% Original Product </p>
            <p>Cash on delivery is available on this product. </p>
            <p>Easy return and exchange policy within 7 days</p>
          </div>
        </div>
      </div>

      {/* Description and review section */}
      <div className="mt-20">
        <div className="flex">
          <b className="border px-3 py-3 text-sm ">Description</b>
          <p className="border px-3 py-3 text-sm ">Review (122)</p>
        </div>
        <div className="flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500">
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati modi ipsa et totam iste harum tempore debitis, itaque sequi dolorem quaerat odio optio! Placeat provident, et vel ex ea quia. Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui asperiores, consequuntur impedit iste mollitia nulla quo voluptates aliquam minima fugit id sit ad illo aut, facere nobis consectetur nemo velit?</p>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni saepe, soluta neque debitis et repudiandae voluptatum unde blanditiis natus? Nam dolores facilis eligendi ullam voluptate officiis laboriosam quisquam, tempora neque. </p>
        </div>
      </div>

      {/* ---------Display related products---------- */}
      <RelatedProduct category={productData.category} subcategory={productData.subcategory}/>
    </div>
  ) : (
    <div className=" opacity-0 "></div>
  );
};

export default Product;

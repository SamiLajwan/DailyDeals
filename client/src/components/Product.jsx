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

  useEffect(() => {
    scrollTo(0, 0);
  }, []);

  // Long descriptions array
  const productLongDescription = [
    {
      id: 1,
      description: `Crafted from premium materials for lasting comfort. Perfect for daily wear and stylish enough for casual outings.`
    },
    {
      id: 2,
      description: `Designed with a modern look that suits both formal and informal occasions. Breathable fabric keeps you cool all day.`
    },
    {
      id: 3,
      description: `Soft, lightweight, and durable, this product offers excellent fit and flexibility. Easy to wash and maintain its shape.`
    },
    {
      id: 4,
      description: `A versatile addition to your wardrobe with timeless appeal. Tailored to enhance comfort and style effortlessly.`
    },
    {
      id: 5,
      description: `Eco-friendly and sustainably made with attention to detail. Ensures you look good while supporting the environment.`
    },
    {
      id: 6,
      description: `Ideal for gifting with elegant packaging and thoughtful craftsmanship. Perfect for friends and family who value quality.`
    },
    {
      id: 7,
      description: `High-quality stitching and fabric tested for durability. Retains color and softness even after multiple washes.`
    },
    {
      id: 8,
      description: `Pairs well with jeans, chinos, or shorts for a casual yet refined look. Suitable for all seasons and occasions.`
    },
    {
      id: 9,
      description: `Lightweight material that breathes well, keeping you comfortable throughout the day. Offers excellent value for money.`
    },
    {
      id: 10,
      description: `Crafted with precision for a flattering fit. Designed to offer freedom of movement without compromising style.`
    },
    {
      id: 11,
      description: `A wardrobe essential combining style and practicality. Perfect for everyday use and special occasions alike.`
    }
  ];


  // Reviews array (for count only)
  const productReviews = [
    { id: 1, username: "Rohit Sharma", rating: 5, comment: "Excellent product, fits perfectly and material is top-notch." },
    { id: 2, username: "Anjali Verma", rating: 4, comment: "Very comfortable and stylish. Worth the price." },
    { id: 3, username: "Aman Gupta", rating: 5, comment: "Loved the quality and packaging. Highly recommend." },
    { id: 4, username: "Pooja Sinha", rating: 3, comment: "Good but color is slightly different from the image." },
    { id: 5, username: "Rajeev Menon", rating: 4, comment: "Nice fitting and great fabric. Will buy again." },
    { id: 6, username: "Kriti Rao", rating: 5, comment: "Super soft fabric. My new favorite in the wardrobe." },
    { id: 7, username: "Mohit Jain", rating: 2, comment: "Didn’t match my expectations. Stitching could be better." },
    { id: 8, username: "Sonal Bhatia", rating: 4, comment: "Looks exactly as shown in picture. Love it!" },
    { id: 9, username: "Vikas Tyagi", rating: 3, comment: "It’s okay. Delivery took longer than expected." },
    { id: 10, username: "Meera Iyer", rating: 5, comment: "Amazing experience. Definitely worth every rupee." }
  ];

  // Fetch product data and assign random desc + random reviews count
  const fetchProductData = async () => {
    products.map((item) => {
      if (item._id === productId) {
        // Pick random description
        const randomDesc = productLongDescription[Math.floor(Math.random() * productLongDescription.length)].description;

        // Pick random 2-3 reviews to calculate count only
        const shuffledReviews = productReviews.sort(() => 0.5 - Math.random());
        const selectedReviews = shuffledReviews.slice(0, 3);

        setProductData({ ...item, longDescription: randomDesc, reviewsCount: selectedReviews.length });
        setImage(item.image[0]);
        return null;
      }
      return null;
    });
  };

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  return productData ? (
    <div className="border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100">
      <div className="flex gap-12 sm:gap-12 flex-col sm:!flex-row">
        {/* Image Section */}
        <div className="flex-1 flex gap-3 sm:flex-row">
          <div className="flex-col overflow-x-auto sm:overflow-y-scroll sm:justify-normal w-full sm:!w-[18.7%] ">
            {productData.image.map((item, index) => (
              <img
                onClick={() => setImage(item)}
                src={item}
                key={index}
                className="w-[24%] border-2 mb-3 sm:!mt-0 flex-col sm:!flex-row sm:!w-full sm:mb-3 flex-shrink-0 cursor-pointer"
                alt=""
              />
            ))}
          </div>
          <div className="w-full sm:!w-[80%]">
            <img className="w-full h-auto" src={image} alt="" />
          </div>
        </div>

        {/* Product Info */}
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
                  className={`border py-2 px-4 bg-gray-100 ${item === size ? "border-gray-900" : ""
                    }`}
                  key={index}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => addToCart(productData._id, size)}
            className="bg-black text-white px-8 text-sm py-3 active:bg-gray-700"
          >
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

      {/* Description and review tab header */}
      <div className="mt-20">
        <div className="flex">
          <b className="border px-3 py-3 text-sm ">Description</b>
          {/* Show only review count here */}
          <p className="border px-3 py-3 text-sm">
            Review ({productData.reviewsCount})
          </p>
        </div>

        {/* Show only long description, no reviews list */}
        <div className="flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500">
          <p>{productData.longDescription}</p>
        </div>
      </div>

      {/* Related Products */}
      <RelatedProduct
        category={productData.category}
        subcategory={productData.subcategory}
      />
    </div>
  ) : (
    <div className="opacity-0"></div>
  );
};

export default Product;           

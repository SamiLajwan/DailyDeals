import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from "../context/ShopContext"
import { RiArrowDropDownLine } from "react-icons/ri";
import Title from "./Title";
import ProductItem from './ProductItem';

const Collection = () => {
  useEffect(() => {
    scrollTo(0, 0)
  }, {})

  const { products, search, showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [filterProduct, setFilterProduct] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState('relavent');

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(prev => prev.filter(item => item !== e.target.value));
    }
    else {
      setCategory(prev => [...prev, e.target.value]);
    }
  }

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory(prev => prev.filter(item => item !== e.target.value));
    }
    else {
      setSubCategory(prev => [...prev, e.target.value]);
    }
  };

  const applyFilter = () => {
    let productCopy = products.slice();

    if (search && showSearch) {
      productCopy = productCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()));
    }

    if (category.length > 0) {
      productCopy = productCopy.filter(item => category.includes(item.category));
    }

    if (subCategory.length > 0) {
      productCopy = productCopy.filter(item => subCategory.includes(item.subCategory));
    }

    setFilterProduct(productCopy);
  };

  const sortProduct = () => {
    let fpcopy = filterProduct.slice();

    switch (sortType) {
      case 'low-high': setFilterProduct(fpcopy.sort((a, b) => (a.price - b.price)));
        break;

      case 'high-low': setFilterProduct(fpcopy.sort((a, b) => (b.price - a.price)));
        break;

      default: applyFilter();
        break;
    }
  };

  useEffect(() => {
    setFilterProduct(products);
  }, [products]);

  useEffect(() => {
    applyFilter();
  }, [category, subCategory, search, showSearch, products]);

  useEffect(() => {
    sortProduct();
  }, [sortType]);

  return (
    <div className='flex flex-col sm:!flex-row gap-1 sm:gap-10 pt-10 border-t'>
      {/* Filter Options */}
      <div className='min-w-60'>
        <p onClick={() => setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer'>FILTERS
          <RiArrowDropDownLine className={`text-2xl sm:hidden ${showFilter ? '' : 'rotate-270'} `} />
        </p>

        {/* Category filters */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:!block`}>
          <p className='my-2 text-sm font-medium'>CATEGORY</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Men'} onChange={toggleCategory} /> Men
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Women'} onChange={toggleCategory} /> Women
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Kids'} onChange={toggleCategory} /> Kids
            </p>
          </div>
        </div>

        {/* SubCategory Filter */}
        <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? '' : 'hidden'} sm:!block`}>
          <p className='my-2 text-sm font-medium'>TYPE</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Topwear'} onChange={toggleSubCategory} /> Topwear
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Bottomwear'} onChange={toggleSubCategory} /> Bottomwear
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Winterwear'} onChange={toggleSubCategory} /> Winterwear
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={'Kurta'} onChange={toggleSubCategory} /> Kurta
            </p>
          </div>
        </div>
      </div>

      {/* Right side */}

      <div className='flex-1'>
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <Title text1={"ALL"} text2={'COLLECTION'} />
          <select onChange={(e) => setSortType(e.target.value)} className='text-sm border-2 border-gray-300 px-3'>
            <option value="relavent">Sort By: Relavent</option>
            <option value="low-high">Sort By: Low to High</option>
            <option value="high-low">Sort By: High to Low</option>
          </select>
        </div>

        {/* Map Product */}
        <div className='grid grid-cols-2 md:!grid-cols-3 lg:!grid-cols-4 gap-4 gap-y-6 '>
          {
            filterProduct.length === 0 ? (
              products.length === 0 ? (
                <div className='col-span-full text-center py-20'>
                  <div className='w-8 h-8 border-4 border-gray-300 border-t-gray-600 rounded-full animate-spin mx-auto mb-4'></div>
                  <p className='text-gray-500'>Loading products...</p>
                </div>
              ) : (
                <div className='col-span-full text-center py-20'>
                  <p className='text-gray-500 text-lg'>No products found</p>
                  <p className='text-gray-400 mt-2'>Try adjusting your filters</p>
                </div>
              )
            ) : (
              filterProduct.map((item, index) => (
                <ProductItem key={index} id={item._id} name={item.name} image={item.image} price={item.price} />
              ))
            )
          }
        </div>
      </div>

    </div>
  )
}

export default Collection;
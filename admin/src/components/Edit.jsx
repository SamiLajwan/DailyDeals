import React, { useEffect, useState } from 'react'
import upload from '../assets/upload.png'
import axios from 'axios'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'
import { useParams, useNavigate } from 'react-router-dom'

const Edit = ({ token }) => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [image1, setImage1] = useState(false)
  const [image2, setImage2] = useState(false)
  const [image3, setImage3] = useState(false)
  const [image4, setImage4] = useState(false)

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState([]);
  const [existingImages, setExistingImages] = useState([]);

  // Fetch product data
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.post(`${backendUrl}/api/product/single`, { productId: id })
        if (response.data.success) {
          const product = response.data.product
          setName(product.name)
          setDescription(product.description)
          setPrice(product.price)
          setCategory(product.category)
          setSubCategory(product.subCategory)
          setBestseller(product.bestseller)
          setSizes(product.sizes)
          setExistingImages(product.image)
        }
      } catch (error) {
        toast.error('Failed to fetch product')
      }
    }
    fetchProduct()
  }, [id])

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      console.log('Submitting update for product ID:', id);
      
      const formData = new FormData();

      formData.append("name", name)
      formData.append("description", description)
      formData.append("price", price)
      formData.append("category", category)
      formData.append("subCategory", subCategory)
      formData.append("bestseller", bestseller)
      formData.append("sizes", JSON.stringify(sizes))

      image1 && formData.append("image1", image1)
      image2 && formData.append("image2", image2)
      image3 && formData.append("image3", image3)
      image4 && formData.append("image4", image4)

      console.log('Making PUT request to:', `${backendUrl}/api/product/update/${id}`);
      
      const response = await axios.put(`${backendUrl}/api/product/update/${id}`, formData, { headers: { token } })
      
      console.log('Response:', response.data);

      if (response.data.success) {
        toast.success('Product updated successfully');
        // Trigger a refresh of products on client side
        setTimeout(() => {
          navigate('/list')
        }, 500);
      } else {
        toast.error(response.data.message);
      }

    } catch (error) {
      console.log('Frontend error:', error);
      console.log('Error response:', error.response?.data);
      toast.error('Failed to update product')
    }
  }

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col w-full items-start gap-3'>
      <div className='flex items-center gap-2 mb-4'>
        <button type="button" onClick={() => navigate('/list')} className='bg-gray-500 text-white px-4 py-2 rounded'>
          ← Back to List
        </button>
        <h2 className='text-xl font-semibold'>Edit Product</h2>
      </div>

      <div>
        <p className='mb-2'>Image Upload</p>
        <div className="flex flex-wrap gap-4">
          <label className="w-[30%] sm:w-auto border border-dashed border-gray-400 py-2 px-5 cursor-pointer" htmlFor="image1">
            <img className="w-20 mx-auto" src={!image1 ? (existingImages[0] || upload) : URL.createObjectURL(image1)} alt="" />
            <input onChange={(e) => setImage1(e.target.files[0])} type="file" id="image1" hidden />
            <p className="text-gray-400 text-center">Upload</p>
          </label>
          <label className="w-[30%] sm:w-auto border border-dashed border-gray-400 py-2 px-5 cursor-pointer" htmlFor="image2">
            <img className="w-20 mx-auto" src={!image2 ? (existingImages[1] || upload) : URL.createObjectURL(image2)} alt="" />
            <input onChange={(e) => setImage2(e.target.files[0])} type="file" id="image2" hidden />
            <p className="text-gray-400 text-center">Upload</p>
          </label>
          <label className="w-[30%] sm:w-auto border border-dashed border-gray-400 py-2 px-5 cursor-pointer" htmlFor="image3">
            <img className="w-20 mx-auto" src={!image3 ? (existingImages[2] || upload) : URL.createObjectURL(image3)} alt="" />
            <input onChange={(e) => setImage3(e.target.files[0])} type="file" id="image3" hidden />
            <p className="text-gray-400 text-center">Upload</p>
          </label>
          <label className="w-[30%] sm:w-auto border border-dashed border-gray-400 py-2 px-5 cursor-pointer" htmlFor="image4">
            <img className="w-20 mx-auto" src={!image4 ? (existingImages[3] || upload) : URL.createObjectURL(image4)} alt="" />
            <input onChange={(e) => setImage4(e.target.files[0])} type="file" id="image4" hidden />
            <p className="text-gray-400 text-center">Upload</p>
          </label>
        </div>
      </div>

      <div className='w-full'>
        <p>Product Name</p>
        <input onChange={(e) => setName(e.target.value)} value={name} className='w-full max-w-[500px] py-2 px-3' type="text" placeholder='Type here' required />
      </div>

      <div className='w-full'>
        <p>Product Description</p>
        <textarea onChange={(e) => setDescription(e.target.value)} value={description} className='w-full max-w-[500px] py-2 px-3' type="text" placeholder='Write content here' required />
      </div>

      <div className='flex flex-col sm:flex-row gap-3 w-full sm:gap-8'>
        <div>
          <p className='mb-2'>Product Category</p>
          <select onChange={(e) => setCategory(e.target.value)} value={category} className='w-full px-3 py-2'>
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
          </select>
        </div>

        <div>
          <p className='mb-2'>Sub Category</p>
          <select onChange={(e) => setSubCategory(e.target.value)} value={subCategory} className='w-full px-3 py-2'>
            <option value="Topwear">Topwear</option>
            <option value="Bottomwear">Bottomwear</option>
            <option value="Winterwear">Winterwear</option>
            <option value="Kurta">Kurta</option>
          </select>
        </div>

        <div>
          <p className='mb-2'>Product Price</p>
          <input onChange={(e) => setPrice(e.target.value)} value={price} className='w-full px-3 py-2 sm:w-[120px]' type="number" placeholder='83' />
        </div>
      </div>

      <div>
        <p>Product Sizes</p>
        <div className='flex gap-3'>
          <div onClick={() => setSizes(prev => prev.includes("S") ? prev.filter(item => item !== "S") : [...prev, "S"])}>
            <p className={`${sizes.includes("S") ? "bg-blue-200" : "bg-slate-200"} py-1 px-3 cursor-pointer`}>S</p>
          </div>
          <div onClick={() => setSizes(prev => prev.includes("M") ? prev.filter(item => item !== "M") : [...prev, "M"])}>
            <p className={`${sizes.includes("M") ? "bg-blue-200" : "bg-slate-200"} py-1 px-3 cursor-pointer`}>M</p>
          </div>
          <div onClick={() => setSizes(prev => prev.includes("L") ? prev.filter(item => item !== "L") : [...prev, "L"])}>
            <p className={`${sizes.includes("L") ? "bg-blue-200" : "bg-slate-200"} py-1 px-3 cursor-pointer`}>L</p>
          </div>
          <div onClick={() => setSizes(prev => prev.includes("XL") ? prev.filter(item => item !== "XL") : [...prev, "XL"])}>
            <p className={`${sizes.includes("XL") ? "bg-blue-200" : "bg-slate-200"} py-1 px-3 cursor-pointer`}>XL</p>
          </div>
          <div onClick={() => setSizes(prev => prev.includes("XXL") ? prev.filter(item => item !== "XXL") : [...prev, "XXL"])}>
            <p className={`${sizes.includes("XXL") ? "bg-blue-200" : "bg-slate-200"} py-1 px-3 cursor-pointer`}>XXL</p>
          </div>
        </div>
      </div>

      <div className='flex gap-2 mt-2'>
        <input onChange={() => setBestseller(prev => !prev)} checked={bestseller} type="checkbox" id='bestseller' />
        <label className='cursor-pointer' htmlFor="bestseller">Add to Bestseller</label>
      </div>

      <button type='submit' className='w-28 py-3 mt-4 bg-black text-white active:bg-gray-700'>UPDATE</button>
    </form>
  )
}

export default Edit
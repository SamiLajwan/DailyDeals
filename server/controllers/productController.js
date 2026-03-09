import { v2 as cloudinary } from "cloudinary"
import productModel from '../models/productModel.js'


//add product
const addProduct = async (req, res) => {

    try {
        const { name, description, price, category, subCategory, sizes, bestseller } = req.body;

        const image1 = req.files.image1 && req.files.image1[0];
        const image2 = req.files.image2 && req.files.image2[0];
        const image3 = req.files.image3 && req.files.image3[0];
        const image4 = req.files.image4 && req.files.image4[0];

        const images = [image1, image2, image3, image4].filter((item) => item !== undefined)

        const imagesUrl = await Promise.all(
            images.map(async (item) => {
                let result = await cloudinary.uploader.upload(item.path, { resource_type: 'image' });
                return result.secure_url
            })
        )

        const productData = {
            name,
            description,
            category,
            price: Number(price),
            subCategory,
            bestseller: bestseller === "true" ? true : false,
            sizes: JSON.parse(sizes),
            image: imagesUrl,
            date: Date.now()
        }

        console.log(productData);

        const product = new productModel(productData);
        await product.save();

        res.json({ success: true, message: "Product addedd successfully" })


    } catch (error) {
        console.log(error);
        console.log({ success: false, message: error.message });
    }

}


//list product
const listProduct = async (req, res) => {

    try {
        const products = await productModel.find({});
        res.json({ success: true, products })


    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }

}



//remove product
const removeProduct = async (req, res) => {
    try {
        await productModel.findByIdAndDelete(req.body.id)
        res.json({ success: true, message: "Poduct deleted successfully" });
    } catch (error) {
        console.log(error);
        res.json({success: false, messaage: error.message});
    }
}


//single Product
const singleProduct = async (req, res) => {
    try {
        
        const {productId} = req.body;
        const product = await productModel.findById(productId);
        res.json({success: true, product})


    } catch (error) {
        console.log(error);
        res.json({success: false, message: error.message}); 
    }
}


//update product
const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, price, category, subCategory, sizes, bestseller } = req.body;

        // Get existing product
        const existingProduct = await productModel.findById(id);
        if (!existingProduct) {
            return res.json({ success: false, message: "Product not found" });
        }

        // Handle image uploads
        let imagesUrl = [...existingProduct.image]; // Copy existing images
        
        if (req.files) {
            const image1 = req.files.image1 && req.files.image1[0];
            const image2 = req.files.image2 && req.files.image2[0];
            const image3 = req.files.image3 && req.files.image3[0];
            const image4 = req.files.image4 && req.files.image4[0];

            if (image1) {
                const result = await cloudinary.uploader.upload(image1.path, { resource_type: 'image' });
                imagesUrl[0] = result.secure_url;
            }
            if (image2) {
                const result = await cloudinary.uploader.upload(image2.path, { resource_type: 'image' });
                imagesUrl[1] = result.secure_url;
            }
            if (image3) {
                const result = await cloudinary.uploader.upload(image3.path, { resource_type: 'image' });
                imagesUrl[2] = result.secure_url;
            }
            if (image4) {
                const result = await cloudinary.uploader.upload(image4.path, { resource_type: 'image' });
                imagesUrl[3] = result.secure_url;
            }
        }

        const updateData = {
            name,
            description,
            category,
            price: Number(price),
            subCategory,
            bestseller: bestseller === "true" ? true : false,
            sizes: JSON.parse(sizes),
            image: imagesUrl
        };
        
        const updatedProduct = await productModel.findByIdAndUpdate(id, updateData, { new: true });
        
        res.json({ success: true, message: "Product updated successfully" });

    } catch (error) {
        console.log('Update error:', error);
        res.json({ success: false, message: error.message });
    }
}

export { addProduct, listProduct, removeProduct, singleProduct, updateProduct }
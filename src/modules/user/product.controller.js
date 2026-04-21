const express = require('express');
const router = express.Router();
const productService = require("./product.service")

router.post('/',async(req,res)=>{
    const product = productService.createProduct(req.body);
    res.json(product)
})
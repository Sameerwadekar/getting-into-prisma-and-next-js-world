const productRepositary = require("./product.repo");

function productService() {
    return {
        async createProduct(data){
            return await productRepositary.createProduct(data);
        }
    }
}
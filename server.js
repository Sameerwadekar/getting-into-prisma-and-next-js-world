const express = require('express');
const app = express();


const productRoutes = require("./src/modules/user/product.controller")

app.use(express.json());

app.use('/api/products', productRoutes);

app.get('/health', async (req, res) => {
    res.json({ status: "working" });
});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});
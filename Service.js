const express = require("express");
const app = express();

app.use(express.json());


// PRODUCT ROUTES
const ProductRoutes = require("./Routes/ProductRoutes");

app.use("/api", ProductRoutes);




app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});
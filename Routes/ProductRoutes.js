const express = require("express");

const router = express.Router();

const {

  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
  getProductsByCategory

} = require("../Controllers/Productcontroller");


// CATEGORY PRODUCTS
router.get(
  "/category/:category_id",
  getProductsByCategory
);



// CREATE
router.post(
  "/ProductAdd",
  createProduct
);



// GET ALL
router.get(
  "/ProductAllGet",
  getAllProducts
);



// GET SINGLE
router.get(
  "/ProductSingle/:id",
  getSingleProduct
);



// UPDATE
router.put(
  "/ProductUpdate/:id",
  updateProduct
);



// DELETE
router.delete(
  "/a/:id",
  deleteProduct
);



module.exports = router;
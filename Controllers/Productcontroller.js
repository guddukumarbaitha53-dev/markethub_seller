const db = require("../Config/db");



// CREATE PRODUCT
exports.createProduct = async (req, res) => {

  try {

    const {

      title,
      description,
      price,
      discount_price,
      stock,
      sku,
      brand,
      category_id,

      image1,
      image2,
      image3,

      status,
      rating,
      total_reviews,

      weight,
      color,
      size,

      tags,
      warranty,
      return_policy,

      shipping_charge,
      featured

    } = req.body;



    await db.query(

      `INSERT INTO products
      (
        title,
        description,
        price,
        discount_price,
        stock,
        sku,
        brand,
        category_id,

        image1,
        image2,
        image3,

        status,
        rating,
        total_reviews,

        weight,
        color,
        size,

        tags,
        warranty,
        return_policy,

        shipping_charge,
        featured

      )

      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,

      [

        title,
        description,
        price,
        discount_price,
        stock,
        sku,
        brand,
        category_id,

        image1,
        image2,
        image3,

        status,
        rating,
        total_reviews,

        weight,
        color,
        size,

        tags,
        warranty,
        return_policy,

        shipping_charge,
        featured

      ]

    );



    res.json({
      message: "Product Created"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};



// GET ALL PRODUCTS
exports.getAllProducts = async (req, res) => {

  try {

    const [products] = await db.query(
      "SELECT * FROM products ORDER BY id DESC"
    );



    res.json({
      products
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};



// GET SINGLE PRODUCT
exports.getSingleProduct = async (req, res) => {

  try {

    const { id } = req.params;



    const [product] = await db.query(
      "SELECT * FROM products WHERE id=?",
      [id]
    );



    res.json({
      product: product[0]
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};



// UPDATE PRODUCT
exports.updateProduct = async (req, res) => {

  try {

    const { id } = req.params;



    const {

      title,
      description,
      price,
      discount_price,
      stock,
      sku,
      brand,
      category_id,

      image1,
      image2,
      image3,

      status,
      rating,
      total_reviews,

      weight,
      color,
      size,

      tags,
      warranty,
      return_policy,

      shipping_charge,
      featured

    } = req.body;



    await db.query(

      `UPDATE products SET

      title=?,
      description=?,
      price=?,
      discount_price=?,
      stock=?,
      sku=?,
      brand=?,
      category_id=?,

      image1=?,
      image2=?,
      image3=?,

      status=?,
      rating=?,
      total_reviews=?,

      weight=?,
      color=?,
      size=?,

      tags=?,
      warranty=?,
      return_policy=?,

      shipping_charge=?,
      featured=?

      WHERE id=?`,

      [

        title,
        description,
        price,
        discount_price,
        stock,
        sku,
        brand,
        category_id,

        image1,
        image2,
        image3,

        status,
        rating,
        total_reviews,

        weight,
        color,
        size,

        tags,
        warranty,
        return_policy,

        shipping_charge,
        featured,

        id

      ]

    );



    res.json({
      message: "Product Updated"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};



// DELETE PRODUCT
exports.deleteProduct = async (req, res) => {

  try {

    const { id } = req.params;



    await db.query(
      "DELETE FROM products WHERE id=?",
      [id]
    );



    res.json({
      message: "Product Deleted"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};
/////////
// GET PRODUCTS BY CATEGORY
exports.getProductsByCategory = async (req, res) => {

  try {

    const { category_id } = req.params;

    const [products] = await db.query(

      "SELECT * FROM products WHERE category_id=? ORDER BY id DESC",

      [category_id]
    );

    res.json({
      products
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};


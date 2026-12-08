require("dotenv").config();
const { render } = require("ejs");
const db = require("../db/queries");
const {body, validationResult} = require("express-validator");

const productValidation =[
    body("categoryId")
        .trim()
        .notEmpty()
        .withMessage("Category ID is required.")
        .isInt()
        .withMessage("Category id need to be an integer"),

    body("name")
        .trim()
        .notEmpty()
        .withMessage("Product Name is required.")
        .isLength({max: 100})
        .withMessage("Maximum 100 characthers allowed."),

    body("brand")
        .trim()
        .notEmpty()
        .withMessage("Brand name is required")
        .isLength({max: 100})
        .withMessage("Maximum 100 characters allowed"),

    body("model")
        .trim()
        .optional({values: "falsy"})
        .isLength({max:100})
        .withMessage("Maximum 100 chracters allowed"),

    body("description")
        .trim()
        .notEmpty()
        .withMessage("Description is required")
        .isLength({max: 1000})
        .withMessage("Maximum 1000 characters allowed"),
    
    body("price")
        .trim()
        .notEmpty()
        .withMessage("Price is required.")
        .isDecimal({
            force_decimal: false,
            decimal_digits: "0,2"
        })
        .withMessage("Price must be a maximum of 2 decimal places.")
        .isFloat({min: 0})
        .withMessage("Price cannot be negative"),
    
    body("stock_qty")
        .trim()
        .notEmpty()
        .withMessage("Stock quantity required")
        .isInt({min:0})
        .withMessage("Stock cannot be negative"),
    
    body("image_url")
        .trim()
        .optional({values: "falsy"})
        .isURL({
            protocols: ["http", "https"],
            require_protocol: true
        })
        .withMessage("Only valid HTTP or HTTPS links are accepted.")     
]

async function getShowProducts(req,res){
    const id = req.params.id;
    const product = await db.getProductsById(id);
    res.render("productDetails",{product});
}

async function getNewProduct(req,res){
    const categories = await db.getAllCategories();
    res.render("newProduct",{categories: categories, errors: [], product: []});
}

async function postNewProduct(req,res){
    const newProduct = req.body;
    const categories = await db.getAllCategories();
    
    const errors = validationResult(req);
    if (!errors.isEmpty()){
       return res.status(400).render("newProduct", {categories: categories, errors: errors.array(), product:newProduct})
    } else {
        await db.insertProduct(newProduct);
        res.redirect("/");
    }
}

async function getUpdateProduct(req,res){
    const id = req.params.id;
    const categories = await db.getAllCategories();
    const product = await db.getProductsById(id);
    res.render("updateProduct",{product:product,categories:categories, errors:[]})
}

async function postUpdateProduct(req,res){
    const {admin_pass,...newDetails} = req.body;
    const id = req.params.id;
    const categories = await db.getAllCategories();
    const errors = validationResult(req);
    if (!errors.isEmpty()){
        return res.status(400).render("updateProduct", {product: {...newDetails, id, category_id: Number(newDetails.categoryId)}, categories:categories, errors:errors.array()});
    } else if (admin_pass === process.env.ADMIN_PASSWORD){
        await db.updateProduct(newDetails,id);
    } else {
        return res.status(403).send("You do not have access to update this product!")
    }
    res.redirect("/");
}
async function getDeleteProduct(req,res){
    const id = req.params.id;
    const product = await db.getProductsById(id);
    res.render("deleteProduct", {product});
}

async function postDeleteProduct(req,res){
    const id = req.params.id;
    const admin_pass = req.body.admin_pass;
    if (admin_pass === process.env.ADMIN_PASSWORD){
        await db.deleteProduct(id);
        res.redirect("/");
    } else {
        res.status(403).send("You do not have access to delete this product");
    }
}

module.exports={ getShowProducts,
    getNewProduct,
    postNewProduct,
    getUpdateProduct,
    postUpdateProduct,
    getDeleteProduct,
    postDeleteProduct,
    productValidation
 }
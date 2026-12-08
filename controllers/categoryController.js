require("dotenv").config();
const db = require("../db/queries");
const {body, validationResult} = require("express-validator");

const validateCategory =[
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Category name is required.")
        .isLength({max : 100 })
        .withMessage("Maximum 100 characthers allowed."),
    
    body("description")
        .trim()
        .optional({values: "falsy"})
        .isLength({ max: 1000})
        .withMessage("maximum 1000 chatacthers allowed."),
    
    body("image_url")
        .trim()
        .optional({values: "falsy"})
        .isURL({
            protocols: ["http", "https"],
            require_protocol: true
        })
        .withMessage("Only valid HTTP or HTTPS link.")
]


async function getProducts(req,res) {
    const id = req.params.id;
    const products = await db.getProductsByCategorie(id);
    res.render("products",{products});
        
}

async function getNewCategory(req,res){
    res.render("newCategory",{errors: [], category: []});
}

async function postNewCategory(req,res){
    const  category  = req.body;
    const errors = validationResult(req);
    if (!errors.isEmpty()){
        return res.status(400).render("newCategory", {errors: errors.array(), category})
    } else {
       await db.insertCategory(category);
       res.redirect("/");
      }
}

async function getUpdateCategory(req,res){
    const id= req.params.id;
    const category = await db.getCategoryById(id);
    console.log(category);
    res.render("updateCategories", {error: [],category});
}

async function postUpdateCategory(req,res){
    const {adminPass,...newCategory} = req.body;
    const id = req.params.id;
    const errors = validationResult(req);
    if (!errors.isEmpty()){
        return res.status(400).render("updateCategories",{errors: errors.array(),category:{...newCategory, id}})
    } else if (adminPass === process.env.ADMIN_PASSWORD){
       await db.updateCategory(newCategory, id);
    } else {
        return res.status(403).send("You do not have access to update this category!");
       }
    
       res.redirect("/");
}

async function getDeleteCategory(req,res){
    const id = req.params.id;
    const category = await db.getCategoryById(id);
    res.render("deleteCategory", {category});
}

async function postDeleteCategory(req,res){
    const id = req.params.id;
    admin_pass = req.body.admin_pass;
    if (admin_pass === process.env.ADMIN_PASSWORD){
        try{
            await db.deleteCategorie(id);
            res.redirect("/");
        } catch (error){
            if (error) {
                if (error.code === "23503" || error.code === "23001"){
                    return res.status(409).send("Cannot delete a category that still contains products.");
                }
            }
            throw error;
        }
    }  else{
        return res.status(403).send("You do not have access to delete this category");
    }
}
module.exports = {getProducts,
    getNewCategory,
    postNewCategory,
    postUpdateCategory,
    getUpdateCategory,
    getDeleteCategory,
    postDeleteCategory,
    validateCategory
};
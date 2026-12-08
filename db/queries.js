const pool = require("./pool");

// Query list  for Categories.
async function getAllCategories(){
    const { rows } = await pool.query("SELECT * FROM categories");
    return rows;
}

async function getCategoryById(id){
    const { rows } = await pool.query("SELECT * FROM categories WHERE id = $1", [id]);
    return rows[0];
}

async function insertCategory(newCategory){
     await pool.query("INSERT INTO categories (name,description,image_url) VALUES ($1,$2,$3)",[newCategory.name,newCategory.description,newCategory.image_url]);
   
}

async function updateCategory(newCategory,id){
    await pool.query("UPDATE categories SET name=$1, description=$2, image_url=$3 WHERE id = $4",[newCategory.name,newCategory.description,newCategory.image_url,id]);  
}

async function deleteCategorie(id){
    await pool.query("DELETE FROM categories WHERE id = $1",[id]);
}
//Query list for products.
async function getAllProducts(){
    const { rows } = await pool.query("SELECT * FROM products");
    return rows;
}

async function getProductsByCategorie(categoryId){
    const { rows } = await pool.query("SELECT * FROM products WHERE category_id = $1", [categoryId]);
    return rows;
}

async function getProductsById(id){
    const { rows } = await pool.query("SELECT * FROM products WHERE id = $1",[id]);
    return rows[0];
}

async function insertProduct(newProduct){
    await pool.query("INSERT INTO products (category_id,name,brand,model,description,price,stock_qty,image_url) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)",[newProduct.categoryId,newProduct.name,newProduct.brand,newProduct.model,newProduct.description,newProduct.price,newProduct.stock_qty,newProduct.image_url]);
}

async function updateProduct(newDetails,id){
    await pool.query("UPDATE products SET category_id=$1,name=$2,brand=$3,model=$4,description=$5,price=$6,stock_qty=$7,image_url=$8, updated_at = NOW() WHERE id = $9",[newDetails.categoryId,newDetails.name,newDetails.brand,newDetails.model,newDetails.description,newDetails.price,newDetails.stock_qty,newDetails.image_url,id]);
}

async function deleteProduct(id){
    await pool.query("DELETE FROM products WHERE id=$1",[id]);
}

module.exports = {
    getAllCategories,
    getCategoryById,
    insertCategory,
    updateCategory,
    deleteCategorie,
    getAllProducts,
    getProductsById,
    updateProduct,
    insertProduct,
    deleteProduct,
    getProductsByCategorie
}
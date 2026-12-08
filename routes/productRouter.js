const { Router } = require("express");
const productController = require("../controllers/productController");
const productRouter = Router();

productRouter.get("/new",productController.getNewProduct);
productRouter.post("/new", productController.productValidation ,productController.postNewProduct);
productRouter.get("/:id", productController.getShowProducts);
productRouter.get("/:id/update", productController.getUpdateProduct);
productRouter.post("/:id/update", productController.productValidation ,productController.postUpdateProduct);
productRouter.get("/:id/delete", productController.getDeleteProduct);
productRouter.post("/:id/delete", productController.postDeleteProduct);

module.exports = productRouter;
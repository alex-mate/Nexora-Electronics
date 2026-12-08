const { Router } = require('express');
const categoryController = require("../controllers/categoryController");
const categoryRouter = Router();

categoryRouter.get('/new',categoryController.getNewCategory);
categoryRouter.post("/new", categoryController.validateCategory);
categoryRouter.post('/new',categoryController.postNewCategory);
categoryRouter.get('/:id',categoryController.getProducts);
categoryRouter.get("/:id/update", categoryController.getUpdateCategory);
categoryRouter.post("/:id/update",categoryController.validateCategory);
categoryRouter.post("/:id/update",categoryController.postUpdateCategory);
categoryRouter.get("/:id/delete", categoryController.getDeleteCategory);
categoryRouter.post("/:id/delete", categoryController.postDeleteCategory);

module.exports = categoryRouter;
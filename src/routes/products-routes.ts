import { Router } from "express";
import { productController } from "@/controllers/products-controller.js";

const productsRoutes = Router();
const productsController = new productController();

productsRoutes.get("/", productsController.index);

export { productsRoutes };

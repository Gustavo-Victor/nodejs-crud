import { Router } from "express";
import userController from "../controllers/userController.js";  
const router = Router();

router.get("/", userController.readAll);
router.get("/:id", userController.readOne);
router.post("/", userController.create);
router.put("/:id", userController.update);
router.patch("/:id", userController.updatePassword);
router.delete("/:id", userController.delete);

export default router; 
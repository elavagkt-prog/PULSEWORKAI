import express from "express";

import {
    getItems,
    addItem,
    getItemById,
    updateItemById,
    deleteItemById
} from "../controllers/itemController.js";

const router = express.Router();

router.get("/", getItems);
router.post("/", addItem);
router.get("/:id", getItemById);
router.put("/:id", updateItemById);
router.delete("/:id", deleteItemById);

export default router;
import express from "express";

import {
    getUsers,
    addUser,
    getUserById,
    updateUserById,
    deleteUserById
} from "../controllers/userController.js";

const router = express.Router();

router.get("/", getUsers);
router.post("/", addUser);
router.get("/:id", getUserById);
router.put("/:id", updateUserById);
router.delete("/:id", deleteUserById);

export default router;
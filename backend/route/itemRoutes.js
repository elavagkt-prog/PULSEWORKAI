import express from 'express';

import {
    addItem,
    getItems,
    getItemById,
    updateItem,
    deleteItem
} from '../controllers/itemController.js';
import  upload from '../middleware/upload.js';
import  validateSchema from '../middleware/validateSchema.js';

const router = express.Router();

router.post('/', upload.single('image'),validateSchema, addItem);

router.get('/', getItems);

router.get('/:id', getItemById);

router.put('/:id', updateItem);

router.delete('/:id', deleteItem);

export default router;
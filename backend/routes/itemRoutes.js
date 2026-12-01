import express from 'express';

import {
    addItem,
    getItems,
    getItemById,
    updateItem,
    deleteItem
} from '../controllers/itemController.js';

const router = express.Router();

router.post('/', addItem);

router.get('/', getItems);

router.get('/:id', getItemById);

router.put('/:id', updateItem);

router.delete('/:id', deleteItem);

export default router;
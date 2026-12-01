import Item from '../models/Item.js';

const allowedFields = [
    'itemName',
    'description',
    'category',
    'location',
    'date',
    'type',
    'status',
    'contact'
];

const sanitizeItem = (body) => {
    const cleanData = {};

    for (const field of allowedFields) {
        if (Object.hasOwn(body, field)) {
            if (typeof body[field] !== 'string' &&
                field !== 'date') {
                throw new Error(`Invalid value for ${field}`);
            }

            if (typeof body[field] === 'string') {
                cleanData[field] = body[field].trim();
            } else {
                cleanData[field] = body[field];
            }
        }
    }

    return cleanData;
};

// CREATE
export const addItem = async (req, res) => {
    const cleanData = sanitizeItem(req.body);

    const item = await Item.create(cleanData);

    res.status(201).json(item);
};

// READ ALL
export const getItems = async (req, res) => {
    const items = await Item.find().sort({ createdAt: -1 });

    res.status(200).json(items);
};

// READ BY ID
export const getItemById = async (req, res) => {
    const item = await Item.findById(req.params.id);

    if (!item) {
        return res.status(404).json({
            message: 'Item not found'
        });
    }

    res.status(200).json(item);
};

// UPDATE
export const updateItem = async (req, res) => {
    const cleanData = sanitizeItem(req.body);

    const item = await Item.findByIdAndUpdate(
        req.params.id,
        { $set: cleanData },
        { new: true, runValidators: true }
    );

    if (!item) {
        return res.status(404).json({
            message: 'Item not found'
        });
    }

    res.status(200).json(item);
};

// DELETE
export const deleteItem = async (req, res) => {
    const item = await Item.findByIdAndDelete(req.params.id);

    if (!item) {
        return res.status(404).json({
            message: 'Item not found'
        });
    }

    res.status(200).json({
        message: 'Item deleted successfully'
    });
};
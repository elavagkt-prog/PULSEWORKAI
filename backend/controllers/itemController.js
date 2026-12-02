
import Item from '../models/Item.js';
import {uploadToCloudinary} from '../utils/uploadToCloudinary.js';

const allowedFields = [
    'itemName',
    'description',
    'category',
    'location',
    'date',
    'type',
    'status',
    'contact',
    'imageUrl'
];

const sanitizeItem = (body = {}) => {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        throw new Error("Invalid request body");
    }

    const cleanData = {};

    for (const field of allowedFields) {
        if (Object.hasOwn(body, field)) {
            if (typeof body[field] !== 'string') {
                throw new Error(`Invalid value for ${field}`);
            }

            cleanData[field] = body[field].trim();
        }
    }

    return cleanData;
};

// CREATE
export const addItem=async(req,res)=>{
    try{
    let imageUrl="";
    let imagePublicId="";

    if(req.file){
        const result=await uploadToCloudinary(req.file.buffer);
        imageUrl=result.secure_url;
        imagePublicId=result.public_id;
    }

    const item=await Item.create({
        itemName:req.body.itemName,
        description:req.body.description,
        category:req.body.category,
        location:req.body.location,
        date:req.body.date,
        type:req.body.type,
        status:req.body.status,
        contact:req.body.contact,
        imageUrl: imageUrl,
        imagePublicId: imagePublicId
    });
    if(!item){
        return res.status(400).json({message:"Item not created"});
    }else{
    res.status(201).json({message: "Item created successfully",item});
    }
    }catch(err){
        res.status(500).json({message:err.message});
    }
};

// READ ALL
export const getItems = async (req, res) => {
    try {
        const items = await Item.find().sort({ createdAt: -1 });

        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// READ BY ID
export const getItemById = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                message: 'Item not found'
            });
        }

        res.status(200).json(item);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// UPDATE
export const updateItem = async (req, res) => {
    try {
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
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// DELETE
export const deleteItem = async (req, res) => {
    try {
        const item = await Item.findByIdAndDelete(req.params.id);

        if (!item) {
            return res.status(404).json({
                message: 'Item not found'
            });
        }

        res.status(200).json({
            message: 'Item deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

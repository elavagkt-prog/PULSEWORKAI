import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema({
    itemName: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100
    },
    description: {
        type: String,
        required: true,
        trim: true,
        maxlength: 500
    },
    category: {
        type: String,
        required: true,
        trim: true
    },
    location: {
        type: String,
        required: true,
        trim: true
    },
    date: {
        type: Date,
        required: true
    },
    type: {
        type: String,
        enum: ['Lost', 'Found'],
        required: true
    },
    status: {
        type: String,
        enum: ['Pending', 'Claimed', 'Returned'],
        default: 'Pending'
    },
    contact: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100
    }
}, { timestamps: true });

export default mongoose.model('Item', itemSchema);
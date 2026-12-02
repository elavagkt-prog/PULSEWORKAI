
const validateSchema = (req, res, next) => {
    const {
        itemName,
        description,
        category,
        location,
        date,
        type,
        status,
        contact
    } = req.body || {};

    const errors = [];

    if (!itemName || typeof itemName !== 'string' || !itemName.trim()) {
        errors.push("itemName is required");
    }

    if (!description || typeof description !== 'string' || !description.trim()) {
        errors.push("description is required");
    }

    if (!category || typeof category !== 'string' || !category.trim()) {
        errors.push("category is required");
    }

    if (!location || typeof location !== 'string' || !location.trim()) {
        errors.push("location is required");
    }

    if (!date || isNaN(Date.parse(date))) {
        errors.push("Valid date is required");
    }

    if (!type || !['Lost', 'Found'].includes(type)) {
        errors.push("type must be Lost or Found");
    }

    if (status && !['Pending', 'Claimed', 'Returned'].includes(status)) {
        errors.push("status must be Pending, Claimed or Returned");
    }

    if (!contact || typeof contact !== 'string' || !contact.trim()) {
        errors.push("contact is required");
    }

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors
        });
    }

    next();
};

export default validateSchema;

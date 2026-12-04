const PropertyModel = require("../models/Properties");

async function createProperty(req, res) {
    const {
        title, description, listingType, category, price, bhk,
        areaSqft, furnishing, possession, address, city, locality,
        location, amenities, status, featured, views
    } = req.body;

    try {
        // Fix 1: req.files madhun simple array banavla
        const images = req.files ? req.files.map((file) => ({ url: file.filename })) : [];

        const property = await PropertyModel.create({
            title, description, listingType, category, price, bhk,
            areaSqft, furnishing, possession, address, city, locality,
            location, amenities, images, status, featured, views
        });

        return res.status(201).json({
            message: "Property created successfully",
            property
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "server error" });
    }
}

async function getAllProperty(req, res) {
    try {
        const property = await PropertyModel.find();
        // Fix 2: property response madhe pathavli
        res.status(200).json({
            message: "properties fetched successfully!",
            property
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "server error" });
    }
}

async function updatePropertyStatus(req, res) {
    const { status } = req.body;

    try {
        if (!["available", "sold", "rented"].includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        // Fix 3: req.params.statusId vaparla ani response madhe property pathavli
        const property = await PropertyModel.findById(req.params.statusId);
        if (!property) {
            return res.status(404).json({ message: "property not found" });
        }

        property.status = status;
        await property.save();

        res.status(200).json({
            message: "property status updated successfully",
            property
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "server error" });
    }
}

async function deleteProperty(req, res) {
    try {
        const property = await PropertyModel.findById(req.params.id);
        if (!property) {
            return res.status(404).json({ message: "property not found" });
        }

        await PropertyModel.findByIdAndDelete(req.params.id);

        res.status(200).json({ message: "property deleted successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "server error" });
    }
}

async function getSingleProperty(req, res) {
    try {
        const property = await PropertyModel.findById(req.params.id);
        if (!property) {
            return res.status(404).json({ message: "Property not found" });
        }
        res.status(200).json({ property });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

async function updateProperty(req, res) {
    try {
        const updatedProperty = await PropertyModel.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!updatedProperty) {
            return res.status(404).json({ message: "Property not found" });
        }

        // Fix 4: req.files check karun save kela
        if (req.files && req.files.length > 0) {
            updatedProperty.images = req.files.map((file) => ({ url: file.filename }));
            await updatedProperty.save();
        }

        res.status(200).json({
            message: "Property updated successfully",
            property: updatedProperty
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

module.exports = {
    createProperty,
    getAllProperty,
    updatePropertyStatus,
    deleteProperty,
    getSingleProperty,
    updateProperty
};
const SavedPropertyModel = require("../models/SavedProperty");

// 1. Save / Unsave Property (Heart Icon Click sathi)
async function toggleSavedProperty(req, res) {
    try {
        const userId = req.user._id || req.user.id;
        const propertyId = req.params.propertyId || req.body.property;

        if (!propertyId) {
            return res.status(400).json({
                message: "Property ID is required"
            });
        }

        // Check kar ki hi property aadhi pasun saved aahe ka
        const existing = await SavedPropertyModel.findOne({
            user: userId,
            property: propertyId
        });

        // Jar already saved asel tar kadhun tak (Unsave)
        if (existing) {
            await SavedPropertyModel.findByIdAndDelete(existing._id);
            return res.status(200).json({
                message: "Property removed from wishlist",
                saved: false
            });
        }

        // Nasel tar database madhe save kar (Save)
        const savedProperty = await SavedPropertyModel.create({
            user: userId,
            property: propertyId
        });

        res.status(201).json({
            message: "Property saved to wishlist",
            saved: true,
            savedProperty
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}

// 2. Get Logged-in Buyer's Saved Properties (My Account -> Saved tab sathi)
async function getMySavedProperties(req, res) {
    try {
        const userId = req.user._id || req.user.id;

        // .populate("property") lavlyamule property cha title, price, photo sagla yeto
        const savedList = await SavedPropertyModel.find({ user: userId })
            .populate("property")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Saved properties fetched successfully",
            savedProperties: savedList
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}

module.exports = {
    toggleSavedProperty,
    getMySavedProperties
};
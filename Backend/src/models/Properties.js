const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        description: { type: String, required: true },
        listingType: { type: String, enum: ["buy", "rent"], default: "buy" },
        category: { type: String, enum: ["flat", "house", "plot", "shop", "office"], default: "flat" },
        price: { type: Number, required: true },
        bhk: { type: Number, default: 0 },
        areaSqft: { type: Number, required: true },
        furnishing: { type: String, enum: ["furnished", "semi", "unfurnished"], default: "semi" },
        possession: { type: String, enum: ["ready", "under-construction"], default: "ready" },
        address: { type: String, required: true },
        city: { type: String, required: true },
        locality: { type: String, required: true },
        location: {
            lat: { type: Number },
            lng: { type: Number }
        },
        amenities: { type: [String], default: [] },
        images: [
            {
                url: { type: String, required: true },
                publicId: { type: String }
            }
        ],
        status: { type: String, enum: ["available", "sold", "rented"], default: "available" },
        featured: { type: Boolean, default: false },
        views: { type: Number, default: 0 }
    },
    { timestamps: true }
);

// Fast search sathi index
propertySchema.index({ city: 1, price: 1, status: 1 });

module.exports = mongoose.model("Property", propertySchema);
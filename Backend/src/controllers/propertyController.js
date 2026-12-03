const PropertyModel = require("../models/Properties");

async function createProperty(req, res) {

    const {
        title,
        description,
        listingType,
        category,
        price,
        bhk,
        areaSqft,
        furnishing,
        possession,
        address,
        city,
        locality,
        location,
        amenities,
        images,
        status,
        featured,
        views,

    } = req.body

    try {

        const property = await PropertyModel.create({
            title,
            description,
            listingType,
            category,
            price,
            bhk,
            areaSqft,
            furnishing,
            possession,
            address,
            city,
            locality,
            location,
            amenities,
            images,
            status,
            featured,
            views,
        });

        return res.status(201).json({
            message: "Property created successfully"
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "server error"
        })
    }

}

async function getAllProperty(req, res) {

    try {

        const property = await PropertyModel.find();
        res.status(201).json({
            message: "properties fetched successfully!"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "server error"
        })
    }

}

async function updatePropertyStatus(req, res) {
    const { status } = req.body;

    try {
        if (!["available", "sold", "rented"].includes(status)) {
            return res.status(400).json({
                message: "Invalid status. Must be new, contacted, or closed"
            });
        }

        const property = await PropertyModel.findById(req.params.id);
        if (!property) {
            return res.status(404).json({
                message: "property not found"
            })
        };
        property.status = status;
        await property.save();

        res.status(200).json({
            message: "property status updated successfully",
            enquiry
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "server error"
        });
    }
}

async function deleteProperty(req, res) {

    try {

        const property = await PropertyModel.findById(req.params.id);

        if (!property) {
            return res.status(401).json({
                message: "property not found"
            })
        };

        await PropertyModel.findByIdAndDelete(req.params.id);

        res.status(201).json({
            message: "property deletd successfully"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "server error"
        })
    }

}
const EnquiryModel = require("../models/Enquiry");

async function crateEnquiry(req, res) {
    const { visitDate, type, phone, message, visitDate, visitTime } = req.body;
    const { visitDate, type, phone, message, visitDate, visitTime } = req.body;

    try {
        if (!property || !type || !phone) {
            return res.status(400).json({
                message: "Property, type, and phone number are required"
            })
        };

        if (!["enquiry", "site_visit"].includes(type)) {
            return res.status(400).json({
                message: "Invalid type. Must be enquiry or site_visit"
            })
        };

        if (type === "site_visit" && (!visitDate || visitTime)) {
            return res.status(400).json({
                message: "Visit date and time are required for site visit"
            })
        };

        const newEnquiry = await EnquiryModel.create({
            property,
            user: req.user._id || req.user.id,
            type,
            phone: phone.trim(),
            message: message ? message.trim() : "",
            visitDate: type === "site_visit" ? visitDate : undefined,
            visitTime: type === "site_visit" ? visitTime : undefined
        });

        res.status(201).json({
            message:
                type === "site_visit"
                    ? "Site visit booked successfully"
                    : "Enquiry sent successfully",
            enquiry: newEnquiry
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}

async function getEnquiry(req, res) {

    try {
        const enquiry = await EnquiryModel.find();

        res.status(200).json({
            message: "Enquiry fetched successfully",
            users
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }

}

async function updateEnquiry(req, res) {
    const { property, type, phone, message, visitDate, visitTime } = req.body;

    try {
        if (!property || !type || !phone) {
            return res.status(400).json({
                message: "Property, type, and phone number are required"
            })
        };

        if (!["enquiry", "site_visit"].includes(type)) {
            return res.status(400).json({
                message: "Invalid type. Must be enquiry or site_visit"
            })
        };

        if (type === "site_visit" && (!visitDate || visitTime)) {
            return res.status(400).json({
                message: "Visit date and time are required for site visit"
            })
        };

        const enquiry = await EnquiryModel.findById(req.params.id);

        property = enquiry.property
        type = enquiry.type
        phone = enquiry.phone
        message = enquiry.message
        visitDate = enquiry.visitDate
        visitTime = enquiry.visitTime

        await enquiry.save();

        res.status(200).json({
            message: "Enquiry updated successfully",
            user: {
                id: enquiry._id,
                property: enquiry.property,
                type: enquiry.type,
                phone: enquiry.phone,
                message: enquiry.message,
                visitDate: enquiry.visitDate,
                visitTime: enquiry.visitTime
            }
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }

}

async function deleteEnquiry(req, res) {

    try {
        const enquiry = await EnquiryModel.findById(req.params.id);

        if (!enquiry) {
            return res.json({
                message: "Enquiry not found"
            });
        }

        await EnquiryModel.findByIdAndDelete(req.params.id);

        res.json({
            message: "Enquiry deleted successfully"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "server error"
        })
    }
}
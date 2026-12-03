const EnquiryModel = require("../models/Enquiry");

// 1. Create Enquiry or Site Visit (Buyer)
async function createEnquiry(req, res) {
    try {
        const { property, type, phone, message, visitDate, visitTime } = req.body;

        if (!property || !type || !phone) {
            return res.status(400).json({
                message: "Property, type, and phone number are required"
            });
        }

        if (!["enquiry", "site_visit"].includes(type)) {
            return res.status(400).json({
                message: "Invalid type. Must be enquiry or site_visit"
            });
        }

        if (type === "site_visit" && (!visitDate || !visitTime)) {
            return res.status(400).json({
                message: "Visit date and time are required for site visit"
            });
        }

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

// 2. Get All Enquiries (Admin)
async function getAllEnquiries(req, res) {
    try {
        const enquiries = await EnquiryModel.find()
            .populate("property", "title city locality price")
            .populate("user", "name email phone")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Enquiries fetched successfully",
            enquiries
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}

// 3. Get Logged-in Buyer's Own Enquiries (My Account -> My Bookings)
async function getMyEnquiries(req, res) {
    try {
        const userId = req.user._id || req.user.id;
        const enquiries = await EnquiryModel.find({ user: userId })
            .populate("property", "title city locality price images")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Your enquiries fetched successfully",
            enquiries
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}

// 4. Update Enquiry Status (Admin: new -> contacted -> closed)
async function updateEnquiryStatus(req, res) {
    try {
        const { status } = req.body;

        if (!["new", "contacted", "closed"].includes(status)) {
            return res.status(400).json({
                message: "Invalid status. Must be new, contacted, or closed"
            });
        }

        const enquiry = await EnquiryModel.findById(req.params.id);

        if (!enquiry) {
            return res.status(404).json({
                message: "Enquiry not found"
            });
        }

        enquiry.status = status;
        await enquiry.save();

        res.status(200).json({
            message: "Enquiry status updated successfully",
            enquiry
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}

// 5. Delete Enquiry (Admin)
async function deleteEnquiry(req, res) {
    try {
        const enquiry = await EnquiryModel.findById(req.params.id);

        if (!enquiry) {
            return res.status(404).json({
                message: "Enquiry not found"
            });
        }

        await EnquiryModel.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Enquiry deleted successfully"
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
    createEnquiry,
    getAllEnquiries,
    getMyEnquiries,
    updateEnquiryStatus,
    deleteEnquiry
};
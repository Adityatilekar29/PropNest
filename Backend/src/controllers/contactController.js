const ContactSchema = require("../models/Contact");

async function createContact(req, res) {
    try {
        const { name, email, phone, subject, message, status } = req.body;

        const newContact = await ContactSchema.create({
            name,
            email,
            phone,
            subject,
            message,
            status,
        });

        res.status(201).json({
            message: "Message sent successfully! Our team will contact you soon.",
            contact: newContact,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Failed to send message", error: error.message });
    }
}

async function getContact(req, res) {
    try {
        const getContact = await ContactSchema.find().sort({ createdAt: -1 });
        res.json({ getContact });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Failed to fetch contacts", error: error.message });
    }
}

async function updateContactStatus(req, res) {
    try {
        const updated = await ContactSchema.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        );
        res.json({ message: "Status updated", contact: updated });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Failed to update status", error: error.message });
    }
}

async function deleteContact(req, res) {
    try {
        await ContactSchema.findByIdAndDelete(req.params.id);
        res.json({ message: "Contact deleted" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Failed to delete contact", error: error.message });
    }
}

module.exports = {
    createContact,
    getContact,
    updateContactStatus,
    deleteContact,
};
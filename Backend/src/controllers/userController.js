const UserModel = require("../models/User");
const bcrypt = require("bcryptjs")

async function createUser(req, res) {
    try {
        const { name, email, phone, password } = req.body;

        if (!name || !email || !phone || !password) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters"
            });
        }

        const cleanEmail = email.toLowerCase().trim();
        const existingUser = await UserModel.findOne({ email: cleanEmail });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists with this email"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await UserModel.create({
            name: name.trim(),
            email: cleanEmail,
            phone: phone.trim(),
            password: hashedPassword,
            role: "buyer",
            isVerified: true
        });

        res.status(201).json({
            message: "User created successfully",
            userData: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role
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

async function getAllUsers(req, res) {

    try {
        const users = await UserModel.find().select("-password");

        res.status(200).json({
            message: "Users fetched successfully",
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

async function updateUserStatus(req, res) {
    const { status } = req.body;

    try {
        const user = await UserModel.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: "User not found" })
        };

        if (!(["active", "blocked"].includes(status))) {
            return res.status(400).json({
                message: "Invalid status"
            });
        };

        user.status = status;
        await user.save();

        res.status(200).json({
            message: "User status updated successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                status: user.status
            }
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
}

async function deleteUser(req, res) {
    try {

        const user = await UserModel.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        };

        await UserModel.findByIdAndDelete(req.params.id);

        res.json({
            message: "user deleted successfully"
        })

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
};

module.exports = {
    createUser,
    getAllUsers,
    updateUserStatus,
    deleteUser
}

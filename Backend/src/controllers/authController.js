const UserModel = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

function generateToken(user) {
    return jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    )
};

async function registerUser(req, res) {

    try {
        const { name, email, password, phone } = req.body;

        if (!name || !email || !phone || !password) {
            return res.status(400).json({ message: "Please fill all fields" });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters" });
        }

        const cleanEmail = email.toLowerCase().trim();
        const existingUser = await UserModel.findOne({ email: cleanEmail });

        if (existingUser) {
            return res.status(400).json({ message: "Email already registered" });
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

        const token = generateToken(user);

        res.status(201).json({
            message: "Registered successfully",
            token,
            user: {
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
            message: "server error"
        })
    }

}

async function loginUser(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({

            })
        };

        const user = await UserModel.findOne({ email: email.toLowerCase().trim() });
        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            })
        };

        if (user.status === "blocked") {
            return res.status(403).json({ message: "Your account is blocked. Contact support." });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password" });
        }
        const token = generateToken(user);

        res.status(200).json({
            message: "Login successful",
            token,
            user: {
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
            message: "server error"
        })
    }
}

// 3. Get Logged-in User Profile (/api/auth/me)
async function getMe(req, res) {
    try {
        const user = await UserModel.findById(req.user.id).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ user });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

module.exports = {
    registerUser,
    loginUser,
    getMe
}
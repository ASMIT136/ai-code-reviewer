const User = require("../models/user.model");
const { createToken, hashPassword, verifyPassword } = require("../services/auth.service");
const {
    validateRegistration,
    validateLogin,
    validateProfileUpdate
} = require("../utils/validation");

const formatUser = (user) => ({
    id: user._id,
    name: user.username,
    email: user.email,
    headline: user.headline || "",
    bio: user.bio || ""
});

module.exports.register = async (req, res) => {
    try {
        const validation = validateRegistration(req.body);

        if (!validation.isValid) {
            return res.status(400).json({
                success: false,
                error: validation.errors[0]
            });
        }

        const { name, email, password } = validation.value;
        const normalizedEmail = email;
        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                error: "User already exists"
            });
        }

        const passwordHash = await hashPassword(password);
        const user = await User.create({
            username: name.trim(),
            email: normalizedEmail,
            password: passwordHash
        });

        const token = createToken(user);

        res.status(201).json({
            success: true,
            token,
            user: formatUser(user)
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

module.exports.login = async (req, res) => {
    try {
        const validation = validateLogin(req.body);

        if (!validation.isValid) {
            return res.status(400).json({
                success: false,
                error: validation.errors[0]
            });
        }

        const { email, password } = validation.value;
        const normalizedEmail = email;
        const user = await User.findOne({ email: normalizedEmail });

        if (!user) {
            return res.status(401).json({
                success: false,
                error: "Invalid email or password"
            });
        }

        const isValid = await verifyPassword(password, user.password);

        if (!isValid) {
            return res.status(401).json({
                success: false,
                error: "Invalid email or password"
            });
        }

        const token = createToken(user);

        res.json({
            success: true,
            token,
            user: formatUser(user)
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

module.exports.me = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("_id username email headline bio");

        if (!user) {
            return res.status(404).json({
                success: false,
                error: "User not found"
            });
        }

        res.json({
            success: true,
            user: formatUser(user)
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

module.exports.updateProfile = async (req, res) => {
    try {
        const validation = validateProfileUpdate(req.body);

        if (!validation.isValid) {
            return res.status(400).json({
                success: false,
                error: validation.errors[0]
            });
        }

        const user = await User.findByIdAndUpdate(
            req.user.id,
            {
                username: validation.value.name,
                headline: validation.value.headline,
                bio: validation.value.bio
            },
            { new: true, runValidators: true }
        ).select("_id username email headline bio");

        if (!user) {
            return res.status(404).json({
                success: false,
                error: "User not found"
            });
        }

        res.json({
            success: true,
            user: formatUser(user)
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};


const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REGISTER USER
const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validate input types to prevent NoSQL injection
        if (
            typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof password !== 'string'
        ) {
            return res.status(400).json({
                msg: "Invalid input"
            });
        }

        // Normalize input
        const normalizedName = name.trim();
        const normalizedEmail = email.trim().toLowerCase();

        // Check required fields
        if (!normalizedName || !normalizedEmail || !password) {
            return res.status(400).json({
                msg: "Please provide name, email and password"
            });
        }

        // Validate input length
        if (
            normalizedName.length > 100 ||
            normalizedEmail.length > 254 ||
            password.length < 6 ||
            password.length > 128
        ) {
            return res.status(400).json({
                msg: "Invalid input length"
            });
        }

        // Safe database query
        const existingUser = await User.findOne({
            email: { $eq: normalizedEmail }
        });

        if (existingUser) {
            return res.status(409).json({
                msg: "Email already exists"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user with default Member role
        // Do not allow public users to register as Admin
        const user = await User.create({
            name: normalizedName,
            email: normalizedEmail,
            password: hashedPassword,
            role: "Member"
        });

        return res.status(201).json({
            msg: "User created successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Register error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                msg: "Email already exists"
            });
        }

        return res.status(500).json({
            msg: "Register failed"
        });
    }
};


// LOGIN USER
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input types
        if (
            typeof email !== 'string' ||
            typeof password !== 'string'
        ) {
            return res.status(400).json({
                msg: "Invalid email or password"
            });
        }

        // Normalize email
        const normalizedEmail = email.trim().toLowerCase();

        // Validate input
        if (
            !normalizedEmail ||
            normalizedEmail.length > 254 ||
            !password ||
            password.length > 128
        ) {
            return res.status(400).json({
                msg: "Invalid email or password"
            });
        }

        // Safe database query
        const user = await User.findOne({
            email: { $eq: normalizedEmail }
        });

        if (!user) {
            return res.status(401).json({
                msg: "Invalid credentials"
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                msg: "Invalid credentials"
            });
        }

        // Check JWT secret
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is not configured");
        }

        // Generate JWT
        const token = jwt.sign(
            {
                id: user._id.toString(),
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        // Store token in HTTP-only cookie
        res.cookie("token", token, {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
            path: "/",
            maxAge: 24 * 60 * 60 * 1000
        });

        // Send login response
        return res.status(200).json({
            msg: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            msg: "Login failed"
        });
    }
};


module.exports = {
    register,
    login
};

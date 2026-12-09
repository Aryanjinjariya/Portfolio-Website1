
const express = require('express')
const Admin = require('../../models/Admin')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
require('dotenv').config()

const router = express.Router()

// Admin Login
router.post('/', async (req, res) => {
    try {
        const { email, password } = req.body

        // Validate input
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                msg: 'Email and password are required'
            })
        }

        // Check JWT secret
        if (!process.env.JWT_SECRET) {
            console.error('JWT_SECRET is missing')
            return res.status(500).json({
                success: false,
                msg: 'Server configuration error'
            })
        }

        // Find admin
        const admin = await Admin.findOne({
            email: email.trim().toLowerCase()
        })

        if (!admin) {
            return res.status(401).json({
                success: false,
                msg: 'Invalid email or password'
            })
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            admin.password
        )

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                msg: 'Invalid email or password'
            })
        }

        // JWT Payload
        const payload = {
            admin: {
                id: admin.id
            }
        }

        // Generate token
        const token = jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        )

        return res.status(200).json({
            success: true,
            msg: 'Admin login successful',
            token,
            admin: {
                id: admin.id,
                email: admin.email
            }
        })

    } catch (err) {
        console.error('Admin Login Error:', err)

        return res.status(500).json({
            success: false,
            msg: 'Internal Server Error'
        })
    }
})

module.exports = router

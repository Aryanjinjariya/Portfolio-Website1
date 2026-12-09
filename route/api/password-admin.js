const express = require('express')
const crypto = require('crypto')
const bcrypt = require('bcryptjs')
const nodemailer = require('nodemailer')
const Admin = require('../../models/Admin')

const router = express.Router()

// Email transporter
const transporter = nodemailer.createTransport({
	service: 'gmail',
	auth: {
		user: process.env.EMAIL_USER,
		pass: process.env.EMAIL_PASS
	}
})

// FORGOT PASSWORD
router.post('/forgot-password', async (req, res) => {
	try {
		const email = req.body.email?.trim().toLowerCase()

		if (!email) {
			return res.status(400).json({
				success: false,
				msg: 'Email is required'
			})
		}

		const admin = await Admin.findOne({ email })

		// Same response whether account exists or not
		if (!admin) {
			return res.json({
				success: true,
				msg: 'If the email is registered, a reset link will be sent.'
			})
		}

		// Generate secure reset token
		const resetToken = crypto.randomBytes(32).toString('hex')

		const hashedToken = crypto
			.createHash('sha256')
			.update(resetToken)
			.digest('hex')

		admin.resetPasswordToken = hashedToken
		admin.resetPasswordExpires = Date.now() + 15 * 60 * 1000

		await admin.save()

		const resetURL = `${process.env.FRONTEND_URL}/reset-admin-password?token=${resetToken}`

		await transporter.sendMail({
			from: process.env.EMAIL_USER,
			to: admin.email,
			subject: 'Admin Password Reset',
			html: `
                <h2>Reset Your Admin Password</h2>
                <p>You requested a password reset.</p>
                <p>Click the button below to reset your password.</p>

                <a href="${resetURL}"
                   style="display:inline-block;padding:12px 20px;
                   background:#2563eb;color:white;
                   text-decoration:none;border-radius:6px;">
                   Reset Password
                </a>

                <p>This link expires in 15 minutes.</p>
                <p>If you did not request this, ignore this email.</p>
            `
		})

		return res.json({
			success: true,
			msg: 'If the email is registered, a reset link will be sent.'
		})
	} catch (error) {
		console.error('Forgot Password Error:', error)

		return res.status(500).json({
			success: false,
			msg: 'Unable to process password reset request'
		})
	}
})

// RESET PASSWORD
router.post('/reset-password', async (req, res) => {
	try {
		const { token, password } = req.body

		if (!token || !password) {
			return res.status(400).json({
				success: false,
				msg: 'Token and new password are required'
			})
		}

		if (password.length < 8) {
			return res.status(400).json({
				success: false,
				msg: 'Password must contain at least 8 characters'
			})
		}

		const hashedToken = crypto.createHash('sha256').update(token).digest('hex')

		const admin = await Admin.findOne({
			resetPasswordToken: hashedToken,
			resetPasswordExpires: { $gt: Date.now() }
		})

		if (!admin) {
			return res.status(400).json({
				success: false,
				msg: 'Reset link is invalid or expired'
			})
		}

		admin.password = await bcrypt.hash(password, 10)

		admin.resetPasswordToken = null
		admin.resetPasswordExpires = null

		await admin.save()

		return res.json({
			success: true,
			msg: 'Password reset successfully. Please login.'
		})
	} catch (error) {
		console.error('Reset Password Error:', error)

		return res.status(500).json({
			success: false,
			msg: 'Unable to reset password'
		})
	}
})

module.exports = router

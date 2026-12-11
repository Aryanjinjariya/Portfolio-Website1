const express = require('express')
const Contact = require('../../models/Contact')
const auth = require('../../middleware/auth')
const nodemailer = require('nodemailer')

const router = express.Router()

// ===========================
// SEND MESSAGE (PUBLIC)
// ===========================
router.post('/', async (req, res) => {
	try {
		const { name, email, subject, message } = req.body

		if (!name || !email || !message) {
			return res.status(400).json({ msg: 'All fields are required' })
		}

		const contact = new Contact({ name, email, subject, message })
		await contact.save()

		res.json('Message Sent')
	} catch (err) {
		res.status(500).send('Server Error')
	}
})

// ===========================
// GET ALL MESSAGES (ADMIN)
// ===========================
router.get('/', auth, async (req, res) => {
	try {
		const messages = await Contact.find()
		res.json(messages)
	} catch (err) {
		res.status(500).send('Server Error')
	}
})

// ===========================
// VIEW SINGLE MESSAGE (ADMIN)
// ===========================
router.get('/view/:id', auth, async (req, res) => {
	try {
		const message = await Contact.findById(req.params.id)

		if (!message) {
			return res.status(404).json({ msg: 'Message not found' })
		}

		res.json(message)
	} catch (err) {
		res.status(500).send('Server Error')
	}
})

router.post('/reply/:id', auth, async (req, res) => {
	try {
		const reply = req.body.reply?.trim()

		if (!reply) {
			return res.status(400).json({
				success: false,
				msg: 'Reply is required.'
			})
		}

		const message = await Contact.findById(req.params.id)

		if (!message) {
			return res.status(404).json({
				success: false,
				msg: 'Message not found.'
			})
		}

		if (!message.email) {
			return res.status(400).json({
				success: false,
				msg: 'Recipient email is missing.'
			})
		}

		// STEP 1: SAVE REPLY
		message.reply = reply
		message.status = 'replied'

		await message.save()

		console.log('Reply saved successfully:', message._id)

		// STEP 2: CHECK EMAIL CONFIGURATION
		if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
			return res.status(200).json({
				success: true,
				emailSent: false,
				msg: 'Reply saved, but email credentials are missing.'
			})
		}

		// STEP 3: SEND EMAIL
		try {
			const transporter = nodemailer.createTransport({
				service: 'gmail',
				auth: {
					user: process.env.EMAIL_USER,
					pass: process.env.EMAIL_PASS
				}
			})

			await transporter.sendMail({
				from: `"Portfolio Admin" <${process.env.EMAIL_USER}>`,
				to: message.email,
				subject: `Re: ${message.subject || 'Contact Message'}`,
				text: `Hello ${message.name || 'there'},\n\n${reply}\n\nThank you for contacting us.`,
				html: `
					<div style="font-family:Arial;padding:20px">
						<h3>Hello ${message.name || 'there'},</h3>
						<p>${reply
							.replace(/&/g, '&amp;')
							.replace(/</g, '&lt;')
							.replace(/>/g, '&gt;')
							.replace(/"/g, '&quot;')
							.replace(/'/g, '&#39;')
							.replace(/\n/g, '<br>')}</p>
						<p>Thank you for contacting us.</p>
					</div>
				`
			})

			console.log('Reply email sent:', message.email)

			return res.status(200).json({
				success: true,
				emailSent: true,
				msg: 'Reply saved and email sent successfully.'
			})
		} catch (emailError) {
			console.error('EMAIL ERROR:', emailError)

			return res.status(200).json({
				success: true,
				emailSent: false,
				msg: 'Reply saved successfully, but email delivery failed.'
			})
		}
	} catch (err) {
		console.error('REPLY DATABASE ERROR:', err)

		return res.status(500).json({
			success: false,
			msg: err.message || 'Unable to save reply.'
		})
	}
})

// ===========================
// DELETE MESSAGE (ADMIN)
// ===========================
router.delete('/:id', auth, async (req, res) => {
	try {
		const message = await Contact.findById(req.params.id)

		if (!message) {
			return res.status(404).json({ msg: 'Message not found' })
		}

		await Contact.findByIdAndDelete(req.params.id)

		res.json({ msg: 'Message deleted successfully' })
	} catch (err) {
		res.status(500).send('Server Error')
	}
})

module.exports = router

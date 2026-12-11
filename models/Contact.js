const mongoose = require('mongoose')

const ContactSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			trim: true
		},
		email: {
			type: String,
			trim: true,
			lowercase: true
		},
		subject: {
			type: String,
			trim: true
		},
		message: {
			type: String,
			trim: true
		},
		reply: {
			type: String,
			default: ''
		},
		status: {
			type: String,
			default: 'pending',
			enum: ['pending', 'replied']
		}
	},
	{ timestamps: true }
)

module.exports = mongoose.model('Contact', ContactSchema)

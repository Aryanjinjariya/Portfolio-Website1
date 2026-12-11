const mongoose = require('mongoose')

const ServiceSchema = new mongoose.Schema(
	{
		number: {
			type: String,
			default: '01'
		},
		title: {
			type: String,
			required: true,
			trim: true
		},
		desc: {
			type: String,
			required: true,
			trim: true
		},
		icon: {
			type: String,
			default: 'FaCode'
		},
		points: {
			type: [String],
			default: []
		},
		color: {
			type: String,
			default: 'from-blue-500 to-cyan-500'
		}
	},
	{ timestamps: true }
)

module.exports = mongoose.model('Service', ServiceSchema)

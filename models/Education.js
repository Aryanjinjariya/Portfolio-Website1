const mongoose = require('mongoose')

const EducationSchema = new mongoose.Schema(
	{
		degree: {
			type: String,
			required: true,
			trim: true
		},
		field: {
			type: String,
			default: ''
		},
		institution: {
			type: String,
			required: true,
			trim: true
		},
		duration: {
			type: String,
			default: ''
		},
		description: {
			type: String,
			default: ''
		},
		subjects: {
			type: [String],
			default: []
		}
	},
	{ timestamps: true }
)

module.exports = mongoose.model('Education', EducationSchema)

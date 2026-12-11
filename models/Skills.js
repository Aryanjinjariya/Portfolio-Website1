const mongoose = require('mongoose')

const SkillSchema = new mongoose.Schema(
	{
		category: {
			type: String,
			required: true,
			trim: true
		},
		subtitle: {
			type: String,
			default: ''
		},
		categoryIcon: {
			type: String,
			default: 'FaCode'
		},
		name: {
			type: String,
			required: true,
			trim: true
		},
		icon: {
			type: String,
			default: 'FaCode'
		}
	},
	{ timestamps: true }
)

module.exports = mongoose.model('Skill', SkillSchema)

const mongoose = require('mongoose')

const AdminSchema = new mongoose.Schema({
	fullname: String,
	email: String,
	password: String,
	resetPasswordToken: {
		type: String,
		default: null
	},
	resetPasswordExpires: {
		type: Date,
		default: null
	}
})

module.exports = mongoose.model('Admin', AdminSchema)

const mongoose = require('mongoose')

const AboutSchema = new mongoose.Schema(
	{
		eyebrow: { type: String, default: 'Get to know me' },
		title: { type: String, default: 'About Me' },
		subtitle: { type: String, default: '' },
		introTitle: { type: String, default: 'Who I Am' },
		paragraphs: { type: [String], default: [] },

		quickInfo: [
			{
				label: String,
				value: String
			}
		],

		opportunityText: {
			type: String,
			default: 'Open to developer opportunities'
		},

		internshipTitle: { type: String, default: 'MERN Stack Developer Intern' },
		company: { type: String, default: 'BrainyBeam Technologies Pvt. Ltd.' },
		internshipLocation: { type: String, default: 'Ahmedabad, Gujarat' },
		internshipPeriod: { type: String, default: 'August 2024 – March 2025' },
		internshipDescription: { type: String, default: '' },

		educationTitle: { type: String, default: 'Bachelor of Engineering' },
		educationField: { type: String, default: 'Information Technology' },
		institution: {
			type: String,
			default: 'Gandhinagar Institute of Technology'
		},
		educationPeriod: { type: String, default: '2020 – 2024' },
		educationDescription: { type: String, default: '' },

		approachTitle: { type: String, default: 'My Approach' },
		highlightsHeading: { type: String, default: 'What Drives My Work' },
		highlights: [
			{
				title: String,
				description: String
			}
		],

		ctaTitle: { type: String, default: "Let's Build Something Great" },
		ctaDescription: { type: String, default: '' },
		ctaButtonText: { type: String, default: 'Get in Touch' },

		// Uploaded PDF URLs
		resumeUrl: { type: String, default: '' },
		cvUrl: { type: String, default: '' }
	},
	{ timestamps: true }
)

module.exports = mongoose.model('About', AboutSchema)

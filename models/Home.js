const mongoose = require('mongoose')

const HomeSchema = new mongoose.Schema(
	{
		eyebrow: { type: String, default: 'Junior Software Developer' },
		greeting: { type: String, default: "Hello, I'm" },
		firstName: { type: String, default: 'Aryan' },
		lastName: { type: String, default: 'Jinjariya.' },
		role: {
			type: String,
			default: 'MERN Stack Developer | React.js | Node.js'
		},
		heading: {
			type: String,
			default: 'Building modern experiences with MERN Stack.'
		},
		description: { type: String, default: '' },
		profileImage: { type: String, default: '' },

		primaryButtonText: {
			type: String,
			default: 'Explore My Projects'
		},
		primaryButtonLink: { type: String, default: '/projects' },
		secondaryButtonText: { type: String, default: 'Contact Me' },
		secondaryButtonLink: { type: String, default: '/contact' },

		githubUrl: {
			type: String,
			default: 'https://github.com/Aryanjinjariya'
		},
		linkedinUrl: {
			type: String,
			default: 'https://linkedin.com/in/aryan-jinjariya-807a23125'
		},

		socialHeading: { type: String, default: 'Find me on' },
		technologyHeading: {
			type: String,
			default: 'Technologies I Work With'
		},
		technologies: {
			type: [String],
			default: [
				'React.js',
				'Node.js',
				'Express.js',
				'MongoDB',
				'JavaScript',
				'Tailwind CSS'
			]
		},

		cardTitle: {
			type: String,
			default: 'Full-Stack Development'
		},
		cardSubtitle: {
			type: String,
			default: 'React · Node · MongoDB'
		},
		floatingTitle: {
			type: String,
			default: 'Creating with passion'
		},
		floatingSubtitle: {
			type: String,
			default: 'One project at a time.'
		}
	},
	{ timestamps: true }
)

module.exports = mongoose.model('Home', HomeSchema)

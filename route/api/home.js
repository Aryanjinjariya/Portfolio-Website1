const express = require('express')
const Home = require('../../models/Home')
const auth = require('../../middleware/auth')

const router = express.Router()

const defaultHome = {
	eyebrow: 'Junior Software Developer',
	greeting: "Hello, I'm",
	firstName: 'Aryan',
	lastName: 'Jinjariya.',
	role: 'MERN Stack Developer | React.js | Node.js',
	heading: 'Building modern experiences with MERN Stack.',
	description:
		"I'm a Full-Stack Developer focused on creating responsive, user-friendly web applications using React.js, Node.js, Express.js, and MongoDB. I enjoy solving problems, learning new technologies, and turning ideas into practical digital products.",
	profileImage: '',
	primaryButtonText: 'Explore My Projects',
	primaryButtonLink: '/projects',
	secondaryButtonText: 'Contact Me',
	secondaryButtonLink: '/contact',
	githubUrl: 'https://github.com/Aryanjinjariya',
	linkedinUrl: 'https://linkedin.com/in/aryan-jinjariya-807a23125',
	socialHeading: 'Find me on',
	technologyHeading: 'Technologies I Work With',
	technologies: [
		'React.js',
		'Node.js',
		'Express.js',
		'MongoDB',
		'JavaScript',
		'Tailwind CSS'
	],
	cardTitle: 'Full-Stack Development',
	cardSubtitle: 'React · Node · MongoDB',
	floatingTitle: 'Creating with passion',
	floatingSubtitle: 'One project at a time.'
}

const allowedFields = Object.keys(defaultHome)

// GET HOME CONTENT
router.get('/', async (req, res) => {
	try {
		let home = await Home.findOne()

		if (!home) {
			home = await Home.create(defaultHome)
		}

		res.status(200).json(home)
	} catch (error) {
		console.error('Get Home Error:', error)
		res.status(500).json({
			msg: 'Unable to fetch Home information.'
		})
	}
})

// UPDATE HOME CONTENT
router.put('/', auth, async (req, res) => {
	try {
		const updates = {}

		allowedFields.forEach(field => {
			if (req.body[field] !== undefined) {
				updates[field] = req.body[field]
			}
		})

		if (
			updates.technologies !== undefined &&
			(!Array.isArray(updates.technologies) ||
				!updates.technologies.every(item => typeof item === 'string'))
		) {
			return res.status(400).json({
				msg: 'Technologies must be an array of strings.'
			})
		}

		const home = await Home.findOneAndUpdate(
			{},
			{ $set: updates },
			{
				new: true,
				upsert: true,
				runValidators: true,
				setDefaultsOnInsert: true
			}
		)

		res.status(200).json({
			msg: 'Home information updated successfully.',
			home
		})
	} catch (error) {
		console.error('Update Home Error:', error)
		res.status(500).json({
			msg: 'Unable to update Home information.'
		})
	}
})

module.exports = router

const express = require('express')
const Home = require('../../models/Home')
const auth = require('../../middleware/auth')
const multer = require('multer')
const path = require('path')
const fs = require('fs')

const router = express.Router()

// DEFAULT HOME CONTENT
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
		'JavaScript',
		'Node.js',
		'Express.js',
		'MongoDB',
		'Tailwind CSS',
		'Redux Toolkit',
		'REST APIs',
		'JWT Authentication',
		'Git',
		'GitHub',
		'Postman'
	],
	cardTitle: 'Full-Stack Development',
	cardSubtitle: 'React · Node · MongoDB',
	floatingTitle: 'Creating with passion',
	floatingSubtitle: 'One project at a time.'
}

const allowedFields = Object.keys(defaultHome)

// IMAGE UPLOAD DIRECTORY
const uploadDirectory = path.join(__dirname, '../../upload/home')

if (!fs.existsSync(uploadDirectory)) {
	fs.mkdirSync(uploadDirectory, { recursive: true })
}

// MULTER STORAGE
const storage = multer.diskStorage({
	destination: (req, file, cb) => {
		cb(null, uploadDirectory)
	},
	filename: (req, file, cb) => {
		const extension = path.extname(file.originalname).toLowerCase()

		const filename = `profile-${Date.now()}-${Math.round(
			Math.random() * 1e9
		)}${extension}`

		cb(null, filename)
	}
})

// IMAGE VALIDATION
const fileFilter = (req, file, cb) => {
	const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
	const allowedExtensions = ['.jpg', '.jpeg', '.png', '.webp']

	const extension = path.extname(file.originalname).toLowerCase()

	if (
		allowedTypes.includes(file.mimetype) &&
		allowedExtensions.includes(extension)
	) {
		return cb(null, true)
	}

	cb(new Error('Only JPG, JPEG, PNG and WEBP images are allowed.'))
}

const upload = multer({
	storage,
	fileFilter,
	limits: {
		fileSize: 5 * 1024 * 1024
	}
})

// GET HOME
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
			msg: 'Unable to fetch Home information.',
			error: error.message
		})
	}
})

// UPLOAD AND AUTOMATICALLY SAVE PROFILE IMAGE
router.post(
	'/upload-image',
	auth,
	(req, res, next) => {
		upload.single('profileImage')(req, res, error => {
			if (error) {
				console.error('Multer Upload Error:', error)

				if (error instanceof multer.MulterError) {
					if (error.code === 'LIMIT_FILE_SIZE') {
						return res.status(400).json({
							msg: 'Image size must be less than 5 MB.'
						})
					}
				}

				return res.status(400).json({
					msg: error.message || 'Image upload failed.'
				})
			}

			next()
		})
	},
	async (req, res) => {
		let uploadedPath = null

		try {
			if (!req.file) {
				return res.status(400).json({
					msg: 'Please select an image to upload.'
				})
			}

			uploadedPath = req.file.path

			const imageUrl = `/upload/home/${req.file.filename}`

			// FIND EXISTING HOME DOCUMENT
			let home = await Home.findOne()

			// CREATE OR UPDATE HOME DOCUMENT
			if (!home) {
				home = new Home({
					...defaultHome,
					profileImage: imageUrl
				})
			} else {
				home.profileImage = imageUrl
			}

			// SAVE IMAGE URL IN MONGODB
			await home.save()

			console.log('Profile image saved:', imageUrl)

			return res.status(200).json({
				msg: 'Profile image uploaded and saved successfully!',
				imageUrl,
				home
			})
		} catch (error) {
			console.error('Profile Image Upload Error:', error)

			// REMOVE UPLOADED FILE IF DATABASE SAVE FAILS
			if (uploadedPath && fs.existsSync(uploadedPath)) {
				try {
					fs.unlinkSync(uploadedPath)
				} catch (fileError) {
					console.error('Uploaded File Cleanup Error:', fileError)
				}
			}

			return res.status(500).json({
				msg: 'Unable to save profile image.',
				error: error.message
			})
		}
	}
)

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

		let home = await Home.findOne()

		if (!home) {
			home = new Home({
				...defaultHome,
				...updates
			})
		} else {
			Object.assign(home, updates)
		}

		await home.save()

		return res.status(200).json({
			msg: 'Home information updated successfully.',
			home
		})
	} catch (error) {
		console.error('Update Home Error:', error)

		return res.status(500).json({
			msg: 'Unable to update Home information.',
			error: error.message
		})
	}
})

module.exports = router

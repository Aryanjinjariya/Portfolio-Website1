const express = require('express')
const Home = require('../../models/Home')
const auth = require('../../middleware/auth')
const path = require('path')
const { upload, saveFile, deleteFile } = require('../../middleware/gridfs')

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

const getSafeImageId = imageUrl => {
	if (!imageUrl) return null

	const match = String(imageUrl).match(/^\/api\/files\/([a-f\d]{24})$/i)
	return match ? match[1] : null
}

// GET HOME
router.get('/', async (req, res) => {
	try {
		let home = await Home.findOne()

		if (!home) {
			home = await Home.create(defaultHome)
		}

		return res.status(200).json(home)
	} catch (error) {
		console.error('Get Home Error:', error)

		return res.status(500).json({
			msg: 'Unable to fetch Home information.'
		})
	}
})

// UPLOAD PROFILE IMAGE TO GRIDFS
router.post(
	'/upload-image',
	auth,
	(req, res, next) => {
		upload.single('profileImage')(req, res, error => {
			if (error) {
				return res.status(400).json({
					msg: error.message || 'Image upload failed.'
				})
			}

			next()
		})
	},
	async (req, res) => {
		let newFileId = null

		try {
			if (!req.file) {
				return res.status(400).json({
					msg: 'Please select a profile image.'
				})
			}

			const extension = path.extname(req.file.originalname).toLowerCase()
			const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
			const allowedExtensions = ['.jpg', '.jpeg', '.png', '.webp']

			if (
				!allowedTypes.includes(req.file.mimetype) ||
				!allowedExtensions.includes(extension)
			) {
				return res.status(400).json({
					msg: 'Only JPG, JPEG, PNG and WEBP images are allowed.'
				})
			}

			const home = await Home.findOne()
			const oldFileId = getSafeImageId(home?.profileImage)

			newFileId = await saveFile(
				req.file.buffer,
				`profile-${Date.now()}${extension}`,
				req.file.mimetype,
				{
					type: 'profileImage',
					originalName: req.file.originalname
				}
			)

			const imageUrl = `/api/files/${newFileId}`

			let updatedHome

			if (!home) {
				updatedHome = await Home.create({
					...defaultHome,
					profileImage: imageUrl
				})
			} else {
				home.profileImage = imageUrl
				updatedHome = await home.save()
			}

			// Delete previous GridFS image only after successful update
			if (oldFileId && oldFileId !== String(newFileId)) {
				await deleteFile(oldFileId)
			}

			return res.status(200).json({
				msg: 'Profile image uploaded successfully.',
				imageUrl,
				home: updatedHome
			})
		} catch (error) {
			if (newFileId) {
				await deleteFile(newFileId)
			}

			console.error('GridFS Profile Upload Error:', error)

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

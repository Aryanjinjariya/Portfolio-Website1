const express = require('express')
const Project = require('../../models/Project')
const auth = require('../../middleware/auth')
const mongoose = require('mongoose')
const path = require('path')
const { upload, saveFile } = require('../../middleware/gridfs')

const router = express.Router()

// Use the same upload folder as server.js
const uploadPath = path.join(__dirname, '../../upload')

fs.mkdirSync(uploadPath, { recursive: true })

// Image upload configuration
const storage = multer.diskStorage({
	destination: (req, file, cb) => {
		cb(null, uploadPath)
	},
	filename: (req, file, cb) => {
		const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_')
		cb(null, `${Date.now()}-${safeName}`)
	}
})

const upload = multer({
	storage,
	limits: {
		fileSize: 5 * 1024 * 1024
	},
	fileFilter: (req, file, cb) => {
		if (file.mimetype.startsWith('image/')) {
			return cb(null, true)
		}
		cb(new Error('Only image files are allowed'))
	}
})

// ADD PROJECT

// ADD PROJECT
router.post(
	'/',
	auth,
	(req, res, next) => {
		upload.single('image')(req, res, error => {
			if (error) {
				return res.status(400).json({
					success: false,
					msg: error.message || 'Image upload failed.'
				})
			}
			next()
		})
	},
	async (req, res) => {
		try {
			if (!req.file) {
				return res.status(400).json({
					success: false,
					msg: 'Image is required.'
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
					success: false,
					msg: 'Only JPG, JPEG, PNG and WEBP images are allowed.'
				})
			}

			const fileId = await saveFile(
				req.file.buffer,
				`project-${Date.now()}${extension}`,
				req.file.mimetype,
				{
					type: 'projectImage',
					originalName: req.file.originalname
				}
			)

			const project = new Project({
				title: req.body.title,
				description: req.body.description,
				image: `/api/files/${fileId}`,
				category: req.body.category,
				techstack: req.body.techstack,
				githublink: req.body.githublink,
				livelink: req.body.livelink
			})

			await project.save()

			return res.status(201).json({
				success: true,
				project
			})
		} catch (error) {
			console.error('ADD PROJECT ERROR:', error)

			return res.status(500).json({
				success: false,
				msg: 'Unable to add project.'
			})
		}
	}
)

// GET ALL PROJECTS
router.get('/', async (req, res) => {
	try {
		const projects = await Project.find().sort({ createdAt: -1 })
		return res.status(200).json(projects)
	} catch (err) {
		console.error('GET PROJECTS ERROR:', err)

		return res.status(500).json({
			success: false,
			msg: 'Unable to fetch projects'
		})
	}
})

// GET SINGLE PROJECT
// GET SINGLE PROJECT (PUBLIC)
router.get('/:id', async (req, res) => {
	try {
		if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
			return res.status(400).json({
				success: false,
				msg: 'Invalid project ID'
			})
		}

		const project = await Project.findById(req.params.id)

		if (!project) {
			return res.status(404).json({
				success: false,
				msg: 'Project not found'
			})
		}

		return res.status(200).json(project)
	} catch (err) {
		console.error('GET SINGLE PROJECT ERROR:', err)

		return res.status(500).json({
			success: false,
			msg: 'Server error'
		})
	}
})

// UPDATE PROJECT

// UPDATE PROJECT
router.put(
	'/edit/:id',
	auth,
	(req, res, next) => {
		upload.single('image')(req, res, error => {
			if (error) {
				return res.status(400).json({
					success: false,
					msg: error.message || 'Image upload failed.'
				})
			}
			next()
		})
	},
	async (req, res) => {
		try {
			if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
				return res.status(400).json({
					success: false,
					msg: 'Invalid project ID.'
				})
			}

			const project = await Project.findById(req.params.id)

			if (!project) {
				return res.status(404).json({
					success: false,
					msg: 'Project not found.'
				})
			}

			const {
				title,
				description,
				category,
				techStack,
				techstack,
				githubLink,
				githublink,
				liveLink,
				livelink
			} = req.body

			project.title = title ?? project.title
			project.description = description ?? project.description
			project.category = category ?? project.category
			project.techstack = techStack ?? techstack ?? project.techstack
			project.githublink = githubLink ?? githublink ?? project.githublink
			project.livelink = liveLink ?? livelink ?? project.livelink

			if (req.file) {
				const extension = path.extname(req.file.originalname).toLowerCase()
				const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
				const allowedExtensions = ['.jpg', '.jpeg', '.png', '.webp']

				if (
					!allowedTypes.includes(req.file.mimetype) ||
					!allowedExtensions.includes(extension)
				) {
					return res.status(400).json({
						success: false,
						msg: 'Only JPG, JPEG, PNG and WEBP images are allowed.'
					})
				}

				const fileId = await saveFile(
					req.file.buffer,
					`project-${Date.now()}${extension}`,
					req.file.mimetype,
					{
						type: 'projectImage',
						originalName: req.file.originalname
					}
				)

				project.image = `/api/files/${fileId}`
			}

			await project.save()

			return res.status(200).json({
				success: true,
				msg: 'Project updated successfully.',
				project
			})
		} catch (error) {
			console.error('UPDATE PROJECT ERROR:', error)

			return res.status(500).json({
				success: false,
				msg: 'Unable to update project.'
			})
		}
	}
)

// DELETE PROJECT
router.delete('/:id', auth, async (req, res) => {
	try {
		if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
			return res.status(400).json({
				success: false,
				msg: 'Invalid project ID'
			})
		}

		const project = await Project.findByIdAndDelete(req.params.id)

		if (!project) {
			return res.status(404).json({
				success: false,
				msg: 'Project not found'
			})
		}

		return res.status(200).json({
			success: true,
			msg: 'Project deleted successfully'
		})
	} catch (err) {
		console.error('DELETE PROJECT ERROR:', err)

		return res.status(500).json({
			success: false,
			msg: 'Unable to delete project'
		})
	}
})

module.exports = router

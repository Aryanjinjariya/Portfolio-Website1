const express = require('express')
const Project = require('../../models/Project')
const multer = require('multer')
const auth = require('../../middleware/auth')
const mongoose = require('mongoose')
const path = require('path')
const fs = require('fs')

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
router.post('/', auth, upload.single('image'), async (req, res) => {
	try {
		if (!req.file) {
			return res.status(400).json({
				success: false,
				msg: 'Image is required'
			})
		}

		const project = new Project({
			title: req.body.title,
			description: req.body.description,
			image: `/upload/${req.file.filename}`,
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
	} catch (err) {
		console.error('ADD PROJECT ERROR:', err)

		return res.status(500).json({
			success: false,
			msg: 'Unable to add project'
		})
	}
})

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
router.put('/edit/:id', auth, upload.single('image'), async (req, res) => {
	try {
		const project = await Project.findById(req.params.id)

		if (!project) {
			return res.status(404).json({
				success: false,
				msg: 'Project not found'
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
			project.image = `/upload/${req.file.filename}`
		}

		await project.save()

		return res.status(200).json({
			success: true,
			msg: 'Project updated successfully',
			project
		})
	} catch (err) {
		console.error('UPDATE PROJECT ERROR:', err)

		return res.status(500).json({
			success: false,
			msg: 'Unable to update project'
		})
	}
})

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

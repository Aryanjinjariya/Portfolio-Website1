const express = require('express')
const Project = require('../../models/Project')
const multer = require('multer')
const auth = require('../../middleware/auth')
const mongoose = require('mongoose')

const router = express.Router()

// ===========================
// IMAGE UPLOAD CONFIG
// ===========================
const storage = multer.diskStorage({
	destination: (req, file, cb) => {
		cb(null, 'upload/')
	},
	filename: (req, file, cb) => {
		cb(null, Date.now() + '-' + file.originalname)
	}
})

const upload = multer({ storage })

// ===========================
// ADD PROJECT (ADMIN)
// ===========================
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

// ===========================
// GET ALL PROJECTS (PUBLIC)
// ===========================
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

// ===========================
// GET SINGLE PROJECT (PUBLIC)
// ===========================
router.get('/:id', async (req, res) => {
	try {
		const { id } = req.params

		if (!mongoose.Types.ObjectId.isValid(id)) {
			return res.status(400).json({
				success: false,
				msg: 'Invalid project ID'
			})
		}

		const project = await Project.findById(id)

		if (!project) {
			return res.status(404).json({
				success: false,
				msg: 'Project not found'
			})
		}

		return res.status(200).json({
			success: true,
			project
		})
	} catch (err) {
		console.error('GET SINGLE PROJECT ERROR:', err)

		return res.status(500).json({
			success: false,
			msg: 'Unable to fetch project'
		})
	}
})

// ===========================
// UPDATE PROJECT (ADMIN)
// ===========================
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

// ===========================
// DELETE PROJECT (ADMIN)
// ===========================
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

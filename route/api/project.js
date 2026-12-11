const express = require('express')
const Project = require('../../models/Project')
const multer = require('multer')
const auth = require('../../middleware/auth')

const router = express.Router()

// Image Upload Config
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
			return res.status(400).json({ msg: 'Image is required' })
		}

		const project = new Project({
			title: req.body.title,
			description: req.body.description,
			image: req.file.filename ? `/upload/${req.file.filename}` : '',
			category: req.body.category,
			techstack: req.body.techstack,
			githublink: req.body.githublink,
			livelink: req.body.livelink
		})

		await project.save()
		res.json(project)
	} catch (err) {
		console.error(err)
		res.status(500).send('Server Error')
	}
})

/* ==============================
   VIEW PROJECT (SEPARATE ROUTE)
============================== */
router.get('/view/:id', async (req, res) => {
	try {
		const project = await Project.findById(req.params.id)

		if (!project) {
			return res.status(404).json({ msg: 'Project not found' })
		}

		res.json(project)
	} catch (err) {
		console.error(err)
		res.status(500).json({ msg: 'Server error' })
	}
})

// ===========================
// GET ALL PROJECTS (PUBLIC)
// ===========================
router.get('/', async (req, res) => {
	try {
		const projects = await Project.find()
		res.json(projects)
	} catch (err) {
		res.status(500).send('Server Error')
	}
})
// ===========================
// UPDATE PROJECT (ADMIN)
// ===========================
router.put('/edit/:id', auth, upload.single('image'), async (req, res) => {
	try {
		const project = await Project.findById(req.params.id)

		if (!project) {
			return res.status(404).json({ msg: 'Project not found' })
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

		// Update image only when a replacement is uploaded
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
			msg: 'Unable to update project',
			error: err.message
		})
	}
})
// ===========================
// DELETE PROJECT (ADMIN)
// ===========================
router.delete('/:id', auth, async (req, res) => {
	try {
		await Project.findByIdAndDelete(req.params.id)
		res.json('Project Deleted')
	} catch (err) {
		res.status(500).send('Server Error')
	}
})

module.exports = router

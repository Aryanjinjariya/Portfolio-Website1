const express = require('express')
const Project = require('../../models/Project')
const auth = require('../../middleware/auth')
const mongoose = require('mongoose')
const path = require('path')
const { upload, saveFile, deleteFile } = require('../../middleware/gridfs')

const router = express.Router()

const getImageId = imageUrl => {
	if (!imageUrl) return null

	const match = String(imageUrl).match(/^\/api\/files\/([a-f\d]{24})$/i)
	return match ? match[1] : null
}

const uploadProjectImage = (req, res, next) => {
	upload.single('image')(req, res, error => {
		if (error) {
			return res.status(400).json({
				success: false,
				msg: error.message || 'Image upload failed.'
			})
		}

		next()
	})
}

const validateImage = file => {
	const extension = path.extname(file.originalname).toLowerCase()
	const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
	const allowedExtensions = ['.jpg', '.jpeg', '.png', '.webp']

	return (
		allowedTypes.includes(file.mimetype) &&
		allowedExtensions.includes(extension)
	)
}

// ADD PROJECT
router.post('/', auth, uploadProjectImage, async (req, res) => {
	let newFileId = null

	try {
		if (!req.file) {
			return res.status(400).json({
				success: false,
				msg: 'Image is required.'
			})
		}

		if (!validateImage(req.file)) {
			return res.status(400).json({
				success: false,
				msg: 'Only JPG, JPEG, PNG and WEBP images are allowed.'
			})
		}

		const extension = path.extname(req.file.originalname).toLowerCase()

		newFileId = await saveFile(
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
			image: `/api/files/${newFileId}`,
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
		if (newFileId) {
			await deleteFile(newFileId)
		}

		console.error('ADD PROJECT ERROR:', error)

		return res.status(500).json({
			success: false,
			msg: 'Unable to add project.'
		})
	}
})

// GET ALL PROJECTS
router.get('/', async (req, res) => {
	try {
		const projects = await Project.find().sort({ createdAt: -1 })

		return res.status(200).json(projects)
	} catch (error) {
		console.error('GET PROJECTS ERROR:', error)

		return res.status(500).json({
			success: false,
			msg: 'Unable to fetch projects.'
		})
	}
})

// GET SINGLE PROJECT
router.get('/:id', async (req, res) => {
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

		return res.status(200).json(project)
	} catch (error) {
		console.error('GET SINGLE PROJECT ERROR:', error)

		return res.status(500).json({
			success: false,
			msg: 'Server error.'
		})
	}
})

// UPDATE PROJECT
router.put('/edit/:id', auth, uploadProjectImage, async (req, res) => {
	let newFileId = null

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

		const oldFileId = getImageId(project.image)

		if (req.file) {
			if (!validateImage(req.file)) {
				return res.status(400).json({
					success: false,
					msg: 'Only JPG, JPEG, PNG and WEBP images are allowed.'
				})
			}

			const extension = path.extname(req.file.originalname).toLowerCase()

			newFileId = await saveFile(
				req.file.buffer,
				`project-${Date.now()}${extension}`,
				req.file.mimetype,
				{
					type: 'projectImage',
					originalName: req.file.originalname
				}
			)

			project.image = `/api/files/${newFileId}`
		}

		await project.save()

		// Delete old GridFS image after successful database update
		if (newFileId && oldFileId && oldFileId !== String(newFileId)) {
			await deleteFile(oldFileId)
		}

		return res.status(200).json({
			success: true,
			msg: 'Project updated successfully.',
			project
		})
	} catch (error) {
		if (newFileId) {
			await deleteFile(newFileId)
		}

		console.error('UPDATE PROJECT ERROR:', error)

		return res.status(500).json({
			success: false,
			msg: 'Unable to update project.'
		})
	}
})

// DELETE PROJECT
router.delete('/:id', auth, async (req, res) => {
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

		const imageId = getImageId(project.image)

		await Project.findByIdAndDelete(req.params.id)

		if (imageId) {
			await deleteFile(imageId)
		}

		return res.status(200).json({
			success: true,
			msg: 'Project deleted successfully.'
		})
	} catch (error) {
		console.error('DELETE PROJECT ERROR:', error)

		return res.status(500).json({
			success: false,
			msg: 'Unable to delete project.'
		})
	}
})

module.exports = router

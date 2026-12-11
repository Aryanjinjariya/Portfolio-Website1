const express = require('express')
const Service = require('../../models/Service')
const auth = require('../../middleware/auth')

const router = express.Router()

router.get('/', async (req, res) => {
	try {
		const services = await Service.find().sort({ createdAt: 1 })
		res.json(services)
	} catch (err) {
		console.error(err)
		res.status(500).json({ msg: 'Unable to fetch services' })
	}
})

router.post('/', auth, async (req, res) => {
	try {
		const { title, desc } = req.body

		if (!title?.trim() || !desc?.trim()) {
			return res.status(400).json({
				msg: 'Title and description are required'
			})
		}

		const service = await Service.create(req.body)
		res.status(201).json({ success: true, service })
	} catch (err) {
		console.error(err)
		res.status(500).json({ msg: 'Unable to create service' })
	}
})

router.put('/:id', auth, async (req, res) => {
	try {
		const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
			new: true,
			runValidators: true
		})

		if (!service) {
			return res.status(404).json({ msg: 'Service not found' })
		}

		res.json({ success: true, service })
	} catch (err) {
		console.error(err)
		res.status(500).json({ msg: 'Unable to update service' })
	}
})

router.delete('/:id', auth, async (req, res) => {
	try {
		const service = await Service.findByIdAndDelete(req.params.id)

		if (!service) {
			return res.status(404).json({ msg: 'Service not found' })
		}

		res.json({ success: true, msg: 'Service deleted successfully' })
	} catch (err) {
		console.error(err)
		res.status(500).json({ msg: 'Unable to delete service' })
	}
})

module.exports = router

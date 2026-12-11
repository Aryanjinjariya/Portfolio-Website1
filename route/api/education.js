const express = require('express')
const Education = require('../../models/Education')
const auth = require('../../middleware/auth')

const router = express.Router()

router.get('/', async (req, res) => {
	try {
		const education = await Education.find().sort({ createdAt: 1 })
		res.json(education)
	} catch (err) {
		console.error(err)
		res.status(500).json({ msg: 'Unable to fetch education' })
	}
})

router.post('/', auth, async (req, res) => {
	try {
		const { degree, institution } = req.body

		if (!degree?.trim() || !institution?.trim()) {
			return res.status(400).json({
				msg: 'Degree and institution are required'
			})
		}

		const education = await Education.create(req.body)
		res.status(201).json({ success: true, education })
	} catch (err) {
		console.error(err)
		res.status(500).json({ msg: 'Unable to create education' })
	}
})

router.put('/:id', auth, async (req, res) => {
	try {
		const education = await Education.findByIdAndUpdate(
			req.params.id,
			req.body,
			{ new: true, runValidators: true }
		)

		if (!education) {
			return res.status(404).json({ msg: 'Education not found' })
		}

		res.json({ success: true, education })
	} catch (err) {
		console.error(err)
		res.status(500).json({ msg: 'Unable to update education' })
	}
})

router.delete('/:id', auth, async (req, res) => {
	try {
		const education = await Education.findByIdAndDelete(req.params.id)

		if (!education) {
			return res.status(404).json({ msg: 'Education not found' })
		}

		res.json({ success: true, msg: 'Education deleted successfully' })
	} catch (err) {
		console.error(err)
		res.status(500).json({ msg: 'Unable to delete education' })
	}
})

module.exports = router

const express = require('express')
const Skill = require('../../models/Skills')
const auth = require('../../middleware/auth')

const router = express.Router()

router.get('/', async (req, res) => {
	try {
		const skills = await Skill.find().sort({ createdAt: 1 })
		res.json(skills)
	} catch (err) {
		console.error(err)
		res.status(500).json({ msg: 'Unable to fetch skills' })
	}
})

router.post('/', auth, async (req, res) => {
	try {
		const { category, name } = req.body

		if (!category?.trim() || !name?.trim()) {
			return res.status(400).json({
				msg: 'Category and skill name are required'
			})
		}

		const skill = await Skill.create(req.body)
		res.status(201).json({ success: true, skill })
	} catch (err) {
		console.error(err)
		res.status(500).json({ msg: 'Unable to create skill' })
	}
})

router.put('/:id', auth, async (req, res) => {
	try {
		const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
			new: true,
			runValidators: true
		})

		if (!skill) {
			return res.status(404).json({ msg: 'Skill not found' })
		}

		res.json({ success: true, skill })
	} catch (err) {
		console.error(err)
		res.status(500).json({ msg: 'Unable to update skill' })
	}
})

router.delete('/:id', auth, async (req, res) => {
	try {
		const skill = await Skill.findByIdAndDelete(req.params.id)

		if (!skill) {
			return res.status(404).json({ msg: 'Skill not found' })
		}

		res.json({ success: true, msg: 'Skill deleted successfully' })
	} catch (err) {
		console.error(err)
		res.status(500).json({ msg: 'Unable to delete skill' })
	}
})

module.exports = router

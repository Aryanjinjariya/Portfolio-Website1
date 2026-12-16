const express = require('express')
const About = require('../../models/About')
const auth = require('../../middleware/auth')
const multer = require('multer')
const path = require('path')
const fs = require('fs')

const { upload, saveFile } = require('../../middleware/gridfs')

const router = express.Router()

const uploadDirectory = path.join(__dirname, '../../upload/about')

if (!fs.existsSync(uploadDirectory)) {
	fs.mkdirSync(uploadDirectory, { recursive: true })
}

const storage = multer.diskStorage({
	destination: (req, file, cb) => {
		cb(null, uploadDirectory)
	},
	filename: (req, file, cb) => {
		const extension = path.extname(file.originalname).toLowerCase()
		const fileName = `${file.fieldname}-${Date.now()}${extension}`
		cb(null, fileName)
	}
})

const fileFilter = (req, file, cb) => {
	const extension = path.extname(file.originalname).toLowerCase()

	if (file.mimetype === 'application/pdf' && extension === '.pdf') {
		return cb(null, true)
	}

	cb(new Error('Only PDF files are allowed.'))
}

const upload = multer({
	storage,
	fileFilter,
	limits: {
		fileSize: 10 * 1024 * 1024
	}
})

const defaultAbout = {
	eyebrow: 'Get to know me',
	title: 'About Me',
	subtitle:
		'A developer who enjoys transforming ideas into useful digital experiences through technology, creativity, and continuous learning.',
	introTitle: 'Who I Am',
	paragraphs: [
		"Hi, I'm Aryan Jinjariya, a Full-Stack Developer specializing in the MERN stack. I have completed my Bachelor of Engineering in Information Technology and enjoy developing modern, responsive, and user-friendly web applications.",
		'I have practical development experience through my MERN Stack Developer internship at BrainyBeam Technologies Pvt. Ltd., Ahmedabad, where I gained exposure to full-stack web development.',
		'Alongside my internship experience, I continue to strengthen my skills by building hands-on projects involving frontend interfaces, REST APIs, authentication, database integration, and complete application workflows.',
		'My goal is to create reliable software, write better code, and grow as a developer by working on meaningful real-world problems.'
	],
	quickInfo: [
		{ label: 'Name', value: 'Aryan Jinjariya' },
		{ label: 'Role', value: 'Full-Stack Developer' },
		{ label: 'Specialization', value: 'MERN Stack' },
		{ label: 'Education', value: 'B.E. Information Technology' },
		{ label: 'Location', value: 'Gujarat, India' }
	],
	opportunityText: 'Open to developer opportunities',
	internshipTitle: 'MERN Stack Developer Intern',
	company: 'BrainyBeam Technologies Pvt. Ltd.',
	internshipLocation: 'Ahmedabad, Gujarat',
	internshipPeriod: 'August 2024 – March 2025',
	internshipDescription:
		'Gained practical exposure to MERN stack development and full-stack application workflows, strengthening my understanding of frontend and backend technologies.',
	educationTitle: 'Bachelor of Engineering',
	educationField: 'Information Technology',
	institution: 'Gandhinagar Institute of Technology',
	educationPeriod: '2020 – 2024',
	educationDescription:
		'Completed engineering studies with a foundation in programming, computer science, software development, and information technology.',
	approachTitle: 'My Approach',
	highlightsHeading: 'What Drives My Work',
	highlights: [
		{
			title: 'Clean Development',
			description:
				'Writing readable, reusable, and maintainable code with a focus on practical solutions.'
		},
		{
			title: 'Full-Stack Development',
			description:
				'Building complete web applications with React, Node.js, Express, and MongoDB.'
		},
		{
			title: 'Continuous Learning',
			description:
				'Exploring modern technologies, improving development skills, and learning through hands-on projects.'
		}
	],
	ctaTitle: "Let's Build Something Great",
	ctaDescription:
		"I'm interested in opportunities where I can contribute my development skills, learn from a team, and build meaningful software.",
	ctaButtonText: 'Get in Touch',
	resumeUrl: '',
	cvUrl: ''
}

const allowedFields = Object.keys(defaultAbout)

// GET ABOUT
router.get('/', async (req, res) => {
	try {
		let about = await About.findOne()

		if (!about) {
			about = await About.create(defaultAbout)
		}

		res.status(200).json(about)
	} catch (error) {
		console.error('Get About Error:', error)
		res.status(500).json({ msg: 'Unable to fetch About information.' })
	}
})

// UPDATE ABOUT TEXT
router.put('/', auth, async (req, res) => {
	try {
		const updates = {}

		allowedFields.forEach(field => {
			if (req.body[field] !== undefined) {
				updates[field] = req.body[field]
			}
		})

		const about = await About.findOneAndUpdate(
			{},
			{ $set: updates },
			{
				new: true,
				upsert: true,
				runValidators: true,
				setDefaultsOnInsert: true
			}
		)

		res.status(200).json({
			msg: 'About information updated successfully.',
			about
		})
	} catch (error) {
		console.error('Update About Error:', error)
		res.status(500).json({ msg: 'Unable to update About information.' })
	}
})

// UPLOAD RESUME OR CV

// UPLOAD RESUME OR CV TO MONGODB GRIDFS
const uploadDocument = (fieldName, urlField) => {
	return [
		auth,
		(req, res, next) => {
			upload.single(fieldName)(req, res, error => {
				if (error) {
					return res.status(400).json({
						msg: error.message || 'PDF upload failed.'
					})
				}
				next()
			})
		},
		async (req, res) => {
			try {
				if (!req.file) {
					return res.status(400).json({
						msg: 'Please select a PDF file.'
					})
				}

				const extension = path.extname(req.file.originalname).toLowerCase()

				if (req.file.mimetype !== 'application/pdf' || extension !== '.pdf') {
					return res.status(400).json({
						msg: 'Only PDF files are allowed.'
					})
				}

				const fileId = await saveFile(
					req.file.buffer,
					`${fieldName}-${Date.now()}.pdf`,
					'application/pdf',
					{
						type: fieldName,
						originalName: req.file.originalname
					}
				)

				const fileUrl = `/api/files/${fileId}`

				let about = await About.findOne()

				if (!about) {
					about = new About(defaultAbout)
				}

				about[urlField] = fileUrl
				await about.save()

				return res.status(200).json({
					msg: `${fieldName === 'resume' ? 'Resume' : 'CV'} uploaded successfully.`,
					url: fileUrl,
					about
				})
			} catch (error) {
				console.error('GridFS PDF Upload Error:', error)

				return res.status(500).json({
					msg: 'Unable to upload PDF.',
					error: error.message
				})
			}
		}
	]
}

router.post('/upload/resume', ...uploadDocument('resume', 'resumeUrl'))
router.post('/upload/cv', ...uploadDocument('cv', 'cvUrl'))

// HANDLE MULTER ERRORS
router.use((error, req, res, next) => {
	console.error('About Route Error:', error)
	res.status(400).json({
		msg: error.message || 'Something went wrong.'
	})
})

module.exports = router

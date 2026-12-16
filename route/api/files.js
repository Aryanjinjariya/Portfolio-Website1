const express = require('express')
const { getBucket, ObjectId } = require('../../middleware/gridfs')

const router = express.Router()

// DISPLAY IMAGE OR PDF FROM MONGODB GRIDFS
router.get('/:id', async (req, res) => {
	try {
		const { id } = req.params

		if (!ObjectId.isValid(id)) {
			return res.status(400).json({
				msg: 'Invalid file ID.'
			})
		}

		const bucket = getBucket()
		const fileId = new ObjectId(id)

		const files = await bucket.find({ _id: fileId }).toArray()

		if (!files.length) {
			return res.status(404).json({
				msg: 'File not found.'
			})
		}

		const file = files[0]

		res.set('Content-Type', file.contentType || 'application/octet-stream')
		res.set('Content-Disposition', 'inline')
		res.set('Cache-Control', 'public, max-age=31536000, immutable')

		const downloadStream = bucket.openDownloadStream(fileId)

		downloadStream.on('error', error => {
			console.error('GridFS Download Error:', error)
			if (!res.headersSent) {
				res.status(500).end('Unable to retrieve file.')
			} else {
				res.destroy(error)
			}
		})

		downloadStream.pipe(res)
	} catch (error) {
		console.error('File Retrieval Error:', error)

		if (!res.headersSent) {
			res.status(500).json({
				msg: 'Unable to retrieve file.'
			})
		}
	}
})

module.exports = router

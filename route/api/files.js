const express = require('express')
const { getBucket, ObjectId } = require('../../middleware/gridfs')

const router = express.Router()

// DISPLAY OR DOWNLOAD IMAGE / PDF FROM GRIDFS
router.get('/:id', async (req, res) => {
	try {
		const { id } = req.params

		if (!ObjectId.isValid(id)) {
			return res.status(400).json({ msg: 'Invalid file ID.' })
		}

		const fileId = new ObjectId(id)
		const bucket = getBucket()

		const files = await bucket.find({ _id: fileId }).toArray()

		if (!files.length) {
			return res.status(404).json({ msg: 'File not found.' })
		}

		const file = files[0]
		const isDownload = req.query.download === '1'

		const filename = String(
			file.metadata?.originalName || file.filename || 'document'
		).replace(/["\r\n]/g, '_')

		res.set({
			'Content-Type': file.contentType || 'application/octet-stream',
			'Content-Disposition': `${isDownload ? 'attachment' : 'inline'}; filename="${filename}"`,
			'Cache-Control': 'public, max-age=31536000, immutable',
			'X-Content-Type-Options': 'nosniff'
		})

		const stream = bucket.openDownloadStream(fileId)

		stream.on('error', error => {
			console.error('GridFS Download Error:', error.message)

			if (!res.headersSent) {
				res.status(500).end('Unable to retrieve file.')
			} else {
				res.destroy(error)
			}
		})

		stream.pipe(res)
	} catch (error) {
		console.error('File Retrieval Error:', error.message)

		if (!res.headersSent) {
			res.status(500).json({
				msg: 'Unable to retrieve file.'
			})
		}
	}
})

module.exports = router

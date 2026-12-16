const mongoose = require('mongoose')
const multer = require('multer')
const { GridFSBucket, ObjectId } = require('mongodb')
const path = require('path')

const BUCKET_NAME = 'portfolioFiles'

const upload = multer({
	storage: multer.memoryStorage(),

	limits: {
		fileSize: 10 * 1024 * 1024
	},

	fileFilter: (req, file, cb) => {
		const extension = path.extname(file.originalname).toLowerCase()

		const isPDF = file.mimetype === 'application/pdf' && extension === '.pdf'

		const isImage =
			['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype) &&
			['.jpg', '.jpeg', '.png', '.webp'].includes(extension)

		if (isPDF || isImage) {
			return cb(null, true)
		}

		return cb(new Error('Only PDF, JPG, JPEG, PNG and WEBP files are allowed.'))
	}
})

const getBucket = () => {
	if (mongoose.connection.readyState !== 1 || !mongoose.connection.db) {
		throw new Error('MongoDB is not connected. Cannot access GridFS.')
	}

	return new GridFSBucket(mongoose.connection.db, {
		bucketName: BUCKET_NAME
	})
}

// SAVE FILE TO MONGODB GRIDFS
const saveFile = (buffer, filename, contentType, metadata = {}) => {
	return new Promise((resolve, reject) => {
		try {
			if (!Buffer.isBuffer(buffer)) {
				return reject(new Error('Invalid file buffer.'))
			}

			const bucket = getBucket()

			const stream = bucket.openUploadStream(filename, {
				contentType,
				metadata
			})

			stream.on('error', reject)

			stream.on('finish', () => {
				resolve(stream.id)
			})

			stream.end(buffer)
		} catch (error) {
			reject(error)
		}
	})
}

// DELETE FILE FROM GRIDFS
const deleteFile = async fileId => {
	try {
		if (!fileId || !ObjectId.isValid(String(fileId))) {
			return
		}

		const bucket = getBucket()

		await bucket.delete(new ObjectId(String(fileId)))
	} catch (error) {
		console.error('GridFS Delete Error:', error.message)
	}
}

module.exports = {
	upload,
	saveFile,
	deleteFile,
	getBucket,
	ObjectId
}

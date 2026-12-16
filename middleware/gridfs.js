const mongoose = require('mongoose')
const multer = require('multer')
const { GridFSBucket, ObjectId } = require('mongodb')

const BUCKET_NAME = 'portfolioFiles'

const upload = multer({
	storage: multer.memoryStorage(),
	limits: {
		fileSize: 10 * 1024 * 1024
	}
})

const getBucket = () => {
	if (!mongoose.connection.db) {
		throw new Error('MongoDB is not connected.')
	}

	return new GridFSBucket(mongoose.connection.db, {
		bucketName: BUCKET_NAME
	})
}

const saveFile = (buffer, filename, contentType, metadata = {}) => {
	return new Promise((resolve, reject) => {
		try {
			const bucket = getBucket()

			const stream = bucket.openUploadStream(filename, {
				contentType,
				metadata
			})

			stream.on('error', reject)
			stream.on('finish', () => resolve(stream.id))

			stream.end(buffer)
		} catch (error) {
			reject(error)
		}
	})
}

const deleteFile = async fileId => {
	try {
		if (!fileId || !ObjectId.isValid(String(fileId))) return

		const bucket = getBucket()
		await bucket.delete(new ObjectId(String(fileId)))
	} catch (error) {
		if (error.code !== 'ENOENT') {
			console.error('GridFS Delete Error:', error.message)
		}
	}
}

module.exports = {
	upload,
	saveFile,
	deleteFile,
	getBucket,
	ObjectId
}

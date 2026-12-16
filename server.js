const express = require('express')
const connectDB = require('./config/db')
const cors = require('cors')
require('dotenv').config()

const app = express()

// Allowed frontend origins
const allowedOrigins = [
	'https://portfolio-website1-zeta-eight.vercel.app',
	'https://portfolio1-tau-green.vercel.app',
	'http://localhost:5173'
]

// CORS
app.use(
	cors({
		origin: (origin, callback) => {
			if (!origin || allowedOrigins.includes(origin)) {
				return callback(null, true)
			}

			console.log('Blocked by CORS:', origin)
			return callback(new Error('Not allowed by CORS'))
		},
		credentials: true,
		methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
		allowedHeaders: ['Content-Type', 'Authorization', 'x-auth-token']
	})
)

// Body parsers
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use('/api/register-admin', require('./route/api/register-Admin'))
app.use('/api/login-admin', require('./route/api/login-Admin'))
app.use('/api/contact', require('./route/api/contact'))
app.use('/api/project', require('./route/api/project'))
app.use('/api/skills', require('./route/api/skills'))
app.use('/api/service', require('./route/api/service'))
app.use('/api/education', require('./route/api/education'))
app.use('/api/stats-admin', require('./route/api/stats-admin'))
app.use('/api/password-admin', require('./route/api/password-admin'))
app.use('/api/files', require('./route/api/files'))
app.use('/api/about', require('./route/api/about'))
app.use('/api/home', require('./route/api/home'))

// GridFS file retrieval
app.use('/api/files', require('./route/api/files'))

// Test route
app.get('/', (req, res) => {
	res.send('API is running...')
})

// Start server only after MongoDB connects
const startServer = async () => {
	try {
		await connectDB()

		const PORT = process.env.PORT || 3001

		app.listen(PORT, () => {
			console.log(`Server is running on port ${PORT}`)
			console.log('MongoDB connected. GridFS is ready.')
		})
	} catch (error) {
		console.error('Server startup failed:', error)
		process.exit(1)
	}
}

startServer()

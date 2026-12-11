const express = require('express')
const connectDB = require('./config/db')
const cors = require('cors')
const fs = require('fs')
const path = require('path')
require('dotenv').config()

const app = express()

// Connect Database
connectDB()

// Create upload folder if not exists
const uploadPath = path.join(__dirname, 'upload')

if (!fs.existsSync(uploadPath)) {
	fs.mkdirSync(uploadPath, { recursive: true })
}

// Allowed Frontend Origins
const allowedOrigins = [
	'https://portfolio1-tau-green.vercel.app',
	'http://localhost:5173'
]

// CORS Configuration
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

// Body Parser
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Static Upload Folder
app.use('/upload', express.static(uploadPath))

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

// Test Route
app.get('/', (req, res) => {
	res.send('API is running...')
})

// Start Server
const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`)
})

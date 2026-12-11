# Portfolio Website

A modern, responsive, full-stack personal portfolio website built using React.js, Tailwind CSS, Node.js, Express.js, and MongoDB. It showcases my professional profile, technical skills, education, services, and projects while providing an admin dashboard to manage portfolio content dynamically.

## 🚀 Live Demo

- **Frontend:** https://portfolio-website1-zeta-eight.vercel.app
- **Backend:** https://portfolio-website1-ejud.onrender.com
- **GitHub:** https://github.com/Aryanjinjariya/Portfolio-Website1

## ✨ Features

### Public Website
- Responsive and modern portfolio design.
- Home page with personal introduction.
- About section.
- Dynamic skills and technology listing.
- Dynamic services section.
- Education and academic details.
- Project portfolio with descriptions and links.
- Contact form for visitor messages.
- Smooth animations and interactive UI.
- Mobile, tablet, and desktop support.

### Admin Dashboard
- Secure admin login using JWT authentication.
- Dashboard overview with live statistics.
- Manage portfolio projects.
- Create, view, update, and delete skills.
- Create, view, update, and delete services.
- Create, view, update, and delete education records.
- View contact messages.
- Manage and track message reply status.
- Refresh dashboard data.

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- Tailwind CSS
- JavaScript (ES6+)
- React Router DOM
- Axios
- Framer Motion
- React Icons
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Multer
- CORS
- dotenv

### Tools & Deployment
- Visual Studio Code
- Git and GitHub
- MongoDB Atlas
- Vercel
- Render
- Postman

## 📂 Project Structure

```text
Portfolio/
│
├── client/
│   ├── public/
│   └── src/
│       ├── Admin/
│       │   ├── AdminDashboard.jsx
│       │   ├── AdminSkills.jsx
│       │   ├── AdminServices.jsx
│       │   ├── AdminEducation.jsx
│       │   └── ...
│       │
│       ├── api/
│       │   └── axios.js
│       │
│       ├── components/
│       ├── pages/
│       ├── assets/
│       ├── App.jsx
│       └── main.jsx
│
├── models/
│   ├── Project.js
│   ├── Skill.js
│   ├── Service.js
│   ├── Education.js
│   └── ...
│
├── route/
│   └── api/
│       ├── skills.js
│       ├── service.js
│       ├── education.js
│       └── ...
│
├── middleware/
│   └── auth.js
│
├── config/
├── upload/
├── server.js
├── package.json
└── README.md
```

*Note: The structure above is a project overview. Your actual folders may contain additional files.*

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Aryanjinjariya/Portfolio-Website1.git
```

### 2. Open the Project

```bash
cd Portfolio-Website1
```

### 3. Install Backend Dependencies

```bash
npm install
```

### 4. Install Frontend Dependencies

```bash
cd client
npm install
```

### 5. Configure Environment Variables

Create a `.env` file in the backend root directory.

```env
PORT=3001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your actual MongoDB connection string and a strong JWT secret.

Never commit your `.env` file or expose your database credentials.

### 6. Configure Frontend API

Check `client/src/api/axios.js` and configure your local backend URL:

```javascript
import axios from 'axios'

const API = axios.create({
    baseURL: 'http://localhost:3001/api'
})

export default API
```

### 7. Run the Application

Return to the project root directory:

```bash
cd ..
```

Start the frontend and backend:

```bash
npm run dev
```

The application should be available at:

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:3001

## 🔗 API Endpoints

The following are the main API endpoints used by the application.

| Module | Method | Endpoint | Description |
|---|---|---|---|
| Projects | GET | `/api/project` | Get projects |
| Skills | GET | `/api/skills` | Get skills |
| Skills | POST | `/api/skills` | Create skill |
| Skills | PUT | `/api/skills/:id` | Update skill |
| Skills | DELETE | `/api/skills/:id` | Delete skill |
| Services | GET | `/api/service` | Get services |
| Services | POST | `/api/service` | Create service |
| Services | PUT | `/api/service/:id` | Update service |
| Services | DELETE | `/api/service/:id` | Delete service |
| Education | GET | `/api/education` | Get education |
| Education | POST | `/api/education` | Create education |
| Education | PUT | `/api/education/:id` | Update education |
| Education | DELETE | `/api/education/:id` | Delete education |
| Messages | GET | `/api/contact` | Get contact messages |

**Note:** Admin-only endpoints require a valid authentication token. Check your backend route definitions for the exact authentication and response requirements of each endpoint.

## 🔐 Authentication

The admin dashboard uses JSON Web Token authentication.

- Admin users log in through the admin login page.
- The authentication token is stored in browser local storage.
- Protected API requests send the token using the `x-auth-token` header.
- Protected admin routes require authentication.

## 🌐 Deployment

### Frontend – Vercel

1. Push the latest code to GitHub.
2. Import the repository into Vercel.
3. Set the frontend root directory to `client`.
4. Configure the production build command:

```bash
npm run build
```

5. Configure the output directory:

```text
dist
```

6. Set the production backend API URL in the Axios configuration or frontend environment variable.
7. Deploy the project.

### Backend – Render

1. Create a new Web Service on Render.
2. Connect your GitHub repository.
3. Set the backend root directory according to your repository structure.
4. Configure the start command:

```bash
npm start
```

5. Add environment variables:

```env
PORT=3001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

6. Configure CORS to allow your deployed Vercel frontend origin.
7. Deploy the backend.

**Important:** Use the actual production backend URL in the frontend. Do not use `localhost` in production.

## 📸 Main Modules

- Home
- About
- Skills
- Services
- Education
- Projects
- Contact
- Admin Login
- Admin Dashboard
- Admin Project Management
- Admin Skills Management
- Admin Services Management
- Admin Education Management
- Admin Messages Management

## 👨‍💻 Developer

**Aryan Jinjariya**

- GitHub: https://github.com/Aryanjinjariya
- LinkedIn: https://linkedin.com/in/aryan-jinjariya-807a23125

## 📄 License

This project is developed for personal portfolio and learning purposes.

---

⭐ If you find this project useful, consider giving it a star on GitHub.

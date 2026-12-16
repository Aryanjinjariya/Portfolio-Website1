import { Fragment } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

import AddProject from './Admin/AddProject'
import AdminAbout from './Admin/AdminAbout'
import AdminDashboard from './Admin/AdminDashboard'
import AdminEditProject from './Admin/AdminEditProject'
import AdminEducation from './Admin/AdminEducation'
import AdminHome from './Admin/AdminHome'
import AdminLogin from './Admin/AdminLogin'
import AdminMessages from './Admin/AdminMessage'
import AdminProject from './Admin/AdminProject'
import AdminRegister from './Admin/AdminRegister'
import AdminReplyMessage from './Admin/AdminReplyMessage'
import AdminServices from './Admin/AdminService'
import AdminSkills from './Admin/AdminSkills'
import AdminViewMessage from './Admin/AdminViewMessage'
import AdminViewProject from './Admin/AdminViewProject'

import './App.css'

import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'

import About from './pages/About'
import Contact from './pages/Contact'
import Education from './pages/Education'
import Home from './pages/Home'
import Project from './pages/Project'
import ProjectDetails from './pages/ProjectDetails'
import Service from './pages/Service'
import Skills from './pages/Skills'

const App = () => {
	const location = useLocation()

	const isAdminRoute =
		location.pathname.startsWith('/admin') ||
		location.pathname.startsWith('/add-project') ||
		location.pathname.startsWith('/edit-project') ||
		location.pathname.startsWith('/view-project') ||
		location.pathname.startsWith('/view-message') ||
		location.pathname.startsWith('/reply-message')

	return (
		<Fragment>
			{!isAdminRoute && <Navbar />}

			<main className='min-h-screen'>
				<Routes>
					{/* PUBLIC ROUTES */}
					<Route path='/' element={<Home />} />
					<Route path='/about' element={<About />} />
					<Route path='/projects' element={<Project />} />
					<Route path='/skills' element={<Skills />} />
					<Route path='/education' element={<Education />} />
					<Route path='/service' element={<Service />} />
					<Route path='/contact' element={<Contact />} />
					<Route path='/project/:id' element={<ProjectDetails />} />

					{/* ADMIN AUTH ROUTES */}
					<Route path='/admin-login' element={<AdminLogin />} />
					<Route path='/admin-register' element={<AdminRegister />} />

					{/* PROTECTED ADMIN ROUTES */}
					<Route
						path='/admin-dashboard'
						element={
							<ProtectedRoute>
								<AdminDashboard />
							</ProtectedRoute>
						}
					/>

					<Route
						path='/admin-messages'
						element={
							<ProtectedRoute>
								<AdminMessages />
							</ProtectedRoute>
						}
					/>

					<Route
						path='/admin-project'
						element={
							<ProtectedRoute>
								<AdminProject />
							</ProtectedRoute>
						}
					/>

					<Route
						path='/add-project'
						element={
							<ProtectedRoute>
								<AddProject />
							</ProtectedRoute>
						}
					/>

					<Route
						path='/edit-project/:id'
						element={
							<ProtectedRoute>
								<AdminEditProject />
							</ProtectedRoute>
						}
					/>

					<Route
						path='/view-project/:id'
						element={
							<ProtectedRoute>
								<AdminViewProject />
							</ProtectedRoute>
						}
					/>

					<Route
						path='/view-message/:id'
						element={
							<ProtectedRoute>
								<AdminViewMessage />
							</ProtectedRoute>
						}
					/>

					<Route
						path='/reply-message/:id'
						element={
							<ProtectedRoute>
								<AdminReplyMessage />
							</ProtectedRoute>
						}
					/>
					<Route
						path='/admin-skills'
						element={
							<ProtectedRoute>
								<AdminSkills />
							</ProtectedRoute>
						}
					/>

					<Route
						path='/admin-services'
						element={
							<ProtectedRoute>
								<AdminServices />
							</ProtectedRoute>
						}
					/>

					<Route
						path='/admin-education'
						element={
							<ProtectedRoute>
								<AdminEducation />
							</ProtectedRoute>
						}
					/>
					<Route
						path='/admin-about'
						element={
							<ProtectedRoute>
								<AdminAbout />
							</ProtectedRoute>
						}
					/>
					<Route
						path='/admin-home'
						element={
							<ProtectedRoute>
								<AdminHome />
							</ProtectedRoute>
						}
					/>

					{/* FALLBACK */}
					<Route
						path='*'
						element={
							<div className='flex min-h-[60vh] flex-col items-center justify-center px-6 text-center'>
								<h1 className='text-6xl font-extrabold text-indigo-600'>404</h1>
								<p className='mt-4 text-lg text-gray-600 dark:text-gray-400'>
									Page not found.
								</p>
								<a
									href='/'
									className='mt-6 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700'
								>
									Back to Home
								</a>
							</div>
						}
					/>
				</Routes>
			</main>

			{!isAdminRoute && <Footer />}
		</Fragment>
	)
}

export default App

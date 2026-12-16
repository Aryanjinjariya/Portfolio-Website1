import { Fragment, Suspense, lazy } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

import './App.css'

import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'

// Admin pages - lazy loaded
const AddProject = lazy(() => import('./Admin/AddProject'))
const AdminAbout = lazy(() => import('./Admin/AdminAbout'))
const AdminDashboard = lazy(() => import('./Admin/AdminDashboard'))
const AdminEditProject = lazy(() => import('./Admin/AdminEditProject'))
const AdminEducation = lazy(() => import('./Admin/AdminEducation'))
const AdminHome = lazy(() => import('./Admin/AdminHome'))
const AdminLogin = lazy(() => import('./Admin/AdminLogin'))
const AdminMessages = lazy(() => import('./Admin/AdminMessage'))
const AdminProject = lazy(() => import('./Admin/AdminProject'))
const AdminRegister = lazy(() => import('./Admin/AdminRegister'))
const AdminReplyMessage = lazy(() => import('./Admin/AdminReplyMessage'))
const AdminServices = lazy(() => import('./Admin/AdminService'))
const AdminSkills = lazy(() => import('./Admin/AdminSkills'))
const AdminViewMessage = lazy(() => import('./Admin/AdminViewMessage'))
const AdminViewProject = lazy(() => import('./Admin/AdminViewProject'))

// Public pages - lazy loaded
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const Education = lazy(() => import('./pages/Education'))
const Home = lazy(() => import('./pages/Home'))
const Project = lazy(() => import('./pages/Project'))
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'))
const Service = lazy(() => import('./pages/Service'))
const Skills = lazy(() => import('./pages/Skills'))

const PageLoader = () => (
	<div className='flex min-h-[60vh] items-center justify-center bg-slate-950'>
		<div className='text-center'>
			<div className='mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-500/20 border-t-blue-500' />
			<p className='mt-4 text-sm text-slate-400'>Loading page...</p>
		</div>
	</div>
)

const NotFound = () => (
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
)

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
				<Suspense fallback={<PageLoader />}>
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
						<Route path='*' element={<NotFound />} />
					</Routes>
				</Suspense>
			</main>

			{!isAdminRoute && <Footer />}
		</Fragment>
	)
}

export default App

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import {
	FaArrowLeft,
	FaExternalLinkAlt,
	FaGithub,
	FaLayerGroup
} from 'react-icons/fa'
import { useNavigate, useParams } from 'react-router-dom'
import API from '../api/axios'

const BASE_URL = 'https://portfolio-website1-ejud.onrender.com'

const FALLBACK_IMAGE =
	'https://dummyimage.com/1200x700/151b2b/ffffff&text=Project+Preview'

const ProjectDetails = () => {
	const { id } = useParams()
	const navigate = useNavigate()

	const [project, setProject] = useState(null)
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState('')

	useEffect(() => {
		const fetchProject = async () => {
			try {
				setLoading(true)
				setError('')

				// Updated API endpoint
				const res = await API.get(`/project/${id}`)

				setProject(res.data?.project || res.data)
			} catch (err) {
				console.error('Error fetching project:', err)

				setError(
					err.response?.data?.msg ||
						err.response?.data?.message ||
						'Unable to load this project. Please try again.'
				)

				setProject(null)
			} finally {
				setLoading(false)
			}
		}

		if (id) {
			fetchProject()
		} else {
			setError('Invalid project ID.')
			setLoading(false)
		}
	}, [id])

	if (loading) {
		return (
			<div className='flex min-h-screen items-center justify-center bg-white dark:bg-[#080d19]'>
				<div className='text-center'>
					<div className='mx-auto h-12 w-12 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600 dark:border-gray-700 dark:border-t-indigo-400' />
					<p className='mt-5 text-sm font-medium text-gray-500 dark:text-gray-400'>
						Loading project details...
					</p>
				</div>
			</div>
		)
	}

	if (!project) {
		return (
			<div className='flex min-h-screen items-center justify-center bg-white px-6 dark:bg-[#080d19]'>
				<div className='max-w-md text-center'>
					<div className='text-5xl'>📁</div>

					<h1 className='mt-5 text-2xl font-bold text-gray-900 dark:text-white'>
						Project not found
					</h1>

					<p className='mt-3 text-gray-500 dark:text-gray-400'>
						{error ||
							'The project may have been removed or the link is invalid.'}
					</p>

					<button
						onClick={() => navigate('/projects')}
						className='mt-7 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700'
					>
						<FaArrowLeft />
						Back to Projects
					</button>
				</div>
			</div>
		)
	}

	// IMAGE URL
	const image = project.image
		? project.image.startsWith('http')
			? project.image
			: `${BASE_URL}/${project.image.replace(/^\/+/, '')}`
		: FALLBACK_IMAGE

	// TECHNOLOGIES
	const techValue = project.techStack || project.techstack || ''

	const technologies = Array.isArray(techValue)
		? techValue
		: techValue
				.split(',')
				.map(item => item.trim())
				.filter(Boolean)

	const githubLink = project.githubLink || project.githublink
	const liveLink = project.liveLink || project.livelink

	return (
		<main className='min-h-screen overflow-hidden bg-white text-gray-900 transition-colors duration-300 dark:bg-[#080d19] dark:text-white'>
			<div className='pointer-events-none absolute left-1/2 top-40 -z-0 h-80 w-80 -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[120px]' />

			<div className='relative z-10 mx-auto max-w-6xl px-6 pb-24 pt-10'>
				{/* BACK BUTTON */}
				<motion.button
					initial={{ opacity: 0, x: -15 }}
					animate={{ opacity: 1, x: 0 }}
					onClick={() => navigate(-1)}
					className='inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:-translate-x-1 hover:border-indigo-300 hover:text-indigo-600 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400'
				>
					<FaArrowLeft />
					Go Back
				</motion.button>

				{/* PROJECT HEADER */}
				<motion.section
					initial={{ opacity: 0, y: 25 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					className='py-12 text-center sm:py-16'
				>
					{project.category && (
						<span className='inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300'>
							<FaLayerGroup />
							{project.category}
						</span>
					)}

					<h1 className='mx-auto mt-6 max-w-4xl text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl'>
						{project.title || 'Project Details'}
					</h1>

					<p className='mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-600 dark:text-gray-400 sm:text-lg'>
						{project.description || 'Explore the details of this project.'}
					</p>
				</motion.section>

				{/* PROJECT IMAGE */}
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.1 }}
					className='flex min-h-[220px] items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 p-3 shadow-xl shadow-gray-200/40 dark:border-gray-800 dark:bg-gray-900 dark:shadow-black/20'
				>
					<img
						src={image}
						alt={`${project.title || 'Project'} preview`}
						className='max-h-[600px] w-full object-contain'
						onError={event => {
							event.currentTarget.onerror = null
							event.currentTarget.src = FALLBACK_IMAGE
						}}
					/>
				</motion.div>

				{/* PROJECT INFORMATION */}
				<div className='mt-12 grid gap-8 lg:grid-cols-[1fr_320px]'>
					<motion.section
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.2 }}
						className='rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 dark:border-gray-800 dark:bg-[#101827]'
					>
						<div className='mb-5 flex items-center gap-3'>
							<div className='flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400'>
								<FaLayerGroup />
							</div>
							<h2 className='text-xl font-bold'>About This Project</h2>
						</div>

						<p className='whitespace-pre-line text-sm leading-8 text-gray-600 dark:text-gray-400 sm:text-base'>
							{project.description || 'No project description available.'}
						</p>
					</motion.section>

					{/* TECHNOLOGY STACK */}
					<motion.aside
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.3 }}
						className='h-fit rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-[#101827]'
					>
						<h2 className='text-lg font-bold'>Technology Stack</h2>

						<p className='mt-2 text-sm text-gray-500 dark:text-gray-400'>
							Technologies used to build this project.
						</p>

						<div className='mt-5 flex flex-wrap gap-2'>
							{technologies.length > 0 ? (
								technologies.map((tech, index) => (
									<span
										key={`${tech}-${index}`}
										className='rounded-lg border border-indigo-100 bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300'
									>
										{tech}
									</span>
								))
							) : (
								<p className='text-sm text-gray-400'>
									No technologies specified.
								</p>
							)}
						</div>
					</motion.aside>
				</div>

				{/* PROJECT LINKS */}
				<motion.section
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.4 }}
					className='mt-8 rounded-2xl border border-gray-200 bg-gray-50 p-6 dark:border-gray-800 dark:bg-[#101827]'
				>
					<div className='flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between'>
						<div>
							<h2 className='text-xl font-bold'>Explore This Project</h2>
							<p className='mt-2 text-sm text-gray-500 dark:text-gray-400'>
								Check out the source code or try the live application.
							</p>
						</div>

						<div className='flex flex-wrap gap-3'>
							{githubLink && (
								<a
									href={githubLink}
									target='_blank'
									rel='noopener noreferrer'
									className='inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-800 transition hover:-translate-y-1 hover:border-gray-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:hover:border-gray-500'
								>
									<FaGithub className='text-lg' />
									View Source Code
								</a>
							)}

							{liveLink && (
								<a
									href={liveLink}
									target='_blank'
									rel='noopener noreferrer'
									className='inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-1 hover:bg-indigo-700'
								>
									Live Demo
									<FaExternalLinkAlt className='text-xs' />
								</a>
							)}
						</div>
					</div>
				</motion.section>

				{/* BOTTOM NAVIGATION */}
				<div className='mt-10 text-center'>
					<button
						onClick={() => navigate('/projects')}
						className='inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:gap-3 dark:text-indigo-400'
					>
						<FaArrowLeft />
						Explore More Projects
					</button>
				</div>
			</div>
		</main>
	)
}

export default ProjectDetails

import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { FaArrowDown, FaFolderOpen } from 'react-icons/fa'

import API from '../api/axios'
import ProjectCard from '../components/ProjectCard'

const categories = [
	'All',
	'Frontend',
	'Backend',
	'FullStack',
	'Mobile',
	'UI/UX'
]

const Project = () => {
	const [projects, setProjects] = useState([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState('')
	const [filter, setFilter] = useState('All')

	const fetchProjects = async () => {
		try {
			setLoading(true)
			setError('')

			const res = await API.get('/project')

			// Supports both an array response and { projects: [] }
			const projectData = Array.isArray(res.data)
				? res.data
				: Array.isArray(res.data?.projects)
					? res.data.projects
					: []

			setProjects(projectData)
		} catch (err) {
			console.error('Error fetching projects:', err)
			setError(
				err.response?.data?.message ||
					'Unable to load projects. Please try again.'
			)
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		fetchProjects()
	}, [])

	const filteredProjects = useMemo(() => {
		if (filter === 'All') return projects

		return projects.filter(
			project => project.category?.toLowerCase() === filter.toLowerCase()
		)
	}, [projects, filter])

	const getCategoryCount = category => {
		if (category === 'All') return projects.length

		return projects.filter(
			project => project.category?.toLowerCase() === category.toLowerCase()
		).length
	}

	return (
		<main className='min-h-screen overflow-hidden bg-white text-gray-900 transition-colors duration-300 dark:bg-[#080d19] dark:text-white'>
			{/* HERO SECTION */}
			<section className='relative px-6 pb-12 pt-24 sm:pt-28'>
				<div className='pointer-events-none absolute left-1/2 top-10 -z-0 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[100px]' />

				<motion.div
					initial={{ opacity: 0, y: 25 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					className='relative z-10 mx-auto max-w-4xl text-center'
				>
					<div className='mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300'>
						<FaFolderOpen />
						My Work
					</div>

					<h1 className='text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl'>
						Things I've{' '}
						<span className='bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 bg-clip-text text-transparent'>
							Built
						</span>
					</h1>

					<p className='mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 dark:text-gray-400 sm:text-lg'>
						A collection of projects where I apply my development skills to
						build practical, responsive, and user-focused applications.
					</p>

					<div className='mt-8 flex justify-center'>
						<a
							href='#project-list'
							className='inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-1 hover:bg-indigo-700'
						>
							Explore Projects
							<FaArrowDown className='text-xs' />
						</a>
					</div>
				</motion.div>
			</section>

			{/* PROJECT CONTENT */}
			<section id='project-list' className='mx-auto max-w-7xl px-6 pb-24 pt-8'>
				<div className='mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between'>
					<div>
						<p className='text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400'>
							Portfolio
						</p>
						<h2 className='mt-2 text-2xl font-bold sm:text-3xl'>
							Featured Projects
						</h2>
					</div>

					<p className='text-sm text-gray-500 dark:text-gray-400'>
						{projects.length} {projects.length === 1 ? 'project' : 'projects'}{' '}
						available
					</p>
				</div>

				{/* FILTER BUTTONS */}
				<div className='mb-10 flex flex-wrap gap-2'>
					{categories.map(category => {
						const active = filter === category
						const count = getCategoryCount(category)

						return (
							<button
								key={category}
								type='button'
								onClick={() => setFilter(category)}
								className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition duration-200 ${
									active
										? 'border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
										: 'border-gray-200 bg-white text-gray-600 hover:border-indigo-300 hover:text-indigo-600 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400'
								}`}
							>
								{category}
								<span
									className={`rounded-full px-2 py-0.5 text-xs ${
										active
											? 'bg-white/20 text-white'
											: 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
									}`}
								>
									{count}
								</span>
							</button>
						)
					})}
				</div>

				{/* LOADING STATE */}
				{loading && (
					<div className='grid gap-7 sm:grid-cols-2 lg:grid-cols-3'>
						{[1, 2, 3].map(item => (
							<div
								key={item}
								className='overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900'
							>
								<div className='aspect-video animate-pulse bg-gray-200 dark:bg-gray-800' />
								<div className='space-y-4 p-5'>
									<div className='h-5 w-2/3 animate-pulse rounded bg-gray-200 dark:bg-gray-800' />
									<div className='h-3 w-full animate-pulse rounded bg-gray-200 dark:bg-gray-800' />
									<div className='h-3 w-4/5 animate-pulse rounded bg-gray-200 dark:bg-gray-800' />
									<div className='h-9 w-1/2 animate-pulse rounded bg-gray-200 dark:bg-gray-800' />
								</div>
							</div>
						))}
					</div>
				)}

				{/* ERROR STATE */}
				{!loading && error && (
					<div className='rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center dark:border-red-900/50 dark:bg-red-950/20'>
						<p className='font-medium text-red-600 dark:text-red-400'>
							{error}
						</p>

						<button
							type='button'
							onClick={fetchProjects}
							className='mt-5 rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700'
						>
							Try Again
						</button>
					</div>
				)}

				{/* EMPTY STATE */}
				{!loading && !error && filteredProjects.length === 0 && (
					<div className='rounded-2xl border border-dashed border-gray-300 px-6 py-16 text-center dark:border-gray-700'>
						<div className='mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-2xl text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400'>
							<FaFolderOpen />
						</div>

						<h3 className='mt-5 text-xl font-bold'>
							{projects.length === 0
								? 'No projects available yet'
								: 'No projects in this category'}
						</h3>

						<p className='mt-2 text-sm text-gray-500 dark:text-gray-400'>
							{projects.length === 0
								? 'Projects added through the admin dashboard will appear here.'
								: 'Try selecting another category to explore more projects.'}
						</p>

						{filter !== 'All' && (
							<button
								type='button'
								onClick={() => setFilter('All')}
								className='mt-5 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700'
							>
								View All Projects
							</button>
						)}
					</div>
				)}

				{/* PROJECT CARDS */}
				{!loading && !error && filteredProjects.length > 0 && (
					<motion.div
						layout
						className='grid gap-7 sm:grid-cols-2 lg:grid-cols-3'
					>
						{filteredProjects.map((project, index) => (
							<motion.div
								key={project._id || project.id || index}
								layout
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{
									duration: 0.4,
									delay: Math.min(index * 0.07, 0.35)
								}}
							>
								<ProjectCard project={project} />
							</motion.div>
						))}
					</motion.div>
				)}
			</section>
		</main>
	)
}

export default Project

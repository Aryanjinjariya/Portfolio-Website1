import {
	AlertCircle,
	ArrowLeft,
	CalendarDays,
	Code2,
	Edit3,
	ExternalLink,
	FolderKanban,
	GitBranch,
	Globe,
	Image as ImageIcon,
	LoaderCircle
} from 'lucide-react'

import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import API from '../api/axios'

const BASE_URL = 'https://portfolio-website1-ejud.onrender.com'

const AdminViewProject = () => {
	const { id } = useParams()
	const navigate = useNavigate()

	const [project, setProject] = useState(null)
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState('')

	useEffect(() => {
		let active = true

		const fetchProject = async () => {
			try {
				setLoading(true)
				setError('')

				const res = await API.get(`/project/view/${id}`)
				const projectData = res.data?.project || res.data?.data || res.data

				if (!projectData) {
					throw new Error('Project not found.')
				}

				if (active) {
					setProject(projectData)
				}
			} catch (err) {
				console.error('Fetch project error:', err)

				if (active) {
					setError(
						err.response?.data?.msg ||
							err.response?.data?.message ||
							'Unable to load project details.'
					)
				}
			} finally {
				if (active) setLoading(false)
			}
		}

		if (id) {
			fetchProject()
		} else {
			setError('Invalid project ID.')
			setLoading(false)
		}

		return () => {
			active = false
		}
	}, [id])

	const getImageUrl = image => {
		if (!image) return null

		if (image.startsWith('http://') || image.startsWith('https://')) {
			return image
		}

		return `${BASE_URL}${image.startsWith('/') ? '' : '/'}${image}`
	}

	const getDate = date => {
		if (!date) return '--'

		const parsed = new Date(date)

		return Number.isNaN(parsed.getTime()) ? '--' : parsed.toLocaleString()
	}

	const techStack = project?.techStack || project?.techstack || ''

	const githubLink = project?.githubLink || project?.githublink || ''

	const liveLink = project?.liveLink || project?.livelink || ''

	const imageUrl = getImageUrl(project?.image)

	const infoClass =
		'rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-900/70'

	const labelClass =
		'mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400'

	if (loading) {
		return (
			<div className='flex min-h-screen items-center justify-center bg-slate-50 dark:bg-[#080d19]'>
				<div className='text-center'>
					<LoaderCircle
						size={36}
						className='mx-auto animate-spin text-indigo-500'
					/>

					<p className='mt-4 text-sm text-slate-500 dark:text-slate-400'>
						Loading project details...
					</p>
				</div>
			</div>
		)
	}

	if (error || !project) {
		return (
			<div className='flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-[#080d19]'>
				<div className='w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 text-center dark:border-slate-800 dark:bg-[#101827]'>
					<AlertCircle size={38} className='mx-auto text-red-500' />

					<h2 className='mt-4 text-xl font-bold text-slate-900 dark:text-white'>
						Project Not Available
					</h2>

					<p className='mt-2 text-sm text-slate-500 dark:text-slate-400'>
						{error || 'The requested project could not be found.'}
					</p>

					<button
						type='button'
						onClick={() => navigate('/admin-project')}
						className='mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700'
					>
						Back to Projects
					</button>
				</div>
			</div>
		)
	}

	return (
		<div className='min-h-screen bg-slate-50 px-4 py-7 text-slate-900 transition-colors duration-300 dark:bg-[#080d19] dark:text-slate-100 sm:px-6 lg:px-10'>
			<div className='mx-auto max-w-5xl'>
				{/* HEADER */}
				<header className='mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
					<div>
						<button
							type='button'
							onClick={() => navigate('/admin-project')}
							className='mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400'
						>
							<ArrowLeft size={17} />
							Back to Projects
						</button>

						<div className='flex items-center gap-3'>
							<div className='flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'>
								<FolderKanban size={24} />
							</div>

							<div>
								<h1 className='text-2xl font-bold tracking-tight sm:text-3xl'>
									Project Details
								</h1>

								<p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>
									View your portfolio project information.
								</p>
							</div>
						</div>
					</div>

					<button
						type='button'
						onClick={() => navigate(`/edit-project/${id}`)}
						className='inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-700'
					>
						<Edit3 size={17} />
						Edit Project
					</button>
				</header>

				{/* MAIN CARD */}
				<article className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#101827]'>
					{/* PROJECT IMAGE */}
					<div className='relative bg-slate-100 dark:bg-slate-900'>
						{imageUrl ? (
							<img
								src={imageUrl}
								alt={project.title || 'Project preview'}
								className='h-64 w-full object-cover sm:h-80 lg:h-96'
								onError={e => {
									e.currentTarget.style.display = 'none'
								}}
							/>
						) : (
							<div className='flex h-64 flex-col items-center justify-center text-slate-400 sm:h-80'>
								<ImageIcon size={42} />
								<p className='mt-3 text-sm'>No project image available</p>
							</div>
						)}

						{project.category && (
							<span className='absolute bottom-5 left-5 rounded-lg border border-white/20 bg-black/65 px-4 py-2 text-xs font-semibold text-white backdrop-blur'>
								{project.category}
							</span>
						)}
					</div>

					{/* PROJECT CONTENT */}
					<div className='p-5 sm:p-8'>
						{/* TITLE */}
						<div className='border-b border-slate-100 pb-6 dark:border-slate-800'>
							<p className='mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400'>
								Portfolio Project
							</p>

							<h2 className='text-2xl font-bold tracking-tight sm:text-3xl'>
								{project.title || 'Untitled Project'}
							</h2>

							<div className='mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-400'>
								<span className='inline-flex items-center gap-2'>
									<CalendarDays size={15} />
									Created: {getDate(project.createdAt)}
								</span>

								{project.category && (
									<span className='inline-flex items-center gap-2'>
										<FolderKanban size={15} />
										{project.category}
									</span>
								)}
							</div>
						</div>

						{/* DESCRIPTION */}
						<section className='py-7'>
							<div className='mb-4 flex items-center gap-2'>
								<div className='rounded-lg bg-indigo-500/10 p-2 text-indigo-600 dark:text-indigo-400'>
									<FolderKanban size={18} />
								</div>

								<h3 className='text-lg font-bold'>About This Project</h3>
							</div>

							<p className='whitespace-pre-wrap text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base'>
								{project.description || 'No description available.'}
							</p>
						</section>

						{/* TECH STACK */}
						<section className='border-t border-slate-100 py-7 dark:border-slate-800'>
							<div className='mb-4 flex items-center gap-2'>
								<div className='rounded-lg bg-cyan-500/10 p-2 text-cyan-600 dark:text-cyan-400'>
									<Code2 size={18} />
								</div>

								<h3 className='text-lg font-bold'>Technology Stack</h3>
							</div>

							{techStack ? (
								<div className='flex flex-wrap gap-2'>
									{(Array.isArray(techStack)
										? techStack
										: techStack.split(',').map(item => item.trim())
									)
										.filter(Boolean)
										.map((tech, index) => (
											<span
												key={`${tech}-${index}`}
												className='rounded-lg border border-indigo-100 bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300'
											>
												{tech}
											</span>
										))}
								</div>
							) : (
								<p className='text-sm text-slate-400'>No technologies added.</p>
							)}
						</section>

						{/* LINKS */}
						<section className='border-t border-slate-100 py-7 dark:border-slate-800'>
							<h3 className='mb-5 text-lg font-bold'>Project Links</h3>

							<div className='grid gap-4 sm:grid-cols-2'>
								<div className={infoClass}>
									<div className='mb-3 flex items-center gap-2'>
										<GitBranch
											size={19}
											className='text-slate-600 dark:text-slate-300'
										/>

										<h4 className='text-sm font-semibold'>GitHub Repository</h4>
									</div>

									{githubLink ? (
										<a
											href={githubLink}
											target='_blank'
											rel='noopener noreferrer'
											className='inline-flex max-w-full items-center gap-2 break-all text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400'
										>
											View Source Code
											<ExternalLink size={14} className='shrink-0' />
										</a>
									) : (
										<p className='text-sm text-slate-400'>Not provided</p>
									)}
								</div>

								<div className={infoClass}>
									<div className='mb-3 flex items-center gap-2'>
										<Globe
											size={19}
											className='text-slate-600 dark:text-slate-300'
										/>

										<h4 className='text-sm font-semibold'>Live Project</h4>
									</div>

									{liveLink ? (
										<a
											href={liveLink}
											target='_blank'
											rel='noopener noreferrer'
											className='inline-flex max-w-full items-center gap-2 break-all text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400'
										>
											Visit Live Website
											<ExternalLink size={14} className='shrink-0' />
										</a>
									) : (
										<p className='text-sm text-slate-400'>Not provided</p>
									)}
								</div>
							</div>
						</section>

						{/* PROJECT METADATA */}
						<section className='border-t border-slate-100 pt-6 dark:border-slate-800'>
							<h3 className='mb-4 text-sm font-bold'>Project Information</h3>

							<div className='grid gap-3 sm:grid-cols-2'>
								<div>
									<p className={labelClass}>Project ID</p>
									<p className='break-all text-xs text-slate-600 dark:text-slate-300'>
										{project._id || id}
									</p>
								</div>

								<div>
									<p className={labelClass}>Category</p>
									<p className='text-sm text-slate-600 dark:text-slate-300'>
										{project.category || '--'}
									</p>
								</div>
							</div>
						</section>
					</div>
				</article>

				{/* BOTTOM ACTIONS */}
				<div className='mt-6 flex flex-col gap-3 sm:flex-row sm:justify-between'>
					<button
						type='button'
						onClick={() => navigate('/admin-project')}
						className='inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
					>
						<ArrowLeft size={17} />
						All Projects
					</button>

					<button
						type='button'
						onClick={() => navigate(`/edit-project/${id}`)}
						className='inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700'
					>
						<Edit3 size={17} />
						Edit This Project
					</button>
				</div>

				<footer className='mt-8 border-t border-slate-200 py-5 text-center text-xs text-slate-400 dark:border-slate-800'>
					Portfolio Admin Workspace
				</footer>
			</div>
		</div>
	)
}

export default AdminViewProject

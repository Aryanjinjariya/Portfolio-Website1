import { FaArrowRight, FaExternalLinkAlt, FaGithub } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

const BASE_URL = 'https://portfolio-website1-ejud.onrender.com'

const FALLBACK_IMAGE =
	'https://dummyimage.com/1280x720/151b2b/ffffff&text=Project+Preview'

// Convert MongoDB image path into a complete backend URL
const getProjectImageUrl = image => {
	if (!image || typeof image !== 'string') {
		return FALLBACK_IMAGE
	}

	const cleanPath = image.trim()

	if (/^https?:\/\//i.test(cleanPath)) {
		return cleanPath
	}

	return `${BASE_URL}/${cleanPath.replace(/^\/+/, '')}`
}

const ProjectCard = ({ project }) => {
	const navigate = useNavigate()

	const imageUrl = getProjectImageUrl(project.image)

	const description =
		project.description ||
		'Explore this project to learn more about its features and implementation.'

	const technologies = (project.techstack || '')
		.split(',')
		.map(tech => tech.trim())
		.filter(Boolean)
		.slice(0, 5)

	const handleCardClick = () => {
		navigate(`/project/${project._id}`)
	}

	const handleKeyDown = event => {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault()
			handleCardClick()
		}
	}

	return (
		<article
			role='link'
			tabIndex={0}
			aria-label={`View details for ${project.title}`}
			onClick={handleCardClick}
			onKeyDown={handleKeyDown}
			className='group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/10 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-gray-800 dark:bg-[#101827] dark:hover:border-indigo-500/50'
		>
			{/* PROJECT IMAGE */}
			<div className='relative aspect-video w-full overflow-hidden bg-gray-100 dark:bg-gray-800'>
				<img
					src={imageUrl}
					alt={`${project.title || 'Project'} project preview`}
					loading='lazy'
					className='absolute inset-0 h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]'
					onError={event => {
						event.currentTarget.onerror = null
						event.currentTarget.src = FALLBACK_IMAGE
					}}
				/>

				<div className='pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent' />

				{project.category && (
					<div className='absolute left-4 top-4'>
						<span className='rounded-full border border-white/20 bg-black/60 px-3 py-1.5 text-xs font-semibold text-white shadow backdrop-blur-md'>
							{project.category}
						</span>
					</div>
				)}

				<div className='absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white text-indigo-600 opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100'>
					<FaArrowRight />
				</div>
			</div>

			{/* PROJECT DETAILS */}
			<div className='flex flex-1 flex-col p-5 sm:p-6'>
				<h3 className='text-xl font-bold text-gray-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400'>
					{project.title || 'Untitled Project'}
				</h3>

				<p className='mt-3 min-h-[4.5rem] text-sm leading-7 text-gray-600 dark:text-gray-400'>
					{description.length > 120
						? `${description.slice(0, 120).trim()}...`
						: description}
				</p>

				{/* TECHNOLOGIES */}
				<div className='mt-4'>
					<p className='mb-2 text-xs font-bold uppercase tracking-wider text-gray-400'>
						Technologies
					</p>

					<div className='flex flex-wrap gap-2'>
						{technologies.length > 0 ? (
							technologies.map((tech, index) => (
								<span
									key={`${tech}-${index}`}
									className='rounded-lg border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300'
								>
									{tech}
								</span>
							))
						) : (
							<span className='text-sm text-gray-400'>Not specified</span>
						)}
					</div>
				</div>

				{/* ACTION LINKS */}
				<div className='mt-auto flex flex-wrap items-center gap-3 border-t border-gray-100 pt-5 dark:border-gray-800'>
					{project.githublink && (
						<a
							href={project.githublink}
							target='_blank'
							rel='noopener noreferrer'
							onClick={event => event.stopPropagation()}
							aria-label={`View ${project.title} source code on GitHub`}
							className='inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-gray-400 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800'
						>
							<FaGithub />
							GitHub
						</a>
					)}

					{project.livelink && (
						<a
							href={project.livelink}
							target='_blank'
							rel='noopener noreferrer'
							onClick={event => event.stopPropagation()}
							aria-label={`Open ${project.title} live demo`}
							className='inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-700'
						>
							Live Demo
							<FaExternalLinkAlt className='text-xs' />
						</a>
					)}

					{!project.githublink && !project.livelink && (
						<span className='text-sm font-medium text-indigo-600 dark:text-indigo-400'>
							View Project Details
						</span>
					)}
				</div>
			</div>
		</article>
	)
}

export default ProjectCard

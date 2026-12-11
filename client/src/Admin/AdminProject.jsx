import {
	AlertCircle,
	ArrowLeft,
	CalendarDays,
	Code2,
	Edit3,
	ExternalLink,
	Eye,
	FolderKanban,
	LayoutGrid,
	List,
	LoaderCircle,
	Plus,
	RefreshCw,
	Search,
	Trash2,
	X
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'

const BASE_URL = 'https://portfolio-website1-ejud.onrender.com'

const AdminProject = () => {
	const navigate = useNavigate()
	const token = localStorage.getItem('token')

	const [projects, setProjects] = useState([])
	const [searchInput, setSearchInput] = useState('')
	const [search, setSearch] = useState('')
	const [sortType, setSortType] = useState('newest')
	const [category, setCategory] = useState('All')
	const [viewMode, setViewMode] = useState('grid')
	const [loading, setLoading] = useState(true)
	const [refreshing, setRefreshing] = useState(false)
	const [error, setError] = useState('')
	const [deletingId, setDeletingId] = useState(null)

	const fetchProjects = async (showRefresh = false) => {
		try {
			if (showRefresh) setRefreshing(true)
			else setLoading(true)

			setError('')

			const res = await API.get('/project')
			const projectData = res.data?.projects || res.data || []

			setProjects(Array.isArray(projectData) ? projectData : [])
		} catch (err) {
			console.error('Fetch projects error:', err)
			setError(
				err.response?.data?.msg ||
					err.response?.data?.message ||
					'Unable to load projects. Please try again.'
			)
		} finally {
			setLoading(false)
			setRefreshing(false)
		}
	}

	useEffect(() => {
		fetchProjects()
	}, [])

	const categories = useMemo(() => {
		const unique = [
			...new Set(projects.map(project => project.category).filter(Boolean))
		]

		return ['All', ...unique]
	}, [projects])

	const filteredProjects = useMemo(() => {
		let data = [...projects]

		if (search.trim()) {
			const term = search.toLowerCase()

			data = data.filter(project =>
				[
					project.title,
					project.description,
					project.category,
					project.techStack,
					project.techstack
				].some(value => value?.toLowerCase().includes(term))
			)
		}

		if (category !== 'All') {
			data = data.filter(project => project.category === category)
		}

		data.sort((a, b) => {
			switch (sortType) {
				case 'atoz':
					return (a.title || '').localeCompare(b.title || '')
				case 'ztoa':
					return (b.title || '').localeCompare(a.title || '')
				case 'oldest':
					return new Date(a.createdAt || 0) - new Date(b.createdAt || 0)
				default:
					return new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
			}
		})

		return data
	}, [projects, search, sortType, category])

	const deleteProject = async id => {
		if (!token) {
			alert('Please login again.')
			return navigate('/admin-login', { replace: true })
		}

		if (!window.confirm('Are you sure you want to delete this project?')) return

		try {
			setDeletingId(id)

			await API.delete(`/project/${id}`, {
				headers: { 'x-auth-token': token }
			})

			setProjects(prev => prev.filter(project => project._id !== id))
		} catch (err) {
			console.error('Delete project error:', err)
			alert(
				err.response?.data?.msg ||
					err.response?.data?.message ||
					'Unable to delete project.'
			)
		} finally {
			setDeletingId(null)
		}
	}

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
		return Number.isNaN(parsed.getTime()) ? '--' : parsed.toLocaleDateString()
	}

	const clearFilters = () => {
		setSearchInput('')
		setSearch('')
		setCategory('All')
		setSortType('newest')
	}

	const cardClass =
		'overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-[#101827]'

	const buttonClass =
		'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50'

	if (loading) {
		return (
			<div className='flex min-h-screen items-center justify-center bg-slate-50 text-slate-700 dark:bg-[#080d19] dark:text-white'>
				<div className='text-center'>
					<LoaderCircle
						size={35}
						className='mx-auto animate-spin text-indigo-500'
					/>
					<p className='mt-4 text-sm text-slate-500 dark:text-slate-400'>
						Loading projects...
					</p>
				</div>
			</div>
		)
	}

	return (
		<div className='min-h-screen bg-slate-50 px-4 py-7 text-slate-900 transition-colors duration-300 dark:bg-[#080d19] dark:text-slate-100 sm:px-6 lg:px-10'>
			<div className='mx-auto max-w-7xl'>
				{/* HEADER */}
				<div className='mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center'>
					<div>
						{/* BACK TO DASHBOARD */}
						<button
							type='button'
							onClick={() => navigate('/admin-dashboard')}
							className='mb-5 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-400'
						>
							<ArrowLeft size={17} />
							Back to Dashboard
						</button>

						<div className='mb-2 flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400'>
							<FolderKanban size={17} />
							Admin Workspace
						</div>

						<h1 className='text-2xl font-bold tracking-tight sm:text-3xl'>
							Project Management
						</h1>

						<p className='mt-2 text-sm text-slate-500 dark:text-slate-400'>
							Manage, update and organize your portfolio projects.
						</p>
					</div>

					<div className='flex flex-wrap gap-3'>
						<button
							onClick={() => fetchProjects(true)}
							disabled={refreshing}
							className={`${buttonClass} border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800`}
						>
							<RefreshCw
								size={16}
								className={refreshing ? 'animate-spin' : ''}
							/>
							Refresh
						</button>

						<button
							onClick={() => navigate('/add-project')}
							className={`${buttonClass} bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-700`}
						>
							<Plus size={18} />
							Add Project
						</button>
					</div>
				</div>

				{/* STATISTICS */}
				<div className='mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3'>
					<div className='rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#101827]'>
						<div className='flex items-center justify-between'>
							<p className='text-sm font-medium text-slate-500 dark:text-slate-400'>
								Total Projects
							</p>
							<div className='rounded-xl bg-indigo-500/10 p-3 text-indigo-600 dark:text-indigo-400'>
								<FolderKanban size={21} />
							</div>
						</div>
						<p className='mt-3 text-3xl font-bold tabular-nums'>
							{projects.length}
						</p>
						<p className='mt-1 text-xs text-slate-400'>Projects in portfolio</p>
					</div>

					<div className='rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#101827]'>
						<div className='flex items-center justify-between'>
							<p className='text-sm font-medium text-slate-500 dark:text-slate-400'>
								Categories
							</p>
							<div className='rounded-xl bg-cyan-500/10 p-3 text-cyan-600 dark:text-cyan-400'>
								<LayoutGrid size={21} />
							</div>
						</div>
						<p className='mt-3 text-3xl font-bold tabular-nums'>
							{categories.length - 1}
						</p>
						<p className='mt-1 text-xs text-slate-400'>Project categories</p>
					</div>

					<div className='rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#101827]'>
						<div className='flex items-center justify-between'>
							<p className='text-sm font-medium text-slate-500 dark:text-slate-400'>
								Search Results
							</p>
							<div className='rounded-xl bg-purple-500/10 p-3 text-purple-600 dark:text-purple-400'>
								<Search size={21} />
							</div>
						</div>
						<p className='mt-3 text-3xl font-bold tabular-nums'>
							{filteredProjects.length}
						</p>
						<p className='mt-1 text-xs text-slate-400'>Currently displayed</p>
					</div>
				</div>

				{/* ERROR */}
				{error && (
					<div className='mb-6 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300 sm:flex-row sm:items-center sm:justify-between'>
						<div className='flex items-center gap-2 text-sm'>
							<AlertCircle size={18} />
							{error}
						</div>
						<button
							onClick={() => fetchProjects(true)}
							className='text-sm font-semibold underline'
						>
							Try again
						</button>
					</div>
				)}

				{/* FILTER PANEL */}
				<div className='mb-6 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#101827] sm:p-5'>
					<div className='flex flex-col gap-4 lg:flex-row lg:items-center'>
						<form
							onSubmit={e => {
								e.preventDefault()
								setSearch(searchInput)
							}}
							className='flex flex-1 gap-2'
						>
							<div className='relative flex-1'>
								<Search
									size={18}
									className='absolute left-3 top-1/2 -translate-y-1/2 text-slate-400'
								/>
								<input
									type='search'
									value={searchInput}
									onChange={e => setSearchInput(e.target.value)}
									placeholder='Search title, category or technology...'
									className='w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white'
								/>
							</div>

							<button
								type='submit'
								className='rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white transition hover:bg-indigo-700'
							>
								Search
							</button>
						</form>

						<div className='flex flex-wrap items-center gap-3'>
							<select
								value={sortType}
								onChange={e => setSortType(e.target.value)}
								className='rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white'
							>
								<option value='newest'>Newest First</option>
								<option value='oldest'>Oldest First</option>
								<option value='atoz'>Title A – Z</option>
								<option value='ztoa'>Title Z – A</option>
							</select>

							<div className='flex rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-900'>
								<button
									onClick={() => setViewMode('grid')}
									title='Grid view'
									className={`rounded-lg p-2 ${viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'text-slate-500 dark:text-slate-400'}`}
								>
									<LayoutGrid size={18} />
								</button>
								<button
									onClick={() => setViewMode('list')}
									title='List view'
									className={`rounded-lg p-2 ${viewMode === 'list' ? 'bg-indigo-600 text-white' : 'text-slate-500 dark:text-slate-400'}`}
								>
									<List size={18} />
								</button>
							</div>
						</div>
					</div>

					{/* CATEGORY FILTER */}
					<div className='mt-5 flex flex-wrap items-center gap-2'>
						{categories.map(item => (
							<button
								key={item}
								onClick={() => setCategory(item)}
								className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
									category === item
										? 'bg-indigo-600 text-white'
										: 'bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-400'
								}`}
							>
								{item}
							</button>
						))}

						{(search || category !== 'All' || searchInput) && (
							<button
								onClick={clearFilters}
								className='inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-red-500 hover:text-red-600'
							>
								<X size={14} />
								Clear filters
							</button>
						)}
					</div>
				</div>

				{/* RESULTS HEADER */}
				<div className='mb-4 flex items-center justify-between'>
					<div>
						<h2 className='font-bold'>All Projects</h2>
						<p className='mt-1 text-xs text-slate-500 dark:text-slate-400'>
							Showing {filteredProjects.length} of {projects.length} projects
						</p>
					</div>
				</div>

				{/* PROJECT GRID */}
				{filteredProjects.length === 0 ? (
					<div className='rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center dark:border-slate-700 dark:bg-[#101827]'>
						<div className='mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800'>
							<FolderKanban size={27} />
						</div>

						<h3 className='mt-5 text-lg font-bold'>
							{projects.length === 0 ? 'No Projects Yet' : 'No Projects Found'}
						</h3>

						<p className='mt-2 text-sm text-slate-500 dark:text-slate-400'>
							{projects.length === 0
								? 'Start building your portfolio by adding your first project.'
								: 'Try changing your search or category filters.'}
						</p>

						{projects.length === 0 ? (
							<button
								onClick={() => navigate('/add-project')}
								className={`${buttonClass} mt-6 bg-indigo-600 text-white hover:bg-indigo-700`}
							>
								<Plus size={17} />
								Add Your First Project
							</button>
						) : (
							<button
								onClick={clearFilters}
								className='mt-5 text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400'
							>
								Clear filters
							</button>
						)}
					</div>
				) : (
					<div
						className={
							viewMode === 'grid'
								? 'grid gap-5 sm:grid-cols-2 xl:grid-cols-3'
								: 'flex flex-col gap-4'
						}
					>
						{filteredProjects.map(project => {
							const imageUrl = getImageUrl(project.image)
							const tech = project.techStack || project.techstack || ''

							return (
								<article
									key={project._id}
									className={`${cardClass} ${viewMode === 'list' ? 'flex flex-col sm:flex-row' : ''}`}
								>
									{/* IMAGE */}
									<div
										className={`relative overflow-hidden bg-slate-100 dark:bg-slate-900 ${viewMode === 'list' ? 'sm:w-64 sm:shrink-0' : ''}`}
									>
										{imageUrl ? (
											<img
												src={imageUrl}
												alt={project.title || 'Project'}
												loading='lazy'
												className={`w-full object-cover transition duration-500 hover:scale-105 ${viewMode === 'grid' ? 'h-48' : 'h-48 sm:h-full sm:min-h-48'}`}
											/>
										) : (
											<div className='flex h-48 items-center justify-center text-slate-400'>
												<FolderKanban size={35} />
											</div>
										)}

										{project.category && (
											<span className='absolute left-3 top-3 rounded-lg bg-black/65 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur'>
												{project.category}
											</span>
										)}
									</div>

									{/* CONTENT */}
									<div className='flex min-w-0 flex-1 flex-col p-5'>
										<div className='flex-1'>
											<h3 className='line-clamp-1 text-lg font-bold'>
												{project.title || 'Untitled Project'}
											</h3>

											<p className='mt-2 line-clamp-2 text-sm leading-6 text-slate-500 dark:text-slate-400'>
												{project.description || 'No description available.'}
											</p>

											<div className='mt-4 flex items-center gap-2 text-xs text-slate-400'>
												<CalendarDays size={14} />
												{getDate(project.createdAt)}
											</div>

											{tech && (
												<div className='mt-4'>
													<div className='mb-2 flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400'>
														<Code2 size={14} />
														Technologies
													</div>
													<p className='line-clamp-2 text-xs leading-5 text-slate-600 dark:text-slate-300'>
														{Array.isArray(tech) ? tech.join(', ') : tech}
													</p>
												</div>
											)}
										</div>

										{/* ACTIONS */}
										<div className='mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800'>
											<div className='flex gap-2'>
												<button
													onClick={() =>
														navigate(`/view-project/${project._id}`)
													}
													title='View project'
													className='rounded-lg bg-blue-50 p-2.5 text-blue-600 transition hover:bg-blue-100 dark:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500/20'
												>
													<Eye size={17} />
												</button>

												<button
													onClick={() =>
														navigate(`/edit-project/${project._id}`)
													}
													title='Edit project'
													className='rounded-lg bg-amber-50 p-2.5 text-amber-600 transition hover:bg-amber-100 dark:bg-amber-500/10 dark:text-amber-400 dark:hover:bg-amber-500/20'
												>
													<Edit3 size={17} />
												</button>

												<button
													onClick={() => deleteProject(project._id)}
													disabled={deletingId === project._id}
													title='Delete project'
													className='rounded-lg bg-red-50 p-2.5 text-red-600 transition hover:bg-red-100 disabled:opacity-50 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20'
												>
													{deletingId === project._id ? (
														<LoaderCircle size={17} className='animate-spin' />
													) : (
														<Trash2 size={17} />
													)}
												</button>
											</div>

											{project.liveLink && (
												<a
													href={project.liveLink}
													target='_blank'
													rel='noreferrer'
													className='inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400'
												>
													Live Demo
													<ExternalLink size={13} />
												</a>
											)}
										</div>
									</div>
								</article>
							)
						})}
					</div>
				)}

				<footer className='mt-10 border-t border-slate-200 py-5 text-center text-xs text-slate-400 dark:border-slate-800'>
					Portfolio Admin Workspace
				</footer>
			</div>
		</div>
	)
}

export default AdminProject

import {
	ArrowUpRight,
	BriefcaseBusiness,
	Clock3,
	Code2,
	FolderKanban,
	GraduationCap,
	Home,
	LayoutDashboard,
	LogOut,
	Mail,
	MessageSquare,
	RefreshCw,
	ShieldCheck,
	UserRound,
	Wrench
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'

const navigationItems = [
	{
		label: 'Dashboard',
		icon: LayoutDashboard,
		path: '/admin-dashboard',
		active: true
	},
	{ label: 'Home', icon: Home, path: '/admin-home' },
	{ label: 'Projects', icon: FolderKanban, path: '/admin-project' },
	{ label: 'Messages', icon: MessageSquare, path: '/admin-messages' },
	{ label: 'Skills', icon: Code2, path: '/admin-skills' },
	{ label: 'Services', icon: Wrench, path: '/admin-services' },
	{ label: 'Education', icon: GraduationCap, path: '/admin-education' },
	{ label: 'About', icon: UserRound, path: '/admin-about' }
]

const extractArray = (response, keys = []) => {
	const data = response?.data

	if (Array.isArray(data)) return data

	const candidates = [data, data?.data, data?.result, data?.results]

	for (const candidate of candidates) {
		if (Array.isArray(candidate)) return candidate

		for (const key of keys) {
			if (Array.isArray(candidate?.[key])) return candidate[key]
		}
	}

	return []
}

const extractObject = response => {
	const data = response?.data

	if (!data) return null

	return (
		data.home ||
		data.about ||
		data.data?.home ||
		data.data?.about ||
		data.data ||
		data
	)
}

const formatDate = date => {
	if (!date) return 'Date unavailable'

	const parsedDate = new Date(date)

	if (Number.isNaN(parsedDate.getTime())) return 'Date unavailable'

	return parsedDate.toLocaleString()
}

const AdminDashboard = () => {
	const navigate = useNavigate()
	const token = localStorage.getItem('token')

	const [projects, setProjects] = useState([])
	const [messages, setMessages] = useState([])
	const [skills, setSkills] = useState([])
	const [services, setServices] = useState([])
	const [education, setEducation] = useState([])
	const [about, setAbout] = useState(null)
	const [home, setHome] = useState(null)

	const [loading, setLoading] = useState(true)
	const [refreshing, setRefreshing] = useState(false)
	const [error, setError] = useState('')

	const fetchData = useCallback(
		async (showLoader = true) => {
			if (showLoader) setLoading(true)
			else setRefreshing(true)

			setError('')

			try {
				const requests = [
					{
						key: 'projects',
						request: API.get('/project'),
						names: ['projects']
					},
					{
						key: 'messages',
						request: API.get('/contact', {
							headers: { 'x-auth-token': token }
						}),
						names: ['messages', 'contacts']
					},
					{ key: 'skills', request: API.get('/skills'), names: ['skills'] },
					{
						key: 'services',
						request: API.get('/service'),
						names: ['services']
					},
					{
						key: 'education',
						request: API.get('/education'),
						names: ['education', 'educations']
					},
					{ key: 'about', request: API.get('/about'), object: true },
					{ key: 'home', request: API.get('/home'), object: true }
				]

				const results = await Promise.allSettled(
					requests.map(item => item.request)
				)

				const values = {}

				results.forEach((result, index) => {
					const config = requests[index]

					if (result.status === 'rejected') {
						console.error(`${config.key} API error:`, result.reason)
						values[config.key] = config.object ? null : []
						return
					}

					values[config.key] = config.object
						? extractObject(result.value)
						: extractArray(result.value, config.names)
				})

				setProjects(values.projects)
				setMessages(values.messages)
				setSkills(values.skills)
				setServices(values.services)
				setEducation(values.education)
				setAbout(values.about)
				setHome(values.home)

				const failed = results.filter(
					result => result.status === 'rejected'
				).length

				if (failed === results.length) {
					setError(
						'Unable to load dashboard data. Please check your backend connection.'
					)
				} else if (failed > 0) {
					setError(
						`${failed} section(s) could not be loaded. Other dashboard sections are available.`
					)
				}
			} catch (err) {
				console.error('Dashboard error:', err)
				setError('Unable to load dashboard information. Please try again.')
			} finally {
				setLoading(false)
				setRefreshing(false)
			}
		},
		[token]
	)

	useEffect(() => {
		if (!token) {
			navigate('/admin-login', { replace: true })
			return
		}

		fetchData()
	}, [token, navigate, fetchData])

	const logout = () => {
		localStorage.removeItem('token')
		localStorage.removeItem('admin')
		navigate('/admin-login', { replace: true })
	}

	const isReplied = message =>
		message.status?.toLowerCase() === 'replied' || message.replied === true

	const pendingMessages = messages.filter(message => !isReplied(message)).length
	const repliedMessages = messages.filter(isReplied).length

	const recentMessages = useMemo(() => {
		return [...messages]
			.sort((a, b) => {
				return new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
			})
			.slice(0, 5)
	}, [messages])

	const stats = [
		{
			title: 'Total Projects',
			value: projects.length,
			description: 'Projects in your portfolio',
			icon: BriefcaseBusiness,
			iconStyle: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
			accent: 'from-indigo-500 to-blue-500',
			path: '/admin-project'
		},
		{
			title: 'Total Messages',
			value: messages.length,
			description: `${pendingMessages} pending · ${repliedMessages} replied`,
			icon: Mail,
			iconStyle: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
			accent: 'from-cyan-500 to-blue-500',
			path: '/admin-messages'
		},
		{
			title: 'Total Skills',
			value: skills.length,
			description: 'Technical skills added',
			icon: Code2,
			iconStyle: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
			accent: 'from-violet-500 to-purple-500',
			path: '/admin-skills'
		},
		{
			title: 'Total Services',
			value: services.length,
			description: 'Services offered',
			icon: Wrench,
			iconStyle: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
			accent: 'from-amber-500 to-orange-500',
			path: '/admin-services'
		},
		{
			title: 'Education Records',
			value: education.length,
			description: 'Academic qualifications',
			icon: GraduationCap,
			iconStyle: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
			accent: 'from-emerald-500 to-teal-500',
			path: '/admin-education'
		},
		{
			title: 'Home Content',
			value: home ? 'Active' : 'Not Set',
			description: 'Homepage hero and social links',
			icon: Home,
			iconStyle: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
			accent: 'from-blue-500 to-cyan-500',
			path: '/admin-home'
		},
		{
			title: 'About Content',
			value: about ? 'Active' : 'Not Set',
			description: 'Portfolio introduction',
			icon: UserRound,
			iconStyle: 'bg-pink-500/10 text-pink-600 dark:text-pink-400',
			accent: 'from-pink-500 to-rose-500',
			path: '/admin-about'
		}
	]

	const managementSections = [
		{
			title: 'Homepage Management',
			description:
				'Edit hero content, profile image, buttons and social links.',
			items: home ? [home] : [],
			icon: Home,
			path: '/admin-home',
			name: () => 'Homepage Content',
			detail: () =>
				home
					? 'Homepage content is configured.'
					: 'Configure your homepage content.',
			empty: 'Homepage content is not configured yet.',
			button: 'Manage Homepage',
			accent: 'text-blue-600 bg-blue-500/10 dark:text-blue-400'
		},
		{
			title: 'Projects',
			description: 'Manage your portfolio projects.',
			items: projects,
			icon: FolderKanban,
			path: '/admin-project',
			name: item => item.title,
			detail: item => item.category || item.description,
			empty: 'No projects added yet.',
			button: 'Manage Projects',
			accent: 'text-indigo-600 bg-indigo-500/10 dark:text-indigo-400'
		},
		{
			title: 'Technical Skills',
			description: 'Manage your technologies and expertise.',
			items: skills,
			icon: Code2,
			path: '/admin-skills',
			name: item => item.name,
			detail: item => item.category,
			empty: 'No skills added yet.',
			button: 'Manage Skills',
			accent: 'text-violet-600 bg-violet-500/10 dark:text-violet-400'
		},
		{
			title: 'Services',
			description: 'Manage the services you offer.',
			items: services,
			icon: Wrench,
			path: '/admin-services',
			name: item => item.title,
			detail: item => item.desc || item.description,
			empty: 'No services added yet.',
			button: 'Manage Services',
			accent: 'text-amber-600 bg-amber-500/10 dark:text-amber-400'
		},
		{
			title: 'Education',
			description: 'Manage your academic qualifications.',
			items: education,
			icon: GraduationCap,
			path: '/admin-education',
			name: item => item.degree,
			detail: item => item.institution,
			empty: 'No education records added yet.',
			button: 'Manage Education',
			accent: 'text-emerald-600 bg-emerald-500/10 dark:text-emerald-400'
		},
		{
			title: 'About Management',
			description:
				'Manage your portfolio introduction and personal information.',
			items: about ? [about] : [],
			icon: UserRound,
			path: '/admin-about',
			name: item => item.title || 'About Me',
			detail: item =>
				item.subtitle || item.description || 'Manage About content',
			empty: 'About content is not configured.',
			button: 'Manage About',
			accent: 'text-pink-600 bg-pink-500/10 dark:text-pink-400'
		}
	]

	if (loading) {
		return (
			<div className='flex min-h-screen items-center justify-center bg-slate-50 text-slate-700 dark:bg-[#080d19] dark:text-white'>
				<div className='flex flex-col items-center gap-4'>
					<div className='h-12 w-12 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600' />
					<p className='font-medium'>Loading dashboard...</p>
				</div>
			</div>
		)
	}

	return (
		<div className='min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#080d19] dark:text-slate-100'>
			<div className='flex min-h-screen'>
				{/* SIDEBAR */}
				<aside className='hidden w-64 shrink-0 flex-col justify-between border-r border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d1423] md:flex'>
					<div>
						<div className='mb-10 flex items-center gap-3'>
							<div className='flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-blue-500 text-white shadow-lg shadow-indigo-500/20'>
								<ShieldCheck size={23} />
							</div>
							<div>
								<h2 className='text-lg font-bold tracking-tight'>
									Admin{' '}
									<span className='text-indigo-600 dark:text-indigo-400'>
										Panel
									</span>
								</h2>
								<p className='text-xs text-slate-500 dark:text-slate-400'>
									Portfolio Management
								</p>
							</div>
						</div>

						<p className='mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400'>
							Workspace
						</p>

						<nav className='space-y-2'>
							{navigationItems.map(item => {
								const Icon = item.icon

								return (
									<button
										type='button'
										key={item.path}
										onClick={() => navigate(item.path)}
										className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
											item.active
												? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
												: 'text-slate-600 hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
										}`}
									>
										<Icon size={19} />
										{item.label}
									</button>
								)
							})}
						</nav>
					</div>

					<div className='border-t border-slate-200 pt-5 dark:border-slate-800'>
						<div className='mb-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60'>
							<div className='flex items-center gap-2 text-sm font-semibold'>
								<span className='h-2 w-2 rounded-full bg-emerald-500' />
								Admin session active
							</div>
							<p className='mt-1 text-xs text-slate-500 dark:text-slate-400'>
								Your dashboard is ready.
							</p>
						</div>

						<button
							type='button'
							onClick={logout}
							className='flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-500/20 dark:hover:bg-red-500/10'
						>
							<LogOut size={18} />
							Logout
						</button>
					</div>
				</aside>

				{/* MAIN CONTENT */}
				<main className='min-w-0 flex-1 p-4 sm:p-6 lg:p-10'>
					{/* HEADER */}
					<header className='mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center'>
						<div>
							<p className='mb-2 text-sm font-medium text-indigo-600 dark:text-indigo-400'>
								Welcome to your workspace
							</p>
							<h1 className='text-2xl font-bold tracking-tight sm:text-3xl'>
								Dashboard Overview
							</h1>
							<p className='mt-2 text-sm text-slate-500 dark:text-slate-400'>
								Manage all your portfolio content from one place.
							</p>
						</div>

						<button
							type='button'
							onClick={() => fetchData(false)}
							disabled={refreshing}
							className='inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-indigo-300 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400'
						>
							<RefreshCw
								size={16}
								className={refreshing ? 'animate-spin' : ''}
							/>
							{refreshing ? 'Refreshing...' : 'Refresh Data'}
						</button>
					</header>

					{/* MOBILE NAVIGATION */}
					<div className='mb-7 grid grid-cols-3 gap-2 sm:grid-cols-4 md:hidden'>
						{navigationItems.map(item => {
							const Icon = item.icon

							return (
								<button
									type='button'
									key={item.path}
									onClick={() => navigate(item.path)}
									className={`flex flex-col items-center gap-2 rounded-xl border p-3 text-xs font-semibold transition ${
										item.active
											? 'border-indigo-600 bg-indigo-600 text-white'
											: 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
									}`}
								>
									<Icon size={19} />
									{item.label}
								</button>
							)
						})}
					</div>

					{/* ERROR */}
					{error && (
						<div className='mb-6 flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300 sm:flex-row sm:items-center sm:justify-between'>
							<p>{error}</p>
							<button
								type='button'
								onClick={() => fetchData(false)}
								disabled={refreshing}
								className='font-semibold underline disabled:opacity-50'
							>
								Try again
							</button>
						</div>
					)}

					{/* STATISTICS */}
					<div className='mb-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-3'>
						{stats.map(stat => {
							const Icon = stat.icon

							return (
								<button
									type='button'
									key={stat.title}
									onClick={() => navigate(stat.path)}
									className='group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-[#101827]'
								>
									<div
										className={`absolute right-0 top-0 h-1 w-full bg-gradient-to-r ${stat.accent}`}
									/>

									<div className='flex items-start justify-between'>
										<div>
											<p className='text-sm font-medium text-slate-500 dark:text-slate-400'>
												{stat.title}
											</p>
											<p className='mt-3 text-4xl font-bold tracking-tight'>
												{stat.value}
											</p>
											<p className='mt-2 text-xs text-slate-500 dark:text-slate-400'>
												{stat.description}
											</p>
										</div>

										<div
											className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.iconStyle}`}
										>
											<Icon size={23} />
										</div>
									</div>

									<ArrowUpRight
										className='absolute bottom-5 right-5 text-slate-300 transition group-hover:text-indigo-500'
										size={17}
									/>
								</button>
							)
						})}
					</div>

					{/* RECENT PROJECTS AND MESSAGES */}
					<div className='grid gap-6 xl:grid-cols-2'>
						{/* PROJECTS */}
						<section className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#101827]'>
							<div className='flex items-center justify-between border-b border-slate-200 p-5 dark:border-slate-800 sm:p-6'>
								<div>
									<h2 className='text-lg font-bold'>Recent Projects</h2>
									<p className='mt-1 text-xs text-slate-500 dark:text-slate-400'>
										Your latest portfolio work
									</p>
								</div>
								<button
									type='button'
									onClick={() => navigate('/admin-project')}
									className='flex items-center gap-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400'
								>
									View all <ArrowUpRight size={16} />
								</button>
							</div>

							<div className='space-y-3 p-5 sm:p-6'>
								{projects.length === 0 ? (
									<div className='py-10 text-center'>
										<FolderKanban
											className='mx-auto mb-3 text-slate-400'
											size={34}
										/>
										<p className='font-medium text-slate-600 dark:text-slate-300'>
											No projects found
										</p>
										<p className='mt-1 text-sm text-slate-400'>
											Add a project to see it here.
										</p>
									</div>
								) : (
									projects.slice(0, 5).map((project, index) => (
										<button
											type='button'
											key={project._id || index}
											onClick={() => navigate('/admin-project')}
											className='flex w-full items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 text-left transition hover:border-indigo-200 hover:bg-indigo-50/50 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/5'
										>
											<div className='min-w-0'>
												<p className='truncate text-sm font-semibold'>
													{project.title || 'Untitled Project'}
												</p>
												<p className='mt-1 truncate text-xs text-slate-500 dark:text-slate-400'>
													{project.category || 'Portfolio project'}
												</p>
											</div>
											<ArrowUpRight
												size={17}
												className='shrink-0 text-slate-400'
											/>
										</button>
									))
								)}
							</div>
						</section>

						{/* MESSAGES */}
						<section className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#101827]'>
							<div className='flex items-center justify-between border-b border-slate-200 p-5 dark:border-slate-800 sm:p-6'>
								<div>
									<h2 className='text-lg font-bold'>Recent Messages</h2>
									<p className='mt-1 text-xs text-slate-500 dark:text-slate-400'>
										Latest contact form submissions
									</p>
								</div>
								<button
									type='button'
									onClick={() => navigate('/admin-messages')}
									className='flex items-center gap-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400'
								>
									View all <ArrowUpRight size={16} />
								</button>
							</div>

							<div className='space-y-3 p-5 sm:p-6'>
								{recentMessages.length === 0 ? (
									<div className='py-10 text-center'>
										<MessageSquare
											className='mx-auto mb-3 text-slate-400'
											size={34}
										/>
										<p className='font-medium text-slate-600 dark:text-slate-300'>
											No messages found
										</p>
										<p className='mt-1 text-sm text-slate-400'>
											New contact messages will appear here.
										</p>
									</div>
								) : (
									recentMessages.map((message, index) => (
										<button
											type='button'
											key={message._id || index}
											onClick={() =>
												message._id && navigate(`/view-message/${message._id}`)
											}
											className='w-full rounded-xl border border-slate-100 bg-slate-50 p-4 text-left transition hover:border-indigo-200 hover:bg-indigo-50/50 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/5'
										>
											<div className='flex items-start gap-3'>
												<div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400'>
													<Mail size={18} />
												</div>

												<div className='min-w-0 flex-1'>
													<div className='flex flex-wrap items-center justify-between gap-2'>
														<p className='truncate text-sm font-semibold'>
															{message.name || 'Unknown sender'}
														</p>
														<span
															className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
																isReplied(message)
																	? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400'
																	: 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400'
															}`}
														>
															{isReplied(message) ? 'Replied' : 'Pending'}
														</span>
													</div>

													<p className='mt-1 truncate text-xs text-slate-500 dark:text-slate-400'>
														{message.email || 'No email provided'}
													</p>
													<p className='mt-2 truncate text-sm font-medium text-slate-700 dark:text-slate-200'>
														{message.subject || 'No subject'}
													</p>
													<p className='mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400'>
														{message.message || 'No message content'}
													</p>
													<p className='mt-2 text-xs text-slate-400'>
														{formatDate(message.createdAt)}
													</p>
												</div>

												<ArrowUpRight
													size={17}
													className='shrink-0 text-slate-400'
												/>
											</div>
										</button>
									))
								)}
							</div>
						</section>
					</div>

					{/* MANAGEMENT SECTIONS */}
					<div className='mt-7 grid gap-6 md:grid-cols-2 xl:grid-cols-3'>
						{managementSections.map(section => {
							const Icon = section.icon

							return (
								<section
									key={section.title}
									className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#101827]'
								>
									<div className='flex items-center justify-between border-b border-slate-200 p-5 dark:border-slate-800'>
										<div className='min-w-0'>
											<h2 className='text-lg font-bold'>{section.title}</h2>
											<p className='mt-1 text-xs text-slate-500 dark:text-slate-400'>
												{section.description}
											</p>
										</div>
										<div
											className={`ml-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${section.accent}`}
										>
											<Icon size={20} />
										</div>
									</div>

									<div className='space-y-3 p-5'>
										{section.items.length === 0 ? (
											<div className='py-8 text-center'>
												<Icon
													className='mx-auto mb-3 text-slate-400'
													size={32}
												/>
												<p className='text-sm font-medium text-slate-600 dark:text-slate-300'>
													{section.empty}
												</p>
											</div>
										) : (
											section.items
												.slice(-5)
												.reverse()
												.map((item, index) => (
													<div
														key={item._id || index}
														className='rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60'
													>
														<p className='text-sm font-semibold'>
															{section.name(item) || 'Untitled'}
														</p>
														<p className='mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400'>
															{section.detail(item) || 'No additional details'}
														</p>
													</div>
												))
										)}
									</div>

									<div className='border-t border-slate-200 p-4 dark:border-slate-800'>
										<button
											type='button'
											onClick={() => navigate(section.path)}
											className='w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700'
										>
											{section.button}
										</button>
									</div>
								</section>
							)
						})}
					</div>

					{/* FOOTER */}
					<footer className='mt-10 flex flex-col gap-2 border-t border-slate-200 pt-5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between'>
						<p>Portfolio Admin Dashboard</p>
						<p className='flex items-center gap-2'>
							<Clock3 size={14} />
							Management workspace
						</p>
					</footer>
				</main>
			</div>
		</div>
	)
}

export default AdminDashboard

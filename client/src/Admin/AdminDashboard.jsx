import {
	ArrowUpRight,
	BriefcaseBusiness,
	Clock3,
	Code2,
	FolderKanban,
	GraduationCap,
	LayoutDashboard,
	LogOut,
	Mail,
	MessageSquare,
	RefreshCw,
	ShieldCheck,
	Wrench
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'

const AdminDashboard = () => {
	const navigate = useNavigate()

	const [projects, setProjects] = useState([])
	const [messages, setMessages] = useState([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState('')

	const token = localStorage.getItem('token')

	useEffect(() => {
		if (!token) {
			navigate('/admin-login', { replace: true })
			return
		}

		fetchData()
	}, [])

	const fetchData = async () => {
		setLoading(true)
		setError('')

		try {
			// Fetch both APIs independently.
			const [projectResult, messageResult] = await Promise.allSettled([
				API.get('/project'),
				API.get('/contact', {
					headers: { 'x-auth-token': token }
				})
			])

			// Projects
			if (projectResult.status === 'fulfilled') {
				const data = projectResult.value.data

				setProjects(Array.isArray(data) ? data : data?.projects || [])
			} else {
				console.error('Projects API error:', projectResult.reason)
				setProjects([])
			}

			// Contact messages
			if (messageResult.status === 'fulfilled') {
				const data = messageResult.value.data

				const messageList = Array.isArray(data) ? data : data?.messages || []

				setMessages(messageList)
			} else {
				console.error('Messages API error:', messageResult.reason)
				setMessages([])
				setError(
					messageResult.reason?.response?.data?.msg ||
						messageResult.reason?.response?.data?.message ||
						'Unable to load contact messages. Please check your login or API.'
				)
			}
		} catch (err) {
			console.error('Dashboard error:', err)
			setError('Unable to load dashboard information.')
		} finally {
			setLoading(false)
		}
	}
	const logout = () => {
		localStorage.removeItem('token')
		localStorage.removeItem('admin')
		navigate('/admin-login', { replace: true })
	}

	const navigationItems = [
		{
			label: 'Dashboard',
			icon: LayoutDashboard,
			path: '/admin-dashboard',
			active: true
		},
		{
			label: 'Projects',
			icon: FolderKanban,
			path: '/admin-project'
		},
		{
			label: 'Messages',
			icon: MessageSquare,
			path: '/admin-messages'
		},
		{
			label: 'Skills',
			icon: Code2,
			path: '/admin-skills'
		},
		{
			label: 'Services',
			icon: Wrench,
			path: '/admin-services'
		},
		{
			label: 'Education',
			icon: GraduationCap,
			path: '/admin-education'
		}
	]
	const isReplied = message =>
		message.status?.toLowerCase() === 'replied' || message.replied === true

	const pendingMessages = messages.filter(message => !isReplied(message)).length

	const repliedMessages = messages.filter(message => isReplied(message)).length
	const stats = [
		{
			title: 'Total Projects',
			value: projects.length,
			description: 'Projects in your portfolio',
			icon: BriefcaseBusiness,
			iconStyle: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
			accent: 'from-indigo-500 to-blue-500'
		},
		{
			title: 'Total Messages',
			value: messages.length,
			description: 'Messages received',
			icon: Mail,
			iconStyle: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
			accent: 'from-cyan-500 to-blue-500'
		}
	]

	if (loading) {
		return (
			<div className='min-h-screen flex items-center justify-center bg-slate-50 text-slate-700 dark:bg-[#080d19] dark:text-white'>
				<div className='flex flex-col items-center gap-4'>
					<div className='h-12 w-12 rounded-full border-4 border-indigo-200 border-t-indigo-600 animate-spin' />
					<p className='font-medium'>Loading dashboard...</p>
				</div>
			</div>
		)
	}

	return (
		<div className='min-h-screen bg-slate-50 text-slate-900 dark:bg-[#080d19] dark:text-slate-100 transition-colors duration-300'>
			<div className='flex min-h-screen'>
				{/* SIDEBAR */}
				<aside className='hidden md:flex w-64 shrink-0 flex-col justify-between border-r border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0d1423]'>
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
								Manage your portfolio projects and contact messages.
							</p>
						</div>

						<button
							onClick={fetchData}
							className='inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400'
						>
							<RefreshCw size={16} />
							Refresh Data
						</button>
					</header>

					{/* MOBILE NAVIGATION */}
					<div className='mb-7 grid grid-cols-3 gap-2 md:hidden'>
						{navigationItems.map(item => {
							const Icon = item.icon

							return (
								<button
									key={item.path}
									onClick={() => navigate(item.path)}
									className={`flex flex-col items-center gap-2 rounded-xl border p-3 text-xs font-semibold transition ${
										item.active
											? 'border-indigo-600 bg-indigo-600 text-white'
											: 'border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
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
						<div className='mb-6 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300 sm:flex-row sm:items-center sm:justify-between'>
							<p>{error}</p>
							<button onClick={fetchData} className='font-semibold underline'>
								Try again
							</button>
						</div>
					)}

					{/* STATISTICS */}
					<div className='mb-9 grid gap-5 sm:grid-cols-2'>
						{stats.map(stat => {
							const Icon = stat.icon

							return (
								<div
									key={stat.title}
									className='group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-[#101827]'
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
								</div>
							)
						})}
					</div>

					{/* RECENT CONTENT */}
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
									onClick={() => navigate('/admin-project')}
									className='flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400'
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
									projects.slice(0, 5).map(project => (
										<button
											key={project._id}
											onClick={() => navigate('/admin-project')}
											className='flex w-full items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 text-left transition hover:border-indigo-200 hover:bg-indigo-50/50 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/5'
										>
											<div className='min-w-0'>
												<p className='truncate text-sm font-semibold'>
													{project.title || 'Untitled Project'}
												</p>
												<p className='mt-1 text-xs text-slate-500 dark:text-slate-400'>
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
									className='flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400'
								>
									View all <ArrowUpRight size={16} />
								</button>
							</div>

							<div className='space-y-3 p-5 sm:p-6'>
								{messages.length === 0 ? (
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
									[...messages]
										.sort(
											(a, b) =>
												new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
										)
										.slice(0, 5)
										.map(message => (
											<button
												type='button'
												key={message._id}
												onClick={() => navigate(`/view-message/${message._id}`)}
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
																	message.status === 'Replied' ||
																	message.replied === true
																		? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400'
																		: 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400'
																}`}
															>
																{message.status === 'Replied' ||
																message.replied === true
																	? 'Replied'
																	: 'Pending'}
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
															{message.createdAt
																? new Date(message.createdAt).toLocaleString()
																: 'Date unavailable'}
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

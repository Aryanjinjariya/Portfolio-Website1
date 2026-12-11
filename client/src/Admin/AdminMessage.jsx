import {
	ArrowLeft,
	Clock3,
	Eye,
	Inbox,
	Mail,
	MessageSquare,
	RefreshCw,
	Reply,
	Search,
	Trash2
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'

const AdminMessage = () => {
	const token = localStorage.getItem('token')
	const navigate = useNavigate()

	const [messages, setMessages] = useState([])
	const [searchInput, setSearchInput] = useState('')
	const [search, setSearch] = useState('')
	const [sortType, setSortType] = useState('newest')
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState('')
	const [deletingId, setDeletingId] = useState(null)

	useEffect(() => {
		if (!token) {
			navigate('/admin-login', { replace: true })
			return
		}

		fetchMessages()
	}, [])

	const fetchMessages = async () => {
		setLoading(true)
		setError('')

		try {
			const res = await API.get('/contact', {
				headers: { 'x-auth-token': token }
			})

			setMessages(Array.isArray(res.data) ? res.data : res.data?.messages || [])
		} catch (err) {
			console.error('Fetch messages error:', err)
			setError(
				err.response?.data?.message ||
					'Unable to load messages. Please try again.'
			)
		} finally {
			setLoading(false)
		}
	}

	const handleSearch = () => setSearch(searchInput)

	const filteredMessages = useMemo(() => {
		let filtered = [...messages]

		if (search.trim()) {
			const query = search.trim().toLowerCase()

			filtered = filtered.filter(message =>
				`${message.name || ''} ${message.email || ''} ${message.subject || ''}`
					.toLowerCase()
					.includes(query)
			)
		}

		switch (sortType) {
			case 'atoz':
				filtered.sort((a, b) => (a.name || '').localeCompare(b.name || ''))
				break

			case 'ztoa':
				filtered.sort((a, b) => (b.name || '').localeCompare(a.name || ''))
				break

			case 'oldest':
				filtered.sort(
					(a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0)
				)
				break

			default:
				filtered.sort(
					(a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
				)
		}

		return filtered
	}, [messages, search, sortType])

	const deleteMessage = async id => {
		if (!window.confirm('Are you sure you want to delete this message?')) {
			return
		}

		setDeletingId(id)

		try {
			await API.delete(`/contact/${id}`, {
				headers: { 'x-auth-token': token }
			})

			setMessages(prev => prev.filter(message => message._id !== id))
		} catch (err) {
			console.error('Delete message error:', err)
			alert(
				err.response?.data?.message ||
					'Unable to delete message. Please try again.'
			)
		} finally {
			setDeletingId(null)
		}
	}

	const pendingCount = messages.filter(
		message => message.status?.toLowerCase() !== 'replied'
	).length

	const repliedCount = messages.filter(
		message => message.status?.toLowerCase() === 'replied'
	).length
	if (loading) {
		return (
			<div className='flex min-h-screen items-center justify-center bg-slate-50 text-slate-700 dark:bg-[#080d19] dark:text-white'>
				<div className='flex flex-col items-center gap-4'>
					<div className='h-11 w-11 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600' />
					<p className='text-sm font-medium'>Loading messages...</p>
				</div>
			</div>
		)
	}

	return (
		<div className='min-h-screen bg-slate-50 p-4 text-slate-900 transition-colors duration-300 dark:bg-[#080d19] dark:text-slate-100 sm:p-6 lg:p-10'>
			<div className='mx-auto max-w-7xl'>
				{/* HEADER */}
				<header className='mb-8'>
					<button
						type='button'
						onClick={() => navigate('/admin-dashboard')}
						className='mb-6 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition-all duration-200 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-400'
					>
						<ArrowLeft size={17} />
						Back to Dashboard
					</button>

					<div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
						<div>
							<div className='mb-2 flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400'>
								<MessageSquare size={17} />
								Admin Workspace
							</div>

							<h1 className='text-2xl font-bold tracking-tight sm:text-3xl'>
								Message Management
							</h1>

							<p className='mt-2 text-sm text-slate-500 dark:text-slate-400'>
								View, search, reply to, and manage contact messages.
							</p>
						</div>

						<button
							type='button'
							onClick={fetchMessages}
							className='inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400'
						>
							<RefreshCw size={16} />
							Refresh
						</button>
					</div>
				</header>

				{/* ERROR */}
				{error && (
					<div className='mb-6 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300 sm:flex-row sm:items-center sm:justify-between'>
						<p>{error}</p>
						<button onClick={fetchMessages} className='font-semibold underline'>
							Try again
						</button>
					</div>
				)}

				{/* STATISTICS */}
				<div className='mb-7 grid gap-4 sm:grid-cols-3'>
					<div className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#101827]'>
						<div className='flex items-center justify-between'>
							<p className='text-sm font-medium text-slate-500 dark:text-slate-400'>
								Total Messages
							</p>
							<div className='rounded-xl bg-indigo-500/10 p-3 text-indigo-600 dark:text-indigo-400'>
								<Mail size={20} />
							</div>
						</div>
						<p className='mt-3 text-3xl font-bold'>{messages.length}</p>
					</div>

					<div className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#101827]'>
						<div className='flex items-center justify-between'>
							<p className='text-sm font-medium text-slate-500 dark:text-slate-400'>
								Pending Replies
							</p>
							<div className='rounded-xl bg-amber-500/10 p-3 text-amber-600 dark:text-amber-400'>
								<Clock3 size={20} />
							</div>
						</div>
						<p className='mt-3 text-3xl font-bold'>{pendingCount}</p>
					</div>

					<div className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#101827]'>
						<div className='flex items-center justify-between'>
							<p className='text-sm font-medium text-slate-500 dark:text-slate-400'>
								Replied Messages
							</p>
							<div className='rounded-xl bg-emerald-500/10 p-3 text-emerald-600 dark:text-emerald-400'>
								<Reply size={20} />
							</div>
						</div>
						<p className='mt-3 text-3xl font-bold'>{repliedCount}</p>
					</div>
				</div>

				{/* TABLE CONTAINER */}
				<section className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#101827]'>
					{/* FILTER HEADER */}
					<div className='border-b border-slate-200 p-5 dark:border-slate-800 sm:p-6'>
						<div className='mb-5'>
							<h2 className='text-lg font-bold'>All Messages</h2>
							<p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>
								{filteredMessages.length} message(s) found
							</p>
						</div>

						<div className='flex flex-col gap-3 md:flex-row'>
							<form
								onSubmit={e => {
									e.preventDefault()
									handleSearch()
								}}
								className='flex min-w-0 flex-1 gap-2'
							>
								<div className='relative flex-1'>
									<Search
										size={18}
										className='absolute left-3 top-1/2 -translate-y-1/2 text-slate-400'
									/>
									<input
										type='text'
										placeholder='Search by name, email or subject...'
										value={searchInput}
										onChange={e => setSearchInput(e.target.value)}
										className='w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white'
									/>
								</div>

								<button
									type='submit'
									className='rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700'
								>
									Search
								</button>
							</form>

							<select
								value={sortType}
								onChange={e => setSortType(e.target.value)}
								className='rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
							>
								<option value='newest'>Newest First</option>
								<option value='oldest'>Oldest First</option>
								<option value='atoz'>Name: A to Z</option>
								<option value='ztoa'>Name: Z to A</option>
							</select>
						</div>
					</div>

					{/* RESPONSIVE TABLE */}
					<div className='overflow-x-auto'>
						<table className='w-full min-w-[850px] text-left text-sm'>
							<thead className='bg-slate-50 text-xs uppercase tracking-wider text-slate-500 dark:bg-slate-900/70 dark:text-slate-400'>
								<tr>
									<th className='px-6 py-4 font-semibold'>Sender</th>
									<th className='px-6 py-4 font-semibold'>Email</th>
									<th className='px-6 py-4 font-semibold'>Date</th>
									<th className='px-6 py-4 font-semibold'>Time</th>
									<th className='px-6 py-4 font-semibold'>Status</th>
									<th className='px-6 py-4 text-right font-semibold'>
										Actions
									</th>
								</tr>
							</thead>

							<tbody className='divide-y divide-slate-100 dark:divide-slate-800'>
								{filteredMessages.length === 0 ? (
									<tr>
										<td colSpan='6' className='px-6 py-16 text-center'>
											<Inbox
												size={38}
												className='mx-auto mb-3 text-slate-400'
											/>
											<p className='font-semibold text-slate-600 dark:text-slate-300'>
												No messages found
											</p>
											<p className='mt-1 text-sm text-slate-400'>
												Try another search or check back later.
											</p>
										</td>
									</tr>
								) : (
									filteredMessages.map(message => {
										const date = message.createdAt
											? new Date(message.createdAt)
											: null

										return (
											<tr
												key={message._id}
												className='transition hover:bg-slate-50 dark:hover:bg-slate-800/40'
											>
												<td className='px-6 py-4'>
													<div className='font-semibold text-slate-800 dark:text-slate-100'>
														{message.name || 'Unknown sender'}
													</div>
													{message.subject && (
														<div className='mt-1 max-w-[180px] truncate text-xs text-slate-500 dark:text-slate-400'>
															{message.subject}
														</div>
													)}
												</td>

												<td className='px-6 py-4 text-slate-600 dark:text-slate-300'>
													{message.email || '--'}
												</td>

												<td className='whitespace-nowrap px-6 py-4 text-slate-600 dark:text-slate-300'>
													{date && !Number.isNaN(date.getTime())
														? date.toLocaleDateString()
														: '--'}
												</td>

												<td className='whitespace-nowrap px-6 py-4 text-slate-600 dark:text-slate-300'>
													{date && !Number.isNaN(date.getTime())
														? date.toLocaleTimeString([], {
																hour: '2-digit',
																minute: '2-digit'
															})
														: '--'}
												</td>

												<td className='px-6 py-4'>
													{(() => {
														const isReplied =
															message.status?.toLowerCase() === 'replied'

														return (
															<span
																className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
																	isReplied
																		? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400'
																		: 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400'
																}`}
															>
																<span className='h-1.5 w-1.5 rounded-full bg-current' />
																{isReplied ? 'Replied' : 'Pending'}
															</span>
														)
													})()}
												</td>

												<td className='px-6 py-4'>
													<div className='flex items-center justify-end gap-2'>
														<button
															title='View message'
															aria-label='View message'
															onClick={() =>
																navigate(`/view-message/${message._id}`)
															}
															className='rounded-lg bg-blue-500/10 p-2.5 text-blue-600 transition hover:bg-blue-500 hover:text-white dark:text-blue-400'
														>
															<Eye size={17} />
														</button>

														<button
															title='Reply to message'
															aria-label='Reply to message'
															onClick={() =>
																navigate(`/reply-message/${message._id}`)
															}
															className='rounded-lg bg-emerald-500/10 p-2.5 text-emerald-600 transition hover:bg-emerald-500 hover:text-white dark:text-emerald-400'
														>
															<Reply size={17} />
														</button>

														<button
															title='Delete message'
															aria-label='Delete message'
															disabled={deletingId === message._id}
															onClick={() => deleteMessage(message._id)}
															className='rounded-lg bg-red-500/10 p-2.5 text-red-600 transition hover:bg-red-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50 dark:text-red-400'
														>
															<Trash2 size={17} />
														</button>
													</div>
												</td>
											</tr>
										)
									})
								)}
							</tbody>
						</table>
					</div>

					{/* TABLE FOOTER */}
					<div className='border-t border-slate-200 px-5 py-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400'>
						Showing {filteredMessages.length} of {messages.length} messages
					</div>
				</section>

				<footer className='mt-8 border-t border-slate-200 pt-5 text-center text-xs text-slate-400 dark:border-slate-800'>
					Portfolio Admin Workspace
				</footer>
			</div>
		</div>
	)
}

export default AdminMessage

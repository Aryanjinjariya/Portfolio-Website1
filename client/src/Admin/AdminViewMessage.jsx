import {
	AlertCircle,
	ArrowLeft,
	Clock3,
	FileText,
	Mail,
	MessageSquare,
	RefreshCw,
	Reply,
	User
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import API from '../api/axios'

const AdminViewMessage = () => {
	const { id } = useParams()
	const navigate = useNavigate()

	const [message, setMessage] = useState(null)
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState('')

	useEffect(() => {
		const fetchMessage = async () => {
			setLoading(true)
			setError('')

			try {
				const token = localStorage.getItem('token')

				if (!token) {
					navigate('/admin-login', { replace: true })
					return
				}

				const res = await API.get(`/contact/view/${id}`, {
					headers: { 'x-auth-token': token }
				})

				setMessage(res.data)
			} catch (err) {
				console.error(
					'Fetch message error:',
					err?.response?.data || err.message
				)

				if (err?.response?.status === 401) {
					alert('Session expired. Please login again.')
					localStorage.removeItem('token')
					navigate('/admin-login', { replace: true })
					return
				}

				setError(
					err.response?.data?.message ||
						'Unable to load this message. Please try again.'
				)
			} finally {
				setLoading(false)
			}
		}

		fetchMessage()
	}, [id, navigate])

	const formatDate = value => {
		if (!value) return '--'

		const date = new Date(value)

		if (Number.isNaN(date.getTime())) return '--'

		return date.toLocaleDateString(undefined, {
			day: '2-digit',
			month: 'long',
			year: 'numeric'
		})
	}

	const formatTime = value => {
		if (!value) return '--'

		const date = new Date(value)

		if (Number.isNaN(date.getTime())) return '--'

		return date.toLocaleTimeString([], {
			hour: '2-digit',
			minute: '2-digit'
		})
	}

	const isReplied =
		message?.replied === true || message?.status?.toLowerCase() === 'replied'

	if (loading) {
		return (
			<div className='flex min-h-screen items-center justify-center bg-slate-50 text-slate-700 dark:bg-[#080d19] dark:text-white'>
				<div className='flex flex-col items-center gap-4'>
					<div className='h-11 w-11 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600' />
					<p className='text-sm font-medium'>Loading message...</p>
				</div>
			</div>
		)
	}

	if (error || !message) {
		return (
			<div className='flex min-h-screen items-center justify-center bg-slate-50 px-4 text-slate-900 dark:bg-[#080d19] dark:text-white'>
				<div className='w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-[#101827]'>
					<div className='mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10 text-red-500'>
						<AlertCircle size={28} />
					</div>

					<h2 className='text-xl font-bold'>
						{error ? 'Unable to Load Message' : 'Message Not Found'}
					</h2>

					<p className='mt-2 text-sm text-slate-500 dark:text-slate-400'>
						{error || 'The requested message may have been deleted.'}
					</p>

					<div className='mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center'>
						<button
							onClick={() => navigate('/admin-messages')}
							className='rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold transition hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'
						>
							Back to Messages
						</button>

						{error && (
							<button
								onClick={() => window.location.reload()}
								className='inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700'
							>
								<RefreshCw size={16} />
								Try Again
							</button>
						)}
					</div>
				</div>
			</div>
		)
	}

	const infoItems = [
		{
			label: 'Sender Name',
			value: message.name || '--',
			icon: User
		},
		{
			label: 'Email Address',
			value: message.email || '--',
			icon: Mail
		},
		{
			label: 'Subject',
			value: message.subject || '--',
			icon: FileText
		},
		{
			label: 'Received Date',
			value: formatDate(message.createdAt),
			icon: Clock3
		}
	]

	return (
		<div className='min-h-screen bg-slate-50 px-4 py-6 text-slate-900 transition-colors duration-300 dark:bg-[#080d19] dark:text-slate-100 sm:px-6 lg:px-10'>
			<div className='mx-auto max-w-5xl'>
				{/* HEADER */}
				<header className='mb-8'>
					<button
						onClick={() => navigate('/admin-messages')}
						className='mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400'
					>
						<ArrowLeft size={17} />
						Back to Messages
					</button>

					<div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
						<div>
							<div className='mb-2 flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400'>
								<MessageSquare size={17} />
								Admin Workspace
							</div>

							<h1 className='text-2xl font-bold tracking-tight sm:text-3xl'>
								Message Details
							</h1>

							<p className='mt-2 text-sm text-slate-500 dark:text-slate-400'>
								Read and manage the contact message.
							</p>
						</div>

						<span
							className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold ${
								isReplied
									? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400'
									: 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400'
							}`}
						>
							<span className='h-2 w-2 rounded-full bg-current' />
							{isReplied ? 'Replied' : 'Pending Reply'}
						</span>
					</div>
				</header>

				{/* MESSAGE INFORMATION */}
				<section className='mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#101827] sm:p-7'>
					<div className='mb-6 flex items-center gap-3 border-b border-slate-100 pb-5 dark:border-slate-800'>
						<div className='flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'>
							<User size={21} />
						</div>

						<div>
							<h2 className='font-bold'>Sender Information</h2>
							<p className='text-xs text-slate-500 dark:text-slate-400'>
								Contact details and submission information
							</p>
						</div>
					</div>

					<div className='grid gap-4 sm:grid-cols-2'>
						{infoItems.map(item => {
							const Icon = item.icon

							return (
								<div
									key={item.label}
									className='rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60'
								>
									<div className='mb-3 flex items-center gap-2 text-slate-400'>
										<Icon size={17} />
										<span className='text-xs font-semibold uppercase tracking-wider'>
											{item.label}
										</span>
									</div>

									<p className='break-words text-sm font-semibold text-slate-800 dark:text-slate-100'>
										{item.value}
									</p>
								</div>
							)
						})}
					</div>

					<div className='mt-4 rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60'>
						<div className='mb-2 flex items-center gap-2 text-slate-400'>
							<Clock3 size={17} />
							<span className='text-xs font-semibold uppercase tracking-wider'>
								Received Time
							</span>
						</div>

						<p className='text-sm font-semibold text-slate-800 dark:text-slate-100'>
							{formatTime(message.createdAt)}
						</p>
					</div>
				</section>

				{/* MESSAGE CONTENT */}
				<section className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#101827] sm:p-7'>
					<div className='mb-6 flex items-center gap-3 border-b border-slate-100 pb-5 dark:border-slate-800'>
						<div className='flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400'>
							<MessageSquare size={21} />
						</div>

						<div>
							<h2 className='font-bold'>Message Content</h2>
							<p className='text-xs text-slate-500 dark:text-slate-400'>
								Original message submitted through your portfolio
							</p>
						</div>
					</div>

					<div className='min-h-40 rounded-xl border border-slate-100 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/60 sm:p-6'>
						<p className='whitespace-pre-wrap break-words text-sm leading-7 text-slate-700 dark:text-slate-300'>
							{message.message || 'No message content available.'}
						</p>
					</div>

					{/* ACTIONS */}
					<div className='mt-6 flex flex-col gap-3 border-t border-slate-100 pt-6 dark:border-slate-800 sm:flex-row sm:justify-end'>
						<button
							onClick={() => navigate('/admin-messages')}
							className='rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
						>
							Back to Messages
						</button>

						<button
							onClick={() => navigate(`/reply-message/${id}`)}
							className='inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-700'
						>
							<Reply size={17} />
							Reply to Message
						</button>
					</div>
				</section>

				<footer className='mt-8 border-t border-slate-200 pt-5 text-center text-xs text-slate-400 dark:border-slate-800'>
					Portfolio Admin Workspace
				</footer>
			</div>
		</div>
	)
}

export default AdminViewMessage

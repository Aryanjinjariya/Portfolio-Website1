import {
	AlertCircle,
	ArrowLeft,
	CheckCircle,
	FileText,
	LoaderCircle,
	Mail,
	MessageSquare,
	Reply,
	Send,
	User
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import API from '../api/axios'

const AdminReplyMessage = () => {
	const { id } = useParams()
	const navigate = useNavigate()

	const [message, setMessage] = useState(null)
	const [reply, setReply] = useState('')
	const [loading, setLoading] = useState(false)
	const [fetching, setFetching] = useState(true)
	const [error, setError] = useState('')
	const [success, setSuccess] = useState('')

	const token = localStorage.getItem('token')

	useEffect(() => {
		const fetchMessage = async () => {
			setFetching(true)
			setError('')

			if (!token) {
				navigate('/admin-login', { replace: true })
				return
			}

			try {
				const res = await API.get(`/contact/view/${id}`, {
					headers: {
						'x-auth-token': token
					}
				})
				setMessage(res.data)
			} catch (err) {
				console.error('Fetch message error:', err)

				if (err.response?.status === 401) {
					localStorage.removeItem('token')
					navigate('/admin-login', { replace: true })
					return
				}

				setError(
					err.response?.data?.msg ||
						err.response?.data?.message ||
						'Unable to load this message. Please try again.'
				)
			} finally {
				setFetching(false)
			}
		}

		fetchMessage()
	}, [id, navigate, token])

	const sendReply = async e => {
		e.preventDefault()

		if (!reply.trim()) {
			setError('Please enter your reply before sending.')
			return
		}

		if (!token) {
			navigate('/admin-login', { replace: true })
			return
		}

		setLoading(true)
		setError('')
		setSuccess('')

		try {
			const res = await API.post(
				`/contact/reply/${id}`,
				{ reply: reply.trim() },
				{
					headers: {
						'x-auth-token': token
					}
				}
			)

			if (res.data?.success !== true) {
				throw new Error(res.data?.msg || 'Unable to save your reply.')
			}

			if (res.data.emailSent === true) {
				setSuccess('Your reply was saved and the email was sent successfully.')
			} else {
				setSuccess(
					res.data.msg ||
						'Your reply was saved, but the email could not be delivered.'
				)
			}

			setMessage(prev => ({
				...prev,
				reply: reply.trim(),
				status: 'replied',
				replied: true
			}))

			setReply('')

			// Allow the success message to be read before navigation.
			setTimeout(() => {
				navigate('/admin-messages', { replace: true })
			}, 2200)
		} catch (err) {
			console.error('Send reply error:', err)
			console.error('STATUS:', err.response?.status)
			console.error('BACKEND RESPONSE:', err.response?.data)
			console.error('REQUEST URL:', err.config?.url)
			console.error('FULL ERROR:', err)

			if (err.response?.status === 401) {
				localStorage.removeItem('token')
				navigate('/admin-login', { replace: true })
				return
			}

			setError(
				err.response?.data?.msg ||
					err.response?.data?.message ||
					err.message ||
					'Failed to send reply. Please try again.'
			)
		} finally {
			setLoading(false)
		}
	}

	if (fetching) {
		return (
			<div className='flex min-h-screen items-center justify-center bg-slate-50 text-slate-700 dark:bg-[#080d19] dark:text-white'>
				<div className='flex flex-col items-center gap-4'>
					<div className='h-11 w-11 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600' />
					<p className='text-sm font-medium'>Loading message...</p>
				</div>
			</div>
		)
	}

	if (error && !message) {
		return (
			<div className='flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-[#080d19]'>
				<div className='w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-[#101827]'>
					<AlertCircle size={36} className='mx-auto mb-4 text-red-500' />

					<h2 className='text-xl font-bold text-slate-900 dark:text-white'>
						Message Not Available
					</h2>

					<p className='mt-2 text-sm text-slate-500 dark:text-slate-400'>
						{error}
					</p>

					<button
						type='button'
						onClick={() => navigate('/admin-messages')}
						className='mt-6 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700'
					>
						Back to Messages
					</button>
				</div>
			</div>
		)
	}

	if (!message) return null

	return (
		<div className='min-h-screen bg-slate-50 px-4 py-6 text-slate-900 transition-colors duration-300 dark:bg-[#080d19] dark:text-slate-100 sm:px-6 lg:px-10'>
			<div className='mx-auto max-w-5xl'>
				{/* HEADER */}
				<header className='mb-8'>
					<button
						type='button'
						onClick={() => navigate('/admin-messages')}
						className='mb-6 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400'
					>
						<ArrowLeft size={17} />
						Back to Messages
					</button>

					<div className='flex items-center gap-3'>
						<div className='flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'>
							<Reply size={24} />
						</div>

						<div>
							<h1 className='text-2xl font-bold tracking-tight sm:text-3xl'>
								Reply to Message
							</h1>
							<p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>
								Read the inquiry and compose your response.
							</p>
						</div>
					</div>
				</header>

				{/* SUCCESS MESSAGE */}
				{success && (
					<div className='mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400'>
						<CheckCircle size={20} className='shrink-0' />
						<p>{success}</p>
					</div>
				)}

				{/* ERROR MESSAGE */}
				{error && (
					<div className='mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300'>
						<AlertCircle size={20} className='shrink-0' />
						<p>{error}</p>
					</div>
				)}

				{/* ORIGINAL MESSAGE */}
				<section className='mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#101827] sm:p-7'>
					<div className='mb-6 border-b border-slate-100 pb-5 dark:border-slate-800'>
						<h2 className='font-bold'>Original Message</h2>
						<p className='mt-1 text-xs text-slate-500 dark:text-slate-400'>
							Contact information and original inquiry
						</p>
					</div>

					<div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
						<div className='rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60'>
							<div className='mb-2 flex items-center gap-2 text-slate-400'>
								<User size={17} />
								<span className='text-xs font-semibold uppercase tracking-wider'>
									Name
								</span>
							</div>
							<p className='break-words text-sm font-semibold'>
								{message.name || '--'}
							</p>
						</div>

						<div className='rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60'>
							<div className='mb-2 flex items-center gap-2 text-slate-400'>
								<Mail size={17} />
								<span className='text-xs font-semibold uppercase tracking-wider'>
									Email
								</span>
							</div>
							<p className='break-words text-sm font-semibold'>
								{message.email || '--'}
							</p>
						</div>

						<div className='rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60'>
							<div className='mb-2 flex items-center gap-2 text-slate-400'>
								<FileText size={17} />
								<span className='text-xs font-semibold uppercase tracking-wider'>
									Subject
								</span>
							</div>
							<p className='break-words text-sm font-semibold'>
								{message.subject || '--'}
							</p>
						</div>
					</div>

					<div className='mt-4 rounded-xl border border-slate-100 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/60'>
						<div className='mb-3 flex items-center gap-2 text-slate-400'>
							<MessageSquare size={17} />
							<span className='text-xs font-semibold uppercase tracking-wider'>
								Original Message
							</span>
						</div>

						<p className='whitespace-pre-wrap break-words text-sm leading-7 text-slate-700 dark:text-slate-300'>
							{message.message || 'No message content available.'}
						</p>
					</div>
				</section>

				{/* REPLY FORM */}
				<section className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#101827] sm:p-7'>
					<div className='mb-6 flex items-center gap-3 border-b border-slate-100 pb-5 dark:border-slate-800'>
						<div className='flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'>
							<Send size={21} />
						</div>

						<div>
							<h2 className='font-bold'>Compose Reply</h2>
							<p className='text-xs text-slate-500 dark:text-slate-400'>
								Write your response to this inquiry.
							</p>
						</div>
					</div>

					<form onSubmit={sendReply}>
						<div className='mb-5'>
							<label className='mb-2 block text-sm font-semibold'>
								Recipient
							</label>

							<div className='flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-900'>
								<Mail size={17} className='shrink-0 text-slate-400' />
								<span className='break-all text-sm text-slate-600 dark:text-slate-300'>
									{message.email || '--'}
								</span>
							</div>
						</div>

						<div className='mb-5'>
							<label
								htmlFor='reply'
								className='mb-2 block text-sm font-semibold'
							>
								Your Reply
							</label>

							<textarea
								id='reply'
								rows={8}
								maxLength={5000}
								required
								disabled={loading || !!success}
								value={reply}
								onChange={e => setReply(e.target.value)}
								placeholder='Hello, thank you for contacting me...'
								className='w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-white'
							/>

							<div className='mt-2 flex justify-end text-xs text-slate-400'>
								{reply.length}/5000 characters
							</div>
						</div>

						<div className='flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 dark:border-slate-800 sm:flex-row sm:justify-end'>
							<button
								type='button'
								onClick={() => navigate('/admin-messages')}
								disabled={loading}
								className='rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
							>
								Cancel
							</button>

							<button
								type='submit'
								disabled={loading || !reply.trim() || !!success}
								className='inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50'
							>
								{loading ? (
									<>
										<LoaderCircle size={17} className='animate-spin' />
										Sending Reply...
									</>
								) : (
									<>
										<Send size={17} />
										Send Reply
									</>
								)}
							</button>
						</div>
					</form>
				</section>

				<footer className='mt-8 border-t border-slate-200 pt-5 text-center text-xs text-slate-400 dark:border-slate-800'>
					Portfolio Admin Workspace
				</footer>
			</div>
		</div>
	)
}

export default AdminReplyMessage

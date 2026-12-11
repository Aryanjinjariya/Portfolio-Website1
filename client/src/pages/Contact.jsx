import { motion } from 'framer-motion'
import { useState } from 'react'
import {
	FaCheckCircle,
	FaEnvelope,
	FaExclamationCircle,
	FaGithub,
	FaLinkedin,
	FaMapMarkerAlt,
	FaPaperPlane
} from 'react-icons/fa'

import API from '../api/axios'

const initialForm = {
	name: '',
	subject: '',
	email: '',
	message: ''
}

const Contact = () => {
	const [form, setForm] = useState(initialForm)
	const [loading, setLoading] = useState(false)
	const [feedback, setFeedback] = useState({
		type: '',
		message: ''
	})

	const handleChange = e => {
		const { name, value } = e.target

		setForm(previous => ({
			...previous,
			[name]: value
		}))

		if (feedback.message) {
			setFeedback({ type: '', message: '' })
		}
	}

	const submit = async e => {
		e.preventDefault()

		if (loading) return

		setLoading(true)
		setFeedback({ type: '', message: '' })

		try {
			await API.post('/contact', form)

			setFeedback({
				type: 'success',
				message:
					'Your message has been sent successfully. Thank you for reaching out!'
			})

			setForm(initialForm)
		} catch (err) {
			console.error('Contact form submission failed:', err)

			setFeedback({
				type: 'error',
				message:
					err.response?.data?.message ||
					'Unable to send your message right now. Please try again later.'
			})
		} finally {
			setLoading(false)
		}
	}

	const inputClass =
		'w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 dark:border-gray-700 dark:bg-[#0b1220] dark:text-white dark:placeholder:text-gray-500 dark:focus:border-indigo-500 dark:focus:bg-[#0b1220]'

	return (
		<main className='relative min-h-screen overflow-hidden bg-white px-6 pb-24 pt-28 text-gray-900 transition-colors duration-300 dark:bg-[#080d19] dark:text-white'>
			{/* BACKGROUND DECORATION */}
			<div className='pointer-events-none absolute -left-32 top-40 h-80 w-80 rounded-full bg-indigo-500/10 blur-[120px]' />
			<div className='pointer-events-none absolute -right-32 top-96 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]' />

			{/* HEADER */}
			<motion.section
				initial={{ opacity: 0, y: 25 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6 }}
				className='relative mx-auto max-w-3xl text-center'
			>
				<div className='mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300'>
					<FaEnvelope />
					Get In Touch
				</div>

				<h1 className='text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl'>
					Let's Start a{' '}
					<span className='bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 bg-clip-text text-transparent'>
						Conversation
					</span>
				</h1>

				<p className='mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 dark:text-gray-400 sm:text-lg'>
					Have a project idea, a question, or an opportunity? I'd be happy to
					hear from you. Send me a message and let's connect.
				</p>
			</motion.section>

			{/* MAIN CONTENT */}
			<section className='relative mx-auto mt-16 grid max-w-6xl gap-8 lg:grid-cols-[0.85fr_1.15fr]'>
				{/* CONTACT INFORMATION */}
				<motion.div
					initial={{ opacity: 0, x: -25 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.6, delay: 0.1 }}
					className='flex flex-col gap-6'
				>
					<div>
						<p className='text-sm font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400'>
							Contact Information
						</p>

						<h2 className='mt-3 text-2xl font-bold sm:text-3xl'>
							Let's connect
						</h2>

						<p className='mt-4 leading-8 text-gray-600 dark:text-gray-400'>
							I'm interested in discussing development projects, collaborations,
							and opportunities to grow as a developer.
						</p>
					</div>

					{/* EMAIL CARD */}
					<a
						href='mailto:aryan13.aj@gmail.com'
						className='group flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-500/5 dark:border-gray-800 dark:bg-[#101827] dark:hover:border-indigo-500/50'
					>
						<div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-xl text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400'>
							<FaEnvelope />
						</div>

						<div className='min-w-0'>
							<p className='text-xs font-semibold uppercase tracking-wider text-gray-400'>
								Email
							</p>
							<p className='mt-1 break-all text-sm font-semibold text-gray-800 transition group-hover:text-indigo-600 dark:text-gray-200 dark:group-hover:text-indigo-400'>
								aryan13.aj@gmail.com
							</p>
						</div>
					</a>

					{/* LOCATION CARD */}
					<div className='flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-[#101827]'>
						<div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-xl text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400'>
							<FaMapMarkerAlt />
						</div>

						<div>
							<p className='text-xs font-semibold uppercase tracking-wider text-gray-400'>
								Location
							</p>
							<p className='mt-1 text-sm font-semibold text-gray-800 dark:text-gray-200'>
								Gujarat, India
							</p>
						</div>
					</div>

					{/* SOCIAL LINKS */}
					<div className='rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-[#101827]'>
						<h3 className='font-bold'>Find me online</h3>

						<p className='mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400'>
							Explore my work and connect with me professionally.
						</p>

						<div className='mt-5 flex gap-3'>
							<a
								href='https://github.com/Aryanjinjariya'
								target='_blank'
								rel='noopener noreferrer'
								aria-label='GitHub profile'
								className='flex h-12 w-12 items-center justify-center rounded-xl border border-gray-200 text-xl text-gray-700 transition hover:-translate-y-1 hover:border-indigo-300 hover:text-indigo-600 dark:border-gray-700 dark:text-gray-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400'
							>
								<FaGithub />
							</a>

							<a
								href='https://linkedin.com/in/aryan-jinjariya-807a23125'
								target='_blank'
								rel='noopener noreferrer'
								aria-label='LinkedIn profile'
								className='flex h-12 w-12 items-center justify-center rounded-xl border border-gray-200 text-xl text-gray-700 transition hover:-translate-y-1 hover:border-indigo-300 hover:text-indigo-600 dark:border-gray-700 dark:text-gray-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400'
							>
								<FaLinkedin />
							</a>
						</div>
					</div>
				</motion.div>

				{/* CONTACT FORM */}
				<motion.div
					initial={{ opacity: 0, x: 25 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.6, delay: 0.2 }}
					className='rounded-3xl border border-gray-200 bg-white p-6 shadow-xl shadow-gray-200/30 sm:p-8 dark:border-gray-800 dark:bg-[#101827] dark:shadow-black/10'
				>
					<div className='mb-7'>
						<h2 className='text-2xl font-bold'>Send Me a Message</h2>
						<p className='mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400'>
							Fill out the form below. I'll get back to you as soon as possible.
						</p>
					</div>

					<form onSubmit={submit} className='space-y-5'>
						{/* NAME */}
						<div>
							<label
								htmlFor='contact-name'
								className='mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300'
							>
								Your Name
							</label>

							<input
								id='contact-name'
								name='name'
								type='text'
								placeholder='Enter your full name'
								value={form.name}
								onChange={handleChange}
								className={inputClass}
								autoComplete='name'
								maxLength={100}
								required
							/>
						</div>

						{/* EMAIL */}
						<div>
							<label
								htmlFor='contact-email'
								className='mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300'
							>
								Email Address
							</label>

							<input
								id='contact-email'
								name='email'
								type='email'
								placeholder='you@example.com'
								value={form.email}
								onChange={handleChange}
								className={inputClass}
								autoComplete='email'
								maxLength={254}
								required
							/>
						</div>

						{/* SUBJECT */}
						<div>
							<label
								htmlFor='contact-subject'
								className='mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300'
							>
								Subject
							</label>

							<input
								id='contact-subject'
								name='subject'
								type='text'
								placeholder='What would you like to discuss?'
								value={form.subject}
								onChange={handleChange}
								className={inputClass}
								maxLength={150}
								required
							/>
						</div>

						{/* MESSAGE */}
						<div>
							<label
								htmlFor='contact-message'
								className='mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300'
							>
								Your Message
							</label>

							<textarea
								id='contact-message'
								name='message'
								rows={6}
								placeholder='Write your message here...'
								value={form.message}
								onChange={handleChange}
								className={`${inputClass} resize-y`}
								maxLength={5000}
								required
							/>
							<p className='mt-2 text-right text-xs text-gray-400'>
								{form.message.length}/5000
							</p>
						</div>

						{/* FEEDBACK */}
						{feedback.message && (
							<div
								role='status'
								aria-live='polite'
								className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
									feedback.type === 'success'
										? 'border-green-200 bg-green-50 text-green-700 dark:border-green-900/50 dark:bg-green-950/20 dark:text-green-400'
										: 'border-red-200 bg-red-50 text-red-700 dark:border-red-900/50 dark:bg-red-950/20 dark:text-red-400'
								}`}
							>
								{feedback.type === 'success' ? (
									<FaCheckCircle className='mt-0.5 shrink-0' />
								) : (
									<FaExclamationCircle className='mt-0.5 shrink-0' />
								)}
								<span>{feedback.message}</span>
							</div>
						)}

						{/* SUBMIT */}
						<button
							type='submit'
							disabled={loading}
							className='flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-1 hover:from-indigo-700 hover:to-blue-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0'
						>
							{loading ? (
								<>
									<span className='h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white' />
									Sending Message...
								</>
							) : (
								<>
									Send Message
									<FaPaperPlane />
								</>
							)}
						</button>

						<p className='text-center text-xs text-gray-400'>
							Your information will only be used to respond to your message.
						</p>
					</form>
				</motion.div>
			</section>
		</main>
	)
}

export default Contact

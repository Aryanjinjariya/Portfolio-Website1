import { ArrowLeft, RefreshCw, Save, UserRound } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'

const initialData = {
	eyebrow: '',
	title: '',
	subtitle: '',
	introTitle: '',
	paragraphs: [],
	quickInfo: [],
	opportunityText: '',
	internshipTitle: '',
	company: '',
	internshipLocation: '',
	internshipPeriod: '',
	internshipDescription: '',
	educationTitle: '',
	educationField: '',
	institution: '',
	educationPeriod: '',
	educationDescription: '',
	approachTitle: '',
	highlightsHeading: '',
	highlights: [],
	ctaTitle: '',
	ctaDescription: '',
	ctaButtonText: ''
}

const inputClass =
	'mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white'

const textareaClass = `${inputClass} min-h-28 resize-y`

// Keep these components outside AdminAbout to prevent input remounting.
const Field = ({ label, value, onChange, multiline = false, rows = 4 }) => (
	<label className='block min-w-0'>
		<span className='text-sm font-semibold text-slate-700 dark:text-slate-300'>
			{label}
		</span>

		{multiline ? (
			<textarea
				rows={rows}
				value={value ?? ''}
				onChange={event => onChange(event.target.value)}
				className={textareaClass}
			/>
		) : (
			<input
				type='text'
				value={value ?? ''}
				onChange={event => onChange(event.target.value)}
				className={inputClass}
			/>
		)}
	</label>
)

const Section = ({ title, description, children }) => (
	<section className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#101827] sm:p-7'>
		<div className='mb-6'>
			<h2 className='text-lg font-bold text-slate-900 dark:text-white'>
				{title}
			</h2>

			{description && (
				<p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>
					{description}
				</p>
			)}
		</div>

		<div className='grid gap-5 md:grid-cols-2'>{children}</div>
	</section>
)

const parseQuickInfo = value =>
	value
		.split('\n')
		.map(line => {
			const [label, ...rest] = line.split('|')
			return {
				label: label.trim(),
				value: rest.join('|').trim()
			}
		})
		.filter(item => item.label || item.value)

const parseHighlights = value =>
	value
		.split('\n')
		.map(line => {
			const [title, ...rest] = line.split('|')
			return {
				title: title.trim(),
				description: rest.join('|').trim()
			}
		})
		.filter(item => item.title || item.description)

const AdminAbout = () => {
	const navigate = useNavigate()

	const [form, setForm] = useState(initialData)
	const [loading, setLoading] = useState(true)
	const [saving, setSaving] = useState(false)
	const [error, setError] = useState('')
	const [success, setSuccess] = useState('')

	const fetchAbout = useCallback(async () => {
		setLoading(true)
		setError('')
		setSuccess('')

		try {
			const response = await API.get('/about')

			// Supports both { about: {...} } and direct object responses.
			const aboutData = response.data?.about || response.data

			if (!aboutData || typeof aboutData !== 'object') {
				throw new Error('Invalid About API response.')
			}

			setForm({
				...initialData,
				...aboutData,
				paragraphs: Array.isArray(aboutData.paragraphs)
					? aboutData.paragraphs
					: [],
				quickInfo: Array.isArray(aboutData.quickInfo)
					? aboutData.quickInfo
					: [],
				highlights: Array.isArray(aboutData.highlights)
					? aboutData.highlights
					: []
			})
		} catch (err) {
			console.error('Fetch About Error:', err)

			if (err.response?.status === 401 || err.response?.status === 403) {
				localStorage.removeItem('token')
				navigate('/admin-login', { replace: true })
				return
			}

			setError(
				err.response?.data?.msg ||
					err.response?.data?.message ||
					err.message ||
					'Unable to load About information.'
			)
		} finally {
			setLoading(false)
		}
	}, [navigate])

	useEffect(() => {
		const token = localStorage.getItem('token')

		if (!token) {
			navigate('/admin-login', { replace: true })
			return
		}

		fetchAbout()
	}, [fetchAbout, navigate])

	const updateField = (field, value) => {
		setForm(previous => ({
			...previous,
			[field]: value
		}))
	}

	const saveAbout = async event => {
		event.preventDefault()

		const token = localStorage.getItem('token')

		if (!token) {
			navigate('/admin-login', { replace: true })
			return
		}

		setSaving(true)
		setError('')
		setSuccess('')

		try {
			const payload = {
				...form,
				paragraphs: form.paragraphs || [],
				quickInfo: form.quickInfo || [],
				highlights: form.highlights || []
			}

			const response = await API.put('/about', payload, {
				headers: {
					'x-auth-token': token
				}
			})

			const updatedAbout = response.data?.about || response.data

			if (updatedAbout && typeof updatedAbout === 'object') {
				setForm({
					...initialData,
					...updatedAbout
				})
			}

			setSuccess(
				response.data?.msg || 'About information updated successfully.'
			)
		} catch (err) {
			console.error('Save About Error:', err)

			if (err.response?.status === 401 || err.response?.status === 403) {
				localStorage.removeItem('token')
				navigate('/admin-login', { replace: true })
				return
			}

			setError(
				err.response?.data?.msg ||
					err.response?.data?.message ||
					'Unable to save About information.'
			)
		} finally {
			setSaving(false)
		}
	}

	if (loading) {
		return (
			<div className='flex min-h-screen items-center justify-center bg-slate-50 dark:bg-[#080d19]'>
				<div className='h-10 w-10 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600' />
			</div>
		)
	}

	return (
		<div className='min-h-screen bg-slate-50 px-4 py-8 text-slate-900 dark:bg-[#080d19] dark:text-white sm:px-7 lg:px-10'>
			<div className='mx-auto max-w-6xl'>
				{/* HEADER */}
				<header className='mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
					<div>
						<button
							type='button'
							onClick={() => navigate('/admin-dashboard')}
							className='mb-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400'
						>
							<ArrowLeft size={17} />
							Back to Dashboard
						</button>

						<div className='flex items-center gap-3'>
							<div className='flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'>
								<UserRound size={24} />
							</div>

							<div>
								<h1 className='text-2xl font-bold sm:text-3xl'>
									About Management
								</h1>

								<p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>
									Manage the content displayed on your portfolio About page.
								</p>
							</div>
						</div>
					</div>

					<button
						type='button'
						onClick={fetchAbout}
						disabled={loading || saving}
						className='inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold transition hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800'
					>
						<RefreshCw size={16} />
						Reload
					</button>
				</header>

				{/* MESSAGES */}
				{error && (
					<div className='mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300'>
						{error}
					</div>
				)}

				{success && (
					<div className='mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300'>
						{success}
					</div>
				)}

				<form onSubmit={saveAbout} className='space-y-6'>
					{/* PAGE HEADING */}
					<Section
						title='Page Heading'
						description='The heading and subtitle shown at the top of your About page.'
					>
						<Field
							label='Small Heading'
							value={form.eyebrow}
							onChange={v => updateField('eyebrow', v)}
						/>

						<Field
							label='Main Title'
							value={form.title}
							onChange={v => updateField('title', v)}
						/>

						<div className='md:col-span-2'>
							<Field
								label='Subtitle'
								value={form.subtitle}
								onChange={v => updateField('subtitle', v)}
								multiline
							/>
						</div>

						<Field
							label='Introduction Card Title'
							value={form.introTitle}
							onChange={v => updateField('introTitle', v)}
						/>
					</Section>

					{/* INTRODUCTION */}
					<Section
						title='Introduction'
						description='Separate paragraphs with a blank line.'
					>
						<div className='md:col-span-2'>
							<Field
								label='About Paragraphs'
								value={(form.paragraphs || []).join('\n\n')}
								onChange={v =>
									updateField(
										'paragraphs',
										v
											.split(/\n\s*\n/)
											.map(p => p.trim())
											.filter(Boolean)
									)
								}
								multiline
								rows={10}
							/>
						</div>
					</Section>

					{/* QUICK INFORMATION */}
					<Section
						title='Quick Information'
						description='One item per line, using Label | Value. Example: Name | Aryan Jinjariya'
					>
						<div className='md:col-span-2'>
							<Field
								label='Quick Info Items'
								value={(form.quickInfo || [])
									.map(item => `${item.label || ''} | ${item.value || ''}`)
									.join('\n')}
								onChange={v => updateField('quickInfo', parseQuickInfo(v))}
								multiline
								rows={7}
							/>
						</div>

						<div className='md:col-span-2'>
							<Field
								label='Availability Text'
								value={form.opportunityText}
								onChange={v => updateField('opportunityText', v)}
							/>
						</div>
					</Section>

					{/* INTERNSHIP */}
					<Section title='Internship Experience'>
						<Field
							label='Job Title'
							value={form.internshipTitle}
							onChange={v => updateField('internshipTitle', v)}
						/>

						<Field
							label='Company'
							value={form.company}
							onChange={v => updateField('company', v)}
						/>

						<Field
							label='Location'
							value={form.internshipLocation}
							onChange={v => updateField('internshipLocation', v)}
						/>

						<Field
							label='Duration'
							value={form.internshipPeriod}
							onChange={v => updateField('internshipPeriod', v)}
						/>

						<div className='md:col-span-2'>
							<Field
								label='Description'
								value={form.internshipDescription}
								onChange={v => updateField('internshipDescription', v)}
								multiline
							/>
						</div>
					</Section>

					{/* EDUCATION */}
					<Section title='Education'>
						<Field
							label='Degree'
							value={form.educationTitle}
							onChange={v => updateField('educationTitle', v)}
						/>

						<Field
							label='Field of Study'
							value={form.educationField}
							onChange={v => updateField('educationField', v)}
						/>

						<Field
							label='Institution'
							value={form.institution}
							onChange={v => updateField('institution', v)}
						/>

						<Field
							label='Duration'
							value={form.educationPeriod}
							onChange={v => updateField('educationPeriod', v)}
						/>

						<div className='md:col-span-2'>
							<Field
								label='Description'
								value={form.educationDescription}
								onChange={v => updateField('educationDescription', v)}
								multiline
							/>
						</div>
					</Section>

					{/* HIGHLIGHTS */}
					<Section
						title='Development Highlights'
						description='One highlight per line, using Title | Description.'
					>
						<Field
							label='Section Eyebrow'
							value={form.approachTitle}
							onChange={v => updateField('approachTitle', v)}
						/>

						<Field
							label='Section Heading'
							value={form.highlightsHeading}
							onChange={v => updateField('highlightsHeading', v)}
						/>

						<div className='md:col-span-2'>
							<Field
								label='Highlights'
								value={(form.highlights || [])
									.map(
										item => `${item.title || ''} | ${item.description || ''}`
									)
									.join('\n')}
								onChange={v => updateField('highlights', parseHighlights(v))}
								multiline
								rows={7}
							/>
						</div>
					</Section>

					{/* CONTACT SECTION */}
					<Section title='Final Contact Section'>
						<Field
							label='Title'
							value={form.ctaTitle}
							onChange={v => updateField('ctaTitle', v)}
						/>

						<Field
							label='Button Text'
							value={form.ctaButtonText}
							onChange={v => updateField('ctaButtonText', v)}
						/>

						<div className='md:col-span-2'>
							<Field
								label='Description'
								value={form.ctaDescription}
								onChange={v => updateField('ctaDescription', v)}
								multiline
							/>
						</div>
					</Section>

					{/* SAVE BUTTON */}
					<div className='sticky bottom-4 flex justify-end rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur dark:border-slate-700 dark:bg-[#101827]/95'>
						<button
							type='submit'
							disabled={saving}
							className='inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60'
						>
							<Save size={18} />
							{saving ? 'Saving...' : 'Save About Changes'}
						</button>
					</div>
				</form>
			</div>
		</div>
	)
}

export default AdminAbout

import { ArrowLeft, Plus, RefreshCw, Save, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'

const defaultHome = {
	eyebrow: 'Junior Software Developer',
	greeting: "Hello, I'm",
	firstName: 'Aryan',
	lastName: 'Jinjariya.',
	role: 'MERN Stack Developer | React.js | Node.js',
	heading: 'Building modern experiences with MERN Stack.',
	description:
		"I'm a Full-Stack Developer focused on creating responsive, user-friendly web applications using React.js, Node.js, Express.js, and MongoDB. I enjoy solving problems, learning new technologies, and turning ideas into practical digital products.",
	profileImage: '',
	primaryButtonText: 'Explore My Projects',
	primaryButtonLink: '/projects',
	secondaryButtonText: 'Contact Me',
	secondaryButtonLink: '/contact',
	githubUrl: 'https://github.com/Aryanjinjariya',
	linkedinUrl: 'https://linkedin.com/in/aryan-jinjariya-807a23125',
	socialHeading: 'Find me on',
	technologyHeading: 'Technologies I Work With',
	technologies: [
		'React.js',
		'Node.js',
		'Express.js',
		'MongoDB',
		'JavaScript',
		'Tailwind CSS'
	],
	cardTitle: 'Full-Stack Development',
	cardSubtitle: 'React · Node · MongoDB',
	floatingTitle: 'Creating with passion',
	floatingSubtitle: 'One project at a time.'
}

const AdminHome = () => {
	const navigate = useNavigate()
	const token = localStorage.getItem('token')

	const [home, setHome] = useState(defaultHome)
	const [newTechnology, setNewTechnology] = useState('')
	const [loading, setLoading] = useState(true)
	const [saving, setSaving] = useState(false)
	const [message, setMessage] = useState('')
	const [error, setError] = useState('')

	useEffect(() => {
		if (!token) {
			navigate('/admin-login', { replace: true })
			return
		}

		fetchHome()
	}, [])

	const fetchHome = async () => {
		try {
			setLoading(true)
			setError('')

			const response = await API.get('/home')
			const data = response.data?.home || response.data

			if (data) {
				setHome({
					...defaultHome,
					...data,
					technologies: Array.isArray(data.technologies)
						? data.technologies
						: defaultHome.technologies
				})
			}
		} catch (err) {
			console.error('Fetch Home Error:', err)
			setError(err.response?.data?.msg || 'Unable to load Home information.')
		} finally {
			setLoading(false)
		}
	}

	const handleChange = e => {
		const { name, value } = e.target

		setHome(prev => ({
			...prev,
			[name]: value
		}))
	}

	const addTechnology = () => {
		const value = newTechnology.trim()

		if (!value) return

		if (
			home.technologies.some(item => item.toLowerCase() === value.toLowerCase())
		) {
			setError('This technology already exists.')
			return
		}

		setHome(prev => ({
			...prev,
			technologies: [...prev.technologies, value]
		}))

		setNewTechnology('')
		setError('')
	}

	const removeTechnology = index => {
		setHome(prev => ({
			...prev,
			technologies: prev.technologies.filter((_, i) => i !== index)
		}))
	}

	const updateTechnology = (index, value) => {
		setHome(prev => ({
			...prev,
			technologies: prev.technologies.map((item, i) =>
				i === index ? value : item
			)
		}))
	}

	const handleSubmit = async e => {
		e.preventDefault()

		try {
			setSaving(true)
			setError('')
			setMessage('')

			const response = await API.put('/home', home, {
				headers: {
					'x-auth-token': token
				}
			})

			const data = response.data?.home || response.data

			setHome(prev => ({
				...prev,
				...data
			}))

			setMessage(response.data?.msg || 'Home information updated successfully!')
		} catch (err) {
			console.error('Update Home Error:', err)
			setError(err.response?.data?.msg || 'Unable to update Home information.')
		} finally {
			setSaving(false)
		}
	}

	const inputClass =
		'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white'

	const labelClass =
		'mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300'

	const Field = ({ label, name, type = 'text', placeholder }) => (
		<div>
			<label className={labelClass} htmlFor={name}>
				{label}
			</label>
			<input
				id={name}
				name={name}
				type={type}
				value={home[name] || ''}
				onChange={handleChange}
				placeholder={placeholder || label}
				className={inputClass}
			/>
		</div>
	)

	const Section = ({ title, description, children }) => (
		<section className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#101827] sm:p-7'>
			<div className='mb-6'>
				<h2 className='text-lg font-bold'>{title}</h2>
				{description && (
					<p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>
						{description}
					</p>
				)}
			</div>
			{children}
		</section>
	)

	if (loading) {
		return (
			<div className='flex min-h-screen items-center justify-center bg-slate-50 dark:bg-[#080d19]'>
				<RefreshCw className='animate-spin text-indigo-600' size={35} />
			</div>
		)
	}

	return (
		<div className='min-h-screen bg-slate-50 p-4 text-slate-900 dark:bg-[#080d19] dark:text-white sm:p-7 lg:p-10'>
			<div className='mx-auto max-w-5xl'>
				{/* HEADER */}
				<header className='mb-8 flex flex-wrap items-center justify-between gap-4'>
					<div className='flex items-center gap-3'>
						<button
							onClick={() => navigate('/admin-dashboard')}
							className='rounded-xl border border-slate-200 bg-white p-3 hover:border-indigo-500 dark:border-slate-700 dark:bg-slate-900'
						>
							<ArrowLeft size={19} />
						</button>

						<div>
							<h1 className='text-2xl font-bold sm:text-3xl'>
								Home Management
							</h1>
							<p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>
								Manage your portfolio homepage content.
							</p>
						</div>
					</div>

					<button
						onClick={fetchHome}
						className='flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold dark:border-slate-700 dark:bg-slate-900'
					>
						<RefreshCw size={16} />
						Reload
					</button>
				</header>

				{message && (
					<div className='mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400'>
						{message}
					</div>
				)}

				{error && (
					<div className='mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400'>
						{error}
					</div>
				)}

				<form onSubmit={handleSubmit} className='space-y-7'>
					{/* PROFILE */}
					<Section
						title='Profile Information'
						description='Manage your name, professional role and profile image.'
					>
						<div className='grid gap-5 sm:grid-cols-2'>
							<Field label='First Name' name='firstName' />
							<Field label='Last Name' name='lastName' />
							<Field label='Greeting' name='greeting' />
							<Field label='Professional Role' name='role' />
							<div className='sm:col-span-2'>
								<Field label='Top Badge / Eyebrow' name='eyebrow' />
							</div>
							<div className='sm:col-span-2'>
								<Field
									label='Profile Image URL'
									name='profileImage'
									placeholder='https://example.com/profile.jpg'
								/>
							</div>
						</div>

						{home.profileImage && (
							<div className='mt-5 flex items-center gap-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-900'>
								<img
									src={home.profileImage}
									alt='Profile preview'
									className='h-20 w-20 rounded-xl object-cover'
									onError={e => {
										e.currentTarget.style.display = 'none'
									}}
								/>
								<div>
									<p className='text-sm font-semibold'>Image Preview</p>
									<p className='text-xs text-slate-500'>
										Your homepage profile image.
									</p>
								</div>
							</div>
						)}
					</Section>

					{/* HERO */}
					<Section
						title='Hero Content'
						description='Edit the main introduction displayed on your homepage.'
					>
						<div className='space-y-5'>
							<Field label='Main Heading' name='heading' />

							<div>
								<label className={labelClass}>Introduction Description</label>
								<textarea
									name='description'
									value={home.description}
									onChange={handleChange}
									rows={5}
									className={inputClass}
								/>
							</div>
						</div>
					</Section>

					{/* BUTTONS */}
					<Section
						title='Homepage Buttons'
						description='Customize your call-to-action buttons.'
					>
						<div className='grid gap-5 sm:grid-cols-2'>
							<Field label='Primary Button Text' name='primaryButtonText' />
							<Field label='Primary Button Link' name='primaryButtonLink' />
							<Field label='Secondary Button Text' name='secondaryButtonText' />
							<Field label='Secondary Button Link' name='secondaryButtonLink' />
						</div>
					</Section>

					{/* SOCIAL LINKS */}
					<Section title='Social Media Links'>
						<div className='grid gap-5 sm:grid-cols-2'>
							<Field label='Social Heading' name='socialHeading' />
							<Field label='GitHub URL' name='githubUrl' />
							<Field label='LinkedIn URL' name='linkedinUrl' />
						</div>
					</Section>

					{/* TECHNOLOGIES */}
					<Section
						title='Technologies'
						description='Manage the technology badges shown below your hero section.'
					>
						<Field
							label='Technology Section Heading'
							name='technologyHeading'
						/>

						<div className='mt-5 flex flex-wrap gap-2'>
							{home.technologies.map((technology, index) => (
								<div
									key={index}
									className='flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 p-2 dark:border-indigo-500/20 dark:bg-indigo-500/10'
								>
									<input
										value={technology}
										onChange={e => updateTechnology(index, e.target.value)}
										className='w-28 bg-transparent px-1 text-sm font-semibold text-indigo-700 outline-none dark:text-indigo-300'
									/>
									<button
										type='button'
										onClick={() => removeTechnology(index)}
										className='rounded-lg p-1 text-red-500 hover:bg-red-100 dark:hover:bg-red-500/10'
										title='Remove technology'
									>
										<Trash2 size={15} />
									</button>
								</div>
							))}
						</div>

						<div className='mt-5 flex flex-col gap-3 sm:flex-row'>
							<input
								value={newTechnology}
								onChange={e => setNewTechnology(e.target.value)}
								onKeyDown={e => {
									if (e.key === 'Enter') {
										e.preventDefault()
										addTechnology()
									}
								}}
								placeholder='Enter technology name'
								className={inputClass}
							/>
							<button
								type='button'
								onClick={addTechnology}
								className='flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700'
							>
								<Plus size={17} /> Add Technology
							</button>
						</div>
					</Section>

					{/* PROFILE IMAGE CARD */}
					<Section title='Profile Image Card'>
						<div className='grid gap-5 sm:grid-cols-2'>
							<Field label='Card Title' name='cardTitle' />
							<Field label='Card Subtitle' name='cardSubtitle' />
							<Field label='Floating Title' name='floatingTitle' />
							<Field label='Floating Subtitle' name='floatingSubtitle' />
						</div>
					</Section>

					{/* SAVE */}
					<div className='sticky bottom-4 flex justify-end rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-xl backdrop-blur dark:border-slate-700 dark:bg-[#101827]/95'>
						<button
							type='submit'
							disabled={saving}
							className='flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto'
						>
							<Save size={18} />
							{saving ? 'Saving Changes...' : 'Save Home Changes'}
						</button>
					</div>
				</form>
			</div>
		</div>
	)
}

export default AdminHome

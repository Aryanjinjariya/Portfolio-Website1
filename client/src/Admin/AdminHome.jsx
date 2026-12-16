import {
	ArrowLeft,
	ExternalLink,
	Image as ImageIcon,
	Plus,
	RefreshCw,
	Save,
	Trash2,
	Upload,
	X
} from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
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
		'JavaScript',
		'Node.js',
		'Express.js',
		'MongoDB',
		'Tailwind CSS',
		'Redux Toolkit',
		'REST APIs',
		'JWT Authentication',
		'Git',
		'GitHub',
		'Postman'
	],
	cardTitle: 'Full-Stack Development',
	cardSubtitle: 'React · Node · MongoDB',
	floatingTitle: 'Creating with passion',
	floatingSubtitle: 'One project at a time.'
}

const inputClass =
	'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white'

const labelClass =
	'mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300'

const Field = ({
	label,
	name,
	home,
	onChange,
	type = 'text',
	placeholder,
	help
}) => (
	<div className='min-w-0'>
		<label className={labelClass} htmlFor={name}>
			{label}
		</label>
		<input
			id={name}
			name={name}
			type={type}
			value={home[name] ?? ''}
			onChange={onChange}
			placeholder={placeholder || label}
			className={inputClass}
		/>
		{help && (
			<p className='mt-1.5 text-xs text-slate-500 dark:text-slate-400'>
				{help}
			</p>
		)}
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

const AdminHome = () => {
	const navigate = useNavigate()
	const token = localStorage.getItem('token')

	const [home, setHome] = useState(defaultHome)
	const [newTechnology, setNewTechnology] = useState('')
	const [selectedImage, setSelectedImage] = useState(null)
	const [imagePreview, setImagePreview] = useState('')

	const [loading, setLoading] = useState(true)
	const [saving, setSaving] = useState(false)
	const [refreshing, setRefreshing] = useState(false)
	const [uploadingImage, setUploadingImage] = useState(false)

	const [message, setMessage] = useState('')
	const [error, setError] = useState('')

	// Convert backend image path to complete URL
	const getImageUrl = imagePath => {
		if (!imagePath) return ''

		if (imagePath.startsWith('http') || imagePath.startsWith('data:')) {
			return imagePath
		}

		const baseURL = (API.defaults.baseURL || '').replace(/\/api\/?$/, '')

		return `${baseURL}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`
	}

	// Fetch homepage information
	const fetchHome = useCallback(async (showLoader = true) => {
		try {
			if (showLoader) setLoading(true)
			else setRefreshing(true)

			setError('')
			setMessage('')

			const response = await API.get('/home')

			const data =
				response.data?.home ||
				response.data?.data?.home ||
				response.data?.data ||
				response.data

			if (data && typeof data === 'object' && !Array.isArray(data)) {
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

			setError(
				err.response?.data?.msg ||
					err.response?.data?.message ||
					'Unable to load homepage information. Check your backend API.'
			)
		} finally {
			setLoading(false)
			setRefreshing(false)
		}
	}, [])

	useEffect(() => {
		if (!token) {
			navigate('/admin-login', { replace: true })
			return
		}

		fetchHome()
	}, [token, navigate, fetchHome])

	// Handle text field changes
	const handleChange = e => {
		const { name, value } = e.target

		setHome(prev => ({
			...prev,
			[name]: value
		}))

		setMessage('')
	}

	// Select profile image
	const handleImageSelect = e => {
		const file = e.target.files?.[0]

		if (!file) return

		const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']

		if (!allowedTypes.includes(file.type)) {
			setError('Please select a JPG, PNG, or WEBP image.')
			e.target.value = ''
			return
		}

		if (file.size > 5 * 1024 * 1024) {
			setError('Image size must be less than 5 MB.')
			e.target.value = ''
			return
		}

		setSelectedImage(file)
		setError('')
		setMessage('')

		const reader = new FileReader()

		reader.onloadend = () => {
			setImagePreview(reader.result)
		}

		reader.readAsDataURL(file)
	}

	// Cancel selected image
	const cancelImageSelection = () => {
		setSelectedImage(null)
		setImagePreview('')

		const fileInput = document.getElementById('profileImageUpload')

		if (fileInput) fileInput.value = ''
	}

	// Upload profile image

	const uploadProfileImage = async () => {
		if (!selectedImage) {
			setError('Please select an image first.')
			return
		}

		try {
			setUploadingImage(true)
			setError('')
			setMessage('')

			const formData = new FormData()
			formData.append('profileImage', selectedImage)

			const response = await API.post('/home/upload-image', formData, {
				headers: {
					'x-auth-token': token
				}
			})

			const uploadedHome = response.data?.home
			const uploadedUrl = uploadedHome?.profileImage || response.data?.imageUrl

			if (!uploadedUrl) {
				throw new Error('The server did not return the saved image URL.')
			}

			setHome(prev => ({
				...prev,
				...(uploadedHome || {}),
				profileImage: uploadedUrl
			}))

			cancelImageSelection()

			setMessage(
				'Profile image uploaded and saved successfully! Refreshing the page will not remove it.'
			)
		} catch (err) {
			console.error('Profile Image Upload Error:', err)

			setError(
				err.response?.data?.msg ||
					err.response?.data?.message ||
					err.message ||
					'Unable to upload profile image.'
			)
		} finally {
			setUploadingImage(false)
		}
	}

	// Add technology
	const addTechnology = () => {
		const value = newTechnology.trim()

		if (!value) return

		const exists = home.technologies.some(
			item => item.trim().toLowerCase() === value.toLowerCase()
		)

		if (exists) {
			setError('This technology already exists.')
			return
		}

		setHome(prev => ({
			...prev,
			technologies: [...prev.technologies, value]
		}))

		setNewTechnology('')
		setError('')
		setMessage('')
	}

	// Remove technology
	const removeTechnology = index => {
		setHome(prev => ({
			...prev,
			technologies: prev.technologies.filter((_, i) => i !== index)
		}))

		setMessage('')
	}

	// Edit technology
	const updateTechnology = (index, value) => {
		setHome(prev => ({
			...prev,
			technologies: prev.technologies.map((item, i) =>
				i === index ? value : item
			)
		}))
	}

	const handleTechnologyKeyDown = e => {
		if (e.key === 'Enter') {
			e.preventDefault()
			addTechnology()
		}
	}

	// Save homepage
	const handleSubmit = async e => {
		e.preventDefault()

		try {
			setSaving(true)
			setError('')
			setMessage('')

			const payload = {
				...home,
				technologies: home.technologies.map(item => item.trim()).filter(Boolean)
			}

			const response = await API.put('/home', payload, {
				headers: {
					'x-auth-token': token
				}
			})

			const data =
				response.data?.home ||
				response.data?.data?.home ||
				response.data?.data ||
				response.data

			if (data && typeof data === 'object' && !Array.isArray(data)) {
				setHome(prev => ({
					...prev,
					...data,
					technologies: Array.isArray(data.technologies)
						? data.technologies
						: payload.technologies
				}))
			} else {
				setHome(payload)
			}

			setMessage(
				response.data?.msg ||
					response.data?.message ||
					'Homepage updated successfully!'
			)
		} catch (err) {
			console.error('Update Home Error:', err)

			setError(
				err.response?.data?.msg ||
					err.response?.data?.message ||
					'Unable to update homepage information.'
			)
		} finally {
			setSaving(false)
		}
	}

	if (loading) {
		return (
			<div className='flex min-h-screen items-center justify-center bg-slate-50 dark:bg-[#080d19]'>
				<div className='flex flex-col items-center gap-3'>
					<RefreshCw className='animate-spin text-indigo-600' size={35} />
					<p className='text-sm font-medium text-slate-500 dark:text-slate-400'>
						Loading homepage settings...
					</p>
				</div>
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
							type='button'
							onClick={() => navigate('/admin-dashboard')}
							className='rounded-xl border border-slate-200 bg-white p-3 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900'
							title='Back to dashboard'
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
						type='button'
						onClick={() => fetchHome(false)}
						disabled={refreshing || saving || uploadingImage}
						className='flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold transition hover:border-indigo-500 hover:text-indigo-600 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900'
					>
						<RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
						{refreshing ? 'Reloading...' : 'Reload'}
					</button>
				</header>

				{/* SUCCESS MESSAGE */}
				{message && (
					<div className='mb-6 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400'>
						<span className='h-2 w-2 rounded-full bg-emerald-500' />
						{message}
					</div>
				)}

				{/* ERROR MESSAGE */}
				{error && (
					<div className='mb-6 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400'>
						<p>{error}</p>
						<button
							type='button'
							onClick={() => setError('')}
							className='shrink-0 font-bold'
							aria-label='Dismiss error'
						>
							<X size={17} />
						</button>
					</div>
				)}

				<form onSubmit={handleSubmit} className='space-y-7'>
					{/* PROFILE INFORMATION */}
					<Section
						title='Profile Information'
						description='Manage your name, professional role and profile image.'
					>
						<div className='grid gap-5 sm:grid-cols-2'>
							<Field
								label='First Name'
								name='firstName'
								home={home}
								onChange={handleChange}
							/>
							<Field
								label='Last Name'
								name='lastName'
								home={home}
								onChange={handleChange}
							/>
							<Field
								label='Greeting'
								name='greeting'
								home={home}
								onChange={handleChange}
							/>
							<Field
								label='Professional Role'
								name='role'
								home={home}
								onChange={handleChange}
							/>
							<Field
								label='Top Badge / Eyebrow'
								name='eyebrow'
								home={home}
								onChange={handleChange}
							/>

							<Field
								label='Profile Image URL'
								name='profileImage'
								home={home}
								onChange={handleChange}
								placeholder='https://example.com/profile.jpg'
								help='You can enter an image URL or upload an image below.'
							/>
						</div>

						{/* IMAGE UPLOAD */}
						<div className='mt-7 rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5 dark:border-indigo-500/20 dark:bg-indigo-500/5 sm:p-6'>
							<div className='mb-5 flex items-center gap-3'>
								<div className='rounded-xl bg-indigo-100 p-3 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400'>
									<Upload size={20} />
								</div>

								<div>
									<h3 className='font-bold'>Upload Profile Image</h3>
									<p className='text-xs text-slate-500 dark:text-slate-400'>
										Select an image from your computer.
									</p>
								</div>
							</div>

							<label
								htmlFor='profileImageUpload'
								className='flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-indigo-300 bg-white p-7 text-center transition hover:border-indigo-500 dark:border-slate-700 dark:bg-slate-900'
							>
								<ImageIcon size={32} className='mb-3 text-indigo-500' />

								<span className='text-sm font-bold'>
									Click to select profile image
								</span>

								<span className='mt-1 text-xs text-slate-500 dark:text-slate-400'>
									JPG, PNG, WEBP (Maximum 5 MB)
								</span>

								<input
									id='profileImageUpload'
									type='file'
									accept='image/jpeg,image/png,image/webp'
									onChange={handleImageSelect}
									className='hidden'
								/>
							</label>

							{/* IMAGE PREVIEW */}
							{(imagePreview || home.profileImage) && (
								<div className='mt-5 flex flex-wrap items-center gap-5 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900'>
									<img
										src={imagePreview || getImageUrl(home.profileImage)}
										alt='Profile preview'
										className='h-28 w-28 rounded-xl border border-slate-200 object-cover dark:border-slate-700'
										onError={e => {
											e.currentTarget.style.display = 'none'
										}}
									/>

									<div className='min-w-0 flex-1'>
										<p className='font-bold'>
											{imagePreview
												? 'New image selected'
												: 'Current profile image'}
										</p>

										<p className='mt-1 text-xs text-slate-500 dark:text-slate-400'>
											{selectedImage?.name || 'Your saved homepage image'}
										</p>

										{home.profileImage && (
											<a
												href={getImageUrl(home.profileImage)}
												target='_blank'
												rel='noreferrer'
												className='mt-2 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400'
											>
												Open image <ExternalLink size={13} />
											</a>
										)}
									</div>

									{imagePreview && (
										<button
											type='button'
											onClick={cancelImageSelection}
											className='rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10'
											title='Cancel selected image'
										>
											<X size={18} />
										</button>
									)}
								</div>
							)}

							<button
								type='button'
								onClick={uploadProfileImage}
								disabled={!selectedImage || uploadingImage}
								className='mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto'
							>
								{uploadingImage ? (
									<RefreshCw size={17} className='animate-spin' />
								) : (
									<Upload size={17} />
								)}
								{uploadingImage ? 'Uploading Image...' : 'Upload Profile Image'}
							</button>
						</div>
					</Section>

					{/* HERO CONTENT */}
					<Section
						title='Hero Content'
						description='Edit the main introduction displayed on your homepage.'
					>
						<div className='space-y-5'>
							<Field
								label='Main Heading'
								name='heading'
								home={home}
								onChange={handleChange}
							/>

							<div>
								<label className={labelClass} htmlFor='description'>
									Introduction Description
								</label>
								<textarea
									id='description'
									name='description'
									value={home.description ?? ''}
									onChange={handleChange}
									rows={5}
									className={inputClass}
									placeholder='Write your professional introduction...'
								/>
							</div>
						</div>
					</Section>

					{/* BUTTONS */}
					<Section
						title='Homepage Buttons'
						description='Customize your call-to-action buttons and destinations.'
					>
						<div className='grid gap-5 sm:grid-cols-2'>
							<Field
								label='Primary Button Text'
								name='primaryButtonText'
								home={home}
								onChange={handleChange}
							/>
							<Field
								label='Primary Button Link'
								name='primaryButtonLink'
								home={home}
								onChange={handleChange}
								help='Example: /projects'
							/>
							<Field
								label='Secondary Button Text'
								name='secondaryButtonText'
								home={home}
								onChange={handleChange}
							/>
							<Field
								label='Secondary Button Link'
								name='secondaryButtonLink'
								home={home}
								onChange={handleChange}
								help='Example: /contact'
							/>
						</div>
					</Section>

					{/* SOCIAL LINKS */}
					<Section
						title='Social Media Links'
						description='Add your professional social profile URLs.'
					>
						<div className='grid gap-5 sm:grid-cols-2'>
							<Field
								label='Social Heading'
								name='socialHeading'
								home={home}
								onChange={handleChange}
							/>
							<Field
								label='GitHub URL'
								name='githubUrl'
								home={home}
								onChange={handleChange}
								placeholder='https://github.com/username'
							/>
							<Field
								label='LinkedIn URL'
								name='linkedinUrl'
								home={home}
								onChange={handleChange}
								placeholder='https://linkedin.com/in/username'
							/>
						</div>
					</Section>

					{/* TECHNOLOGIES */}
					<Section
						title='Technologies'
						description='Add, edit or remove technology badges displayed on your homepage.'
					>
						<Field
							label='Technology Section Heading'
							name='technologyHeading'
							home={home}
							onChange={handleChange}
						/>

						<div className='mt-5 flex flex-wrap gap-2'>
							{home.technologies.map((technology, index) => (
								<div
									key={index}
									className='flex max-w-full items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 p-2 dark:border-indigo-500/20 dark:bg-indigo-500/10'
								>
									<input
										value={technology}
										onChange={e => updateTechnology(index, e.target.value)}
										aria-label={`Technology ${index + 1}`}
										className='w-28 min-w-0 bg-transparent px-1 text-sm font-semibold text-indigo-700 outline-none dark:text-indigo-300'
									/>

									<button
										type='button'
										onClick={() => removeTechnology(index)}
										className='rounded-lg p-1 text-red-500 transition hover:bg-red-100 dark:hover:bg-red-500/10'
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
								onKeyDown={handleTechnologyKeyDown}
								placeholder='Enter technology name'
								className={inputClass}
							/>

							<button
								type='button'
								onClick={addTechnology}
								className='flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700'
							>
								<Plus size={17} />
								Add Technology
							</button>
						</div>
					</Section>

					{/* PROFILE IMAGE CARD */}
					<Section
						title='Profile Image Card'
						description='Customize the floating information cards on your homepage.'
					>
						<div className='grid gap-5 sm:grid-cols-2'>
							<Field
								label='Card Title'
								name='cardTitle'
								home={home}
								onChange={handleChange}
							/>
							<Field
								label='Card Subtitle'
								name='cardSubtitle'
								home={home}
								onChange={handleChange}
							/>
							<Field
								label='Floating Title'
								name='floatingTitle'
								home={home}
								onChange={handleChange}
							/>
							<Field
								label='Floating Subtitle'
								name='floatingSubtitle'
								home={home}
								onChange={handleChange}
							/>
						</div>
					</Section>

					{/* SAVE */}
					<div className='sticky bottom-4 z-10 flex justify-end rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-xl backdrop-blur dark:border-slate-700 dark:bg-[#101827]/95'>
						<button
							type='submit'
							disabled={saving || refreshing || uploadingImage}
							className='flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto'
						>
							{saving ? (
								<RefreshCw size={18} className='animate-spin' />
							) : (
								<Save size={18} />
							)}
							{saving ? 'Saving Changes...' : 'Save Home Changes'}
						</button>
					</div>
				</form>
			</div>
		</div>
	)
}

export default AdminHome

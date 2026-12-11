import {
	AlertCircle,
	ArrowLeft,
	CalendarDays,
	Code2,
	ExternalLink,
	FolderEdit,
	GitBranch,
	Globe,
	Image as ImageIcon,
	LoaderCircle,
	Save,
	X
} from 'lucide-react'

import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import API from '../api/axios'

const BASE_URL = 'https://portfolio-website1-ejud.onrender.com'

const initialForm = {
	title: '',
	description: '',
	category: '',
	techStack: '',
	githubLink: '',
	liveLink: ''
}

const AdminEditProject = () => {
	const { id } = useParams()
	const navigate = useNavigate()
	const token = localStorage.getItem('token')

	const [form, setForm] = useState(initialForm)
	const [image, setImage] = useState(null)
	const [preview, setPreview] = useState(null)
	const [loading, setLoading] = useState(true)
	const [saving, setSaving] = useState(false)
	const [error, setError] = useState('')
	const [createdAt, setCreatedAt] = useState('')

	// Convert backend image path into complete URL
	const getImageUrl = imagePath => {
		if (!imagePath) return null

		if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
			return imagePath
		}

		return `${BASE_URL}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`
	}

	// Fetch existing project
	useEffect(() => {
		let active = true

		const fetchProject = async () => {
			try {
				setLoading(true)
				setError('')

				if (!token) {
					navigate('/admin-login', { replace: true })
					return
				}

				const res = await API.get(`/project/${id}`)

				const project = res.data?.project || res.data?.data || res.data

				if (!project) {
					throw new Error('Project not found.')
				}

				if (!active) return

				setForm({
					title: project.title || '',
					description: project.description || '',
					category: project.category || '',
					techStack: project.techStack || project.techstack || '',
					githubLink: project.githubLink || project.githublink || '',
					liveLink: project.liveLink || project.livelink || ''
				})

				setPreview(getImageUrl(project.image))
				setCreatedAt(project.createdAt || '')
			} catch (err) {
				console.error('Fetch project error:', err)

				if (active) {
					setError(
						err.response?.data?.msg ||
							err.response?.data?.message ||
							err.message ||
							'Unable to load project details.'
					)
				}
			} finally {
				if (active) setLoading(false)
			}
		}

		if (id) {
			fetchProject()
		} else {
			setError('Invalid project ID.')
			setLoading(false)
		}

		return () => {
			active = false
		}
	}, [id, navigate, token])

	// Cleanup generated image preview URL
	useEffect(() => {
		return () => {
			if (preview?.startsWith('blob:')) {
				URL.revokeObjectURL(preview)
			}
		}
	}, [preview])

	// Update form fields
	const handleChange = e => {
		const { name, value } = e.target

		setForm(prev => ({
			...prev,
			[name]: value
		}))
	}

	// Handle image selection
	const handleImage = e => {
		const file = e.target.files?.[0]

		if (!file) return

		if (!file.type.startsWith('image/')) {
			setError('Please select a valid image file.')
			e.target.value = ''
			return
		}

		if (file.size > 5 * 1024 * 1024) {
			setError('Image size must be less than 5 MB.')
			e.target.value = ''
			return
		}

		setError('')
		setImage(file)
		setPreview(URL.createObjectURL(file))
	}

	// Remove replacement image and restore existing image
	const removeImage = () => {
		setImage(null)

		const input = document.getElementById('edit-project-image')

		if (input) {
			input.value = ''
		}

		// Reload the original project image
		API.get(`/project/${id}`)
			.then(res => {
				const project = res.data?.project || res.data?.data || res.data

				setPreview(getImageUrl(project.image))
			})
			.catch(err => {
				console.error('Image restore error:', err)
			})
	}

	// Submit updated project
	const handleSubmit = async e => {
		e.preventDefault()
		setError('')

		if (!token) {
			alert('Please login again.')
			navigate('/admin-login', { replace: true })
			return
		}

		if (!form.title.trim() || !form.description.trim()) {
			setError('Project title and description are required.')
			return
		}

		try {
			setSaving(true)

			const fd = new FormData()

			Object.entries(form).forEach(([key, value]) => {
				fd.append(key, value)
			})

			// Add replacement image only if selected
			if (image) {
				fd.append('image', image)
			}

			await API.put(`/project/edit/${id}`, fd, {
				headers: {
					'x-auth-token': token
				}
			})

			alert('Project updated successfully!')

			navigate('/admin-project', { replace: true })
		} catch (err) {
			console.error('Update project error:', err)

			setError(
				err.response?.data?.msg ||
					err.response?.data?.message ||
					'Unable to update project. Please try again.'
			)
		} finally {
			setSaving(false)
		}
	}

	const inputClass =
		'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white'

	const labelClass =
		'mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300'

	// Loading screen
	if (loading) {
		return (
			<div className='flex min-h-screen items-center justify-center bg-slate-50 dark:bg-[#080d19]'>
				<div className='text-center'>
					<LoaderCircle
						size={35}
						className='mx-auto animate-spin text-indigo-500'
					/>

					<p className='mt-4 text-sm text-slate-500 dark:text-slate-400'>
						Loading project details...
					</p>
				</div>
			</div>
		)
	}

	// Error screen
	if (error && !form.title) {
		return (
			<div className='flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-[#080d19]'>
				<div className='w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 text-center dark:border-slate-800 dark:bg-[#101827]'>
					<AlertCircle size={35} className='mx-auto text-red-500' />

					<h2 className='mt-4 text-xl font-bold text-slate-900 dark:text-white'>
						Unable to Load Project
					</h2>

					<p className='mt-2 text-sm text-slate-500 dark:text-slate-400'>
						{error}
					</p>

					<button
						type='button'
						onClick={() => navigate('/admin-project')}
						className='mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700'
					>
						Back to Projects
					</button>
				</div>
			</div>
		)
	}

	return (
		<div className='min-h-screen bg-slate-50 px-4 py-7 text-slate-900 transition-colors duration-300 dark:bg-[#080d19] dark:text-slate-100 sm:px-6 lg:px-10'>
			<div className='mx-auto max-w-5xl'>
				{/* HEADER */}
				<header className='mb-8'>
					<button
						type='button'
						onClick={() => navigate('/admin-project')}
						className='mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400'
					>
						<ArrowLeft size={17} />
						Back to Projects
					</button>

					<div className='flex items-center gap-3'>
						<div className='flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'>
							<FolderEdit size={24} />
						</div>

						<div>
							<h1 className='text-2xl font-bold tracking-tight sm:text-3xl'>
								Edit Project
							</h1>

							<p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>
								Update your portfolio project information.
							</p>
						</div>
					</div>
				</header>

				{/* FORM CARD */}
				<section className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#101827]'>
					<div className='border-b border-slate-200 p-5 dark:border-slate-800 sm:p-7'>
						<h2 className='text-lg font-bold'>Project Information</h2>

						<p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>
							Make changes to your existing project.
						</p>
					</div>

					<form onSubmit={handleSubmit} className='p-5 sm:p-7'>
						{/* ERROR MESSAGE */}
						{error && (
							<div className='mb-6 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300'>
								<AlertCircle size={18} className='mt-0.5 shrink-0' />
								{error}
							</div>
						)}

						<div className='grid gap-7 lg:grid-cols-2'>
							{/* LEFT COLUMN */}
							<div className='space-y-5'>
								<div>
									<label htmlFor='title' className={labelClass}>
										Project Title *
									</label>

									<input
										id='title'
										name='title'
										type='text'
										value={form.title}
										onChange={handleChange}
										required
										maxLength={120}
										placeholder='Enter project title'
										className={inputClass}
									/>
								</div>

								<div>
									<label htmlFor='description' className={labelClass}>
										Description *
									</label>

									<textarea
										id='description'
										name='description'
										rows={6}
										required
										maxLength={3000}
										value={form.description}
										onChange={handleChange}
										placeholder='Describe your project...'
										className={`${inputClass} resize-y`}
									/>

									<p className='mt-1 text-right text-xs text-slate-400'>
										{form.description.length}/3000
									</p>
								</div>

								<div>
									<label htmlFor='category' className={labelClass}>
										Project Category *
									</label>

									<select
										id='category'
										name='category'
										value={form.category}
										onChange={handleChange}
										required
										className={inputClass}
									>
										<option value=''>Select Category</option>
										<option value='Frontend'>Frontend</option>
										<option value='Backend'>Backend</option>
										<option value='FullStack'>FullStack</option>
										<option value='Mobile'>Mobile</option>
										<option value='UI/UX'>UI/UX</option>
									</select>
								</div>

								<div>
									<label htmlFor='techStack' className={labelClass}>
										Technology Stack *
									</label>

									<div className='relative'>
										<Code2
											size={18}
											className='absolute left-3 top-1/2 -translate-y-1/2 text-slate-400'
										/>

										<input
											id='techStack'
											name='techStack'
											type='text'
											value={form.techStack}
											onChange={handleChange}
											required
											placeholder='React, Node.js, MongoDB'
											className={`${inputClass} pl-10`}
										/>
									</div>

									<p className='mt-1 text-xs text-slate-400'>
										Separate technologies using commas.
									</p>
								</div>
							</div>

							{/* RIGHT COLUMN */}
							<div className='space-y-5'>
								<div>
									<label htmlFor='githubLink' className={labelClass}>
										GitHub Repository Link
									</label>

									<div className='relative'>
										<GitBranch
											size={18}
											className='absolute left-3 top-1/2 -translate-y-1/2 text-slate-400'
										/>

										<input
											id='githubLink'
											name='githubLink'
											type='url'
											value={form.githubLink}
											onChange={handleChange}
											placeholder='https://github.com/username/project'
											className={`${inputClass} pl-10`}
										/>
									</div>
								</div>

								<div>
									<label htmlFor='liveLink' className={labelClass}>
										Live Project Link
									</label>

									<div className='relative'>
										<Globe
											size={18}
											className='absolute left-3 top-1/2 -translate-y-1/2 text-slate-400'
										/>

										<input
											id='liveLink'
											name='liveLink'
											type='url'
											value={form.liveLink}
											onChange={handleChange}
											placeholder='https://your-project.vercel.app'
											className={`${inputClass} pl-10`}
										/>
									</div>
								</div>

								{/* IMAGE PREVIEW */}
								<div>
									<label className={labelClass}>Project Cover Image</label>

									{preview ? (
										<div className='relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700'>
											<img
												src={preview}
												alt='Project cover'
												className='h-56 w-full object-cover'
											/>

											<div className='flex items-center justify-between gap-3 bg-slate-50 px-4 py-3 dark:bg-slate-900'>
												<span className='truncate text-xs font-medium text-slate-500 dark:text-slate-400'>
													{image ? image.name : 'Existing project image'}
												</span>

												{image && (
													<button
														type='button'
														onClick={removeImage}
														className='rounded-lg bg-red-500 p-2 text-white transition hover:bg-red-600'
														title='Remove replacement image'
													>
														<X size={15} />
													</button>
												)}
											</div>
										</div>
									) : (
										<div className='flex h-56 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-slate-400 dark:border-slate-700 dark:bg-slate-900'>
											<ImageIcon size={35} />
											<p className='mt-3 text-sm'>No project image available</p>
										</div>
									)}

									<label
										htmlFor='edit-project-image'
										className='mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400'
									>
										<ImageIcon size={17} />
										Choose Replacement Image
									</label>

									<input
										id='edit-project-image'
										type='file'
										accept='image/png,image/jpeg,image/webp'
										onChange={handleImage}
										className='hidden'
									/>

									<p className='mt-2 text-xs text-slate-400'>
										PNG, JPG, JPEG or WEBP. Maximum 5 MB.
									</p>
								</div>

								{/* CREATED DATE */}
								{createdAt && (
									<div className='flex items-center gap-2 rounded-xl border border-slate-200 p-4 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400'>
										<CalendarDays size={16} />
										Created: {new Date(createdAt).toLocaleDateString()}
									</div>
								)}

								{/* LIVE PREVIEW */}
								{form.liveLink && (
									<a
										href={form.liveLink}
										target='_blank'
										rel='noreferrer'
										className='inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400'
									>
										Preview Live Project
										<ExternalLink size={15} />
									</a>
								)}
							</div>
						</div>

						{/* ACTION BUTTONS */}
						<div className='mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 dark:border-slate-800 sm:flex-row sm:justify-end'>
							<button
								type='button'
								disabled={saving}
								onClick={() => navigate('/admin-project')}
								className='rounded-xl border border-slate-200 px-7 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
							>
								Cancel
							</button>

							<button
								type='submit'
								disabled={saving}
								className='inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60'
							>
								{saving ? (
									<>
										<LoaderCircle size={17} className='animate-spin' />
										Saving Changes...
									</>
								) : (
									<>
										<Save size={17} />
										Update Project
									</>
								)}
							</button>
						</div>
					</form>
				</section>

				{/* FOOTER */}
				<footer className='mt-8 border-t border-slate-200 pt-5 text-center text-xs text-slate-400 dark:border-slate-800'>
					Portfolio Admin Workspace
				</footer>
			</div>
		</div>
	)
}

export default AdminEditProject

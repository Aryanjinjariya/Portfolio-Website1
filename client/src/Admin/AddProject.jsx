import {
	ArrowLeft,
	Code2,
	FolderPlus,
	GitBranch,
	Globe,
	ImagePlus,
	LoaderCircle,
	ShieldCheck,
	Upload,
	X
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'

const initialData = {
	title: '',
	description: '',
	category: '',
	techStack: '',
	githubLink: '',
	liveLink: '',
	image: null
}

const AddProject = () => {
	const navigate = useNavigate()

	const [data, setData] = useState(initialData)
	const [preview, setPreview] = useState(null)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')

	const token = localStorage.getItem('token')

	useEffect(() => {
		return () => {
			if (preview) URL.revokeObjectURL(preview)
		}
	}, [preview])

	const updateField = (field, value) => {
		setData(prev => ({
			...prev,
			[field]: value
		}))
	}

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
		updateField('image', file)
		setPreview(URL.createObjectURL(file))
	}

	const removeImage = () => {
		if (preview) URL.revokeObjectURL(preview)

		setPreview(null)
		updateField('image', null)

		const input = document.getElementById('project-image')
		if (input) input.value = ''
	}

	const submit = async e => {
		e.preventDefault()
		setError('')

		if (!token) {
			alert('Please login again')
			return navigate('/admin-login', { replace: true })
		}

		if (!data.image) {
			setError('Please upload a project image.')
			return
		}

		try {
			setLoading(true)

			const fd = new FormData()

			Object.keys(data).forEach(key => {
				if (data[key] !== null && data[key] !== '') {
					fd.append(key, data[key])
				}
			})

			await API.post('/project', fd, {
				headers: {
					'x-auth-token': token
				}
			})

			alert('Project added successfully!')
			navigate('/admin-project', { replace: true })
		} catch (err) {
			console.error('Add project error:', err)

			setError(
				err.response?.data?.msg ||
					err.response?.data?.message ||
					'Upload failed. Please try again.'
			)
		} finally {
			setLoading(false)
		}
	}

	const inputClass =
		'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white'

	const labelClass =
		'mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300'

	return (
		<div className='min-h-screen bg-slate-50 px-4 py-6 text-slate-900 transition-colors duration-300 dark:bg-[#080d19] dark:text-slate-100 sm:px-6 lg:px-10'>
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
							<FolderPlus size={24} />
						</div>

						<div>
							<h1 className='text-2xl font-bold tracking-tight sm:text-3xl'>
								Add New Project
							</h1>
							<p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>
								Create and publish a new project in your portfolio.
							</p>
						</div>
					</div>
				</header>

				{/* FORM CARD */}
				<section className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#101827]'>
					<div className='border-b border-slate-200 p-5 dark:border-slate-800 sm:p-7'>
						<h2 className='text-lg font-bold'>Project Information</h2>
						<p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>
							Enter the project details below.
						</p>
					</div>

					<form onSubmit={submit} className='p-5 sm:p-7'>
						{/* ERROR */}
						{error && (
							<div className='mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300'>
								{error}
							</div>
						)}

						<div className='grid gap-6 lg:grid-cols-2'>
							{/* LEFT COLUMN */}
							<div className='space-y-5'>
								<div>
									<label htmlFor='title' className={labelClass}>
										Project Title *
									</label>
									<div className='relative'>
										<FolderPlus
											size={18}
											className='absolute left-3 top-1/2 -translate-y-1/2 text-slate-400'
										/>
										<input
											id='title'
											type='text'
											required
											maxLength={120}
											value={data.title}
											onChange={e => updateField('title', e.target.value)}
											placeholder='Enter project title'
											className={`${inputClass} pl-10`}
										/>
									</div>
								</div>

								<div>
									<label htmlFor='description' className={labelClass}>
										Project Description *
									</label>
									<textarea
										id='description'
										rows={6}
										required
										maxLength={3000}
										value={data.description}
										onChange={e => updateField('description', e.target.value)}
										placeholder='Describe your project, its features and purpose...'
										className={`${inputClass} resize-y`}
									/>
									<p className='mt-1 text-right text-xs text-slate-400'>
										{data.description.length}/3000
									</p>
								</div>

								<div>
									<label htmlFor='category' className={labelClass}>
										Project Category *
									</label>
									<select
										id='category'
										required
										value={data.category}
										onChange={e => updateField('category', e.target.value)}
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
											type='text'
											required
											value={data.techStack}
											onChange={e => updateField('techStack', e.target.value)}
											placeholder='React, Node.js, MongoDB, Tailwind'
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
											type='url'
											value={data.githubLink}
											onChange={e => updateField('githubLink', e.target.value)}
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
											type='url'
											value={data.liveLink}
											onChange={e => updateField('liveLink', e.target.value)}
											placeholder='https://your-project.vercel.app'
											className={`${inputClass} pl-10`}
										/>
									</div>
								</div>

								{/* IMAGE UPLOAD */}
								<div>
									<label className={labelClass}>Project Cover Image *</label>

									<label
										htmlFor='project-image'
										className='flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center transition hover:border-indigo-400 hover:bg-indigo-50/50 dark:border-slate-700 dark:bg-slate-900/60 dark:hover:border-indigo-500 dark:hover:bg-indigo-500/5'
									>
										<div className='mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'>
											<ImagePlus size={25} />
										</div>

										<p className='text-sm font-semibold'>
											Click to upload an image
										</p>
										<p className='mt-2 text-xs text-slate-400'>
											PNG, JPG, JPEG or WEBP · Maximum 5 MB
										</p>

										<span className='mt-4 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white'>
											<Upload size={14} />
											Choose Image
										</span>
									</label>

									<input
										id='project-image'
										type='file'
										accept='image/*'
										onChange={handleImage}
										className='hidden'
									/>

									{preview && (
										<div className='relative mt-4 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700'>
											<img
												src={preview}
												alt='Project preview'
												className='h-52 w-full object-cover'
											/>

											<div className='absolute inset-x-0 bottom-0 flex items-center justify-between bg-black/65 px-4 py-3 text-white'>
												<span className='max-w-[80%] truncate text-xs'>
													{data.image?.name}
												</span>

												<button
													type='button'
													onClick={removeImage}
													className='rounded-lg bg-red-500 p-2 transition hover:bg-red-600'
													title='Remove image'
												>
													<X size={16} />
												</button>
											</div>
										</div>
									)}
								</div>

								<div className='rounded-xl border border-indigo-100 bg-indigo-50 p-4 dark:border-indigo-500/20 dark:bg-indigo-500/5'>
									<div className='flex items-start gap-3'>
										<ShieldCheck
											size={19}
											className='mt-0.5 shrink-0 text-indigo-600 dark:text-indigo-400'
										/>
										<div>
											<p className='text-sm font-semibold text-indigo-900 dark:text-indigo-300'>
												Project Publishing
											</p>
											<p className='mt-1 text-xs leading-5 text-indigo-700/80 dark:text-indigo-300/70'>
												Review the project information before submitting. The
												project will be saved through your admin account.
											</p>
										</div>
									</div>
								</div>
							</div>
						</div>

						{/* ACTIONS */}
						<div className='mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 dark:border-slate-800 sm:flex-row sm:justify-end'>
							<button
								type='button'
								disabled={loading}
								onClick={() => navigate('/admin-project')}
								className='rounded-xl border border-slate-200 px-7 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
							>
								Cancel
							</button>

							<button
								type='submit'
								disabled={loading}
								className='inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60'
							>
								{loading ? (
									<>
										<LoaderCircle size={17} className='animate-spin' />
										Uploading Project...
									</>
								) : (
									<>
										<FolderPlus size={17} />
										Publish Project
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

export default AddProject

import {
	ArrowLeft,
	BookOpen,
	Edit3,
	LoaderCircle,
	Plus,
	RefreshCw,
	Search,
	Trash2,
	X
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'

const AdminContentManager = ({ config }) => {
	const navigate = useNavigate()
	const token = localStorage.getItem('token')

	const emptyForm = () =>
		Object.fromEntries(
			config.fields.map(field => [
				field.name,
				field.type === 'textarea' ? '' : ''
			])
		)

	const [items, setItems] = useState([])
	const [form, setForm] = useState(emptyForm)
	const [editingId, setEditingId] = useState(null)
	const [search, setSearch] = useState('')
	const [loading, setLoading] = useState(true)
	const [saving, setSaving] = useState(false)
	const [deletingId, setDeletingId] = useState(null)
	const [error, setError] = useState('')
	const [showForm, setShowForm] = useState(false)

	const fetchItems = async () => {
		try {
			setLoading(true)
			setError('')
			const response = await API.get(config.endpoint)
			const data = response.data
			setItems(Array.isArray(data) ? data : data?.[config.responseKey] || [])
		} catch (err) {
			console.error(`Fetch ${config.title} error:`, err)
			setError(
				err.response?.data?.msg ||
					err.response?.data?.message ||
					`Unable to load ${config.title.toLowerCase()}.`
			)
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		fetchItems()
	}, [config.endpoint])

	const filteredItems = useMemo(() => {
		const term = search.trim().toLowerCase()
		if (!term) return items

		return items.filter(item =>
			config.fields.some(field =>
				String(item[field.name] ?? '')
					.toLowerCase()
					.includes(term)
			)
		)
	}, [items, search, config.fields])

	const resetForm = () => {
		setForm(emptyForm())
		setEditingId(null)
		setShowForm(false)
	}

	const startEdit = item => {
		const nextForm = {}
		config.fields.forEach(field => {
			const value = item[field.name]
			nextForm[field.name] = Array.isArray(value)
				? value.join('\n')
				: (value ?? '')
		})
		setForm(nextForm)
		setEditingId(item._id)
		setShowForm(true)
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}

	const handleSubmit = async event => {
		event.preventDefault()

		if (!token) {
			alert('Your session has expired. Please login again.')
			navigate('/admin-login', { replace: true })
			return
		}

		try {
			setSaving(true)
			setError('')

			const payload = {}
			config.fields.forEach(field => {
				const value = form[field.name]
				payload[field.name] =
					field.type === 'textarea' && field.array
						? value
								.split('\n')
								.map(item => item.trim())
								.filter(Boolean)
						: typeof value === 'string'
							? value.trim()
							: value
			})

			const headers = { 'x-auth-token': token }

			if (editingId) {
				await API.put(`${config.endpoint}/${editingId}`, payload, { headers })
			} else {
				await API.post(config.endpoint, payload, { headers })
			}

			await fetchItems()
			resetForm()
		} catch (err) {
			console.error(`${config.title} save error:`, err)
			setError(
				err.response?.data?.msg ||
					err.response?.data?.message ||
					`Unable to ${editingId ? 'update' : 'create'} ${config.singular.toLowerCase()}.`
			)
		} finally {
			setSaving(false)
		}
	}

	const deleteItem = async id => {
		if (!token) {
			alert('Your session has expired. Please login again.')
			navigate('/admin-login', { replace: true })
			return
		}

		if (
			!window.confirm(
				`Are you sure you want to delete this ${config.singular.toLowerCase()}?`
			)
		) {
			return
		}

		try {
			setDeletingId(id)
			setError('')
			await API.delete(`${config.endpoint}/${id}`, {
				headers: { 'x-auth-token': token }
			})
			setItems(previous => previous.filter(item => item._id !== id))
		} catch (err) {
			console.error(`${config.title} delete error:`, err)
			setError(
				err.response?.data?.msg ||
					err.response?.data?.message ||
					`Unable to delete ${config.singular.toLowerCase()}.`
			)
		} finally {
			setDeletingId(null)
		}
	}

	const inputClass =
		'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white'

	return (
		<div className='min-h-screen bg-slate-50 px-4 py-7 text-slate-900 dark:bg-[#080d19] dark:text-slate-100 sm:px-6 lg:px-10'>
			<div className='mx-auto max-w-7xl'>
				<header className='mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end'>
					<div>
						<button
							type='button'
							onClick={() => navigate('/admin-dashboard')}
							className='mb-5 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
						>
							<ArrowLeft size={17} /> Back to Dashboard
						</button>

						<div className='mb-2 flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400'>
							<config.Icon size={18} /> Admin Workspace
						</div>
						<h1 className='text-2xl font-bold sm:text-3xl'>
							{config.title} Management
						</h1>
						<p className='mt-2 text-sm text-slate-500 dark:text-slate-400'>
							Create, update and organize your portfolio{' '}
							{config.title.toLowerCase()}.
						</p>
					</div>

					<div className='flex gap-3'>
						<button
							type='button'
							onClick={fetchItems}
							disabled={loading}
							className='inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900'
						>
							<RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
							Refresh
						</button>
						<button
							type='button'
							onClick={() => {
								resetForm()
								setShowForm(true)
							}}
							className='inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700'
						>
							<Plus size={17} /> Add {config.singular}
						</button>
					</div>
				</header>

				{error && (
					<div className='mb-5 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300'>
						<span>{error}</span>
						<button
							type='button'
							onClick={() => setError('')}
							aria-label='Close error'
						>
							<X size={18} />
						</button>
					</div>
				)}

				{showForm && (
					<form
						onSubmit={handleSubmit}
						className='mb-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#101827] sm:p-7'
					>
						<div className='mb-6 flex items-center justify-between'>
							<div>
								<h2 className='text-lg font-bold'>
									{editingId
										? `Edit ${config.singular}`
										: `Add New ${config.singular}`}
								</h2>
								<p className='mt-1 text-xs text-slate-500'>
									Fields marked required must be completed.
								</p>
							</div>
							<button
								type='button'
								onClick={resetForm}
								className='rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
							>
								<X size={20} />
							</button>
						</div>

						<div className='grid gap-5 md:grid-cols-2'>
							{config.fields.map(field => (
								<div
									key={field.name}
									className={field.fullWidth ? 'md:col-span-2' : ''}
								>
									<label className='mb-2 block text-sm font-semibold'>
										{field.label}
										{field.required && <span className='text-red-500'> *</span>}
									</label>

									{field.type === 'textarea' ? (
										<textarea
											rows={field.rows || 4}
											required={field.required}
											value={form[field.name] ?? ''}
											onChange={event =>
												setForm(previous => ({
													...previous,
													[field.name]: event.target.value
												}))
											}
											placeholder={
												field.placeholder ||
												`Enter ${field.label.toLowerCase()}`
											}
											className={inputClass}
										/>
									) : field.type === 'select' ? (
										<select
											required={field.required}
											value={form[field.name] ?? ''}
											onChange={event =>
												setForm(previous => ({
													...previous,
													[field.name]: event.target.value
												}))
											}
											className={inputClass}
										>
											<option value=''>Select {field.label}</option>
											{field.options.map(option => (
												<option key={option.value} value={option.value}>
													{option.label}
												</option>
											))}
										</select>
									) : (
										<input
											type={field.type || 'text'}
											required={field.required}
											value={form[field.name] ?? ''}
											onChange={event =>
												setForm(previous => ({
													...previous,
													[field.name]: event.target.value
												}))
											}
											placeholder={
												field.placeholder ||
												`Enter ${field.label.toLowerCase()}`
											}
											className={inputClass}
										/>
									)}
									{field.help && (
										<p className='mt-1.5 text-xs text-slate-400'>
											{field.help}
										</p>
									)}
								</div>
							))}
						</div>

						<div className='mt-6 flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5 dark:border-slate-800'>
							<button
								type='button'
								onClick={resetForm}
								className='rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'
							>
								Cancel
							</button>
							<button
								type='submit'
								disabled={saving}
								className='inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50'
							>
								{saving ? (
									<LoaderCircle size={17} className='animate-spin' />
								) : (
									<Plus size={17} />
								)}
								{saving ? 'Saving...' : editingId ? 'Update' : 'Save'}
							</button>
						</div>
					</form>
				)}

				<div className='mb-6 grid gap-4 sm:grid-cols-2'>
					<div className='rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#101827]'>
						<p className='text-sm text-slate-500'>Total {config.title}</p>
						<p className='mt-2 text-3xl font-bold'>{items.length}</p>
					</div>
					<div className='rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#101827]'>
						<p className='text-sm text-slate-500'>Search results</p>
						<p className='mt-2 text-3xl font-bold'>{filteredItems.length}</p>
					</div>
				</div>

				<div className='mb-5 relative'>
					<Search
						size={18}
						className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400'
					/>
					<input
						value={search}
						onChange={event => setSearch(event.target.value)}
						placeholder={`Search ${config.title.toLowerCase()}...`}
						className={`${inputClass} pl-11`}
					/>
				</div>

				{loading ? (
					<div className='flex justify-center py-20'>
						<LoaderCircle size={32} className='animate-spin text-indigo-600' />
					</div>
				) : filteredItems.length === 0 ? (
					<div className='rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center dark:border-slate-700 dark:bg-[#101827]'>
						<BookOpen size={32} className='mx-auto text-slate-400' />
						<h3 className='mt-4 font-bold'>No {config.title} found</h3>
						<p className='mt-2 text-sm text-slate-500'>
							Add your first record or change your search.
						</p>
					</div>
				) : (
					<div className='grid gap-5 md:grid-cols-2 xl:grid-cols-3'>
						{filteredItems.map(item => (
							<article
								key={item._id}
								className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#101827]'
							>
								<div className='flex items-start justify-between gap-3'>
									<div className='min-w-0'>
										<h3 className='break-words text-lg font-bold'>
											{config.getTitle(item)}
										</h3>
										{config.getSubtitle(item) && (
											<p className='mt-1 text-sm text-indigo-600 dark:text-indigo-400'>
												{config.getSubtitle(item)}
											</p>
										)}
									</div>
									<span className='rounded-lg bg-indigo-500/10 p-2 text-indigo-600 dark:text-indigo-400'>
										<config.Icon size={19} />
									</span>
								</div>

								<p className='mt-4 whitespace-pre-line break-words text-sm leading-6 text-slate-600 dark:text-slate-300'>
									{config.getDescription(item)}
								</p>

								<div className='mt-5 flex gap-2 border-t border-slate-100 pt-4 dark:border-slate-800'>
									<button
										type='button'
										onClick={() => startEdit(item)}
										className='inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-amber-50 px-3 py-2.5 text-sm font-semibold text-amber-700 hover:bg-amber-100 dark:bg-amber-500/10 dark:text-amber-400'
									>
										<Edit3 size={16} /> Edit
									</button>
									<button
										type='button'
										disabled={deletingId === item._id}
										onClick={() => deleteItem(item._id)}
										className='inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100 disabled:opacity-50 dark:bg-red-500/10 dark:text-red-400'
									>
										{deletingId === item._id ? (
											<LoaderCircle size={16} className='animate-spin' />
										) : (
											<Trash2 size={16} />
										)}
										Delete
									</button>
								</div>
							</article>
						))}
					</div>
				)}
			</div>
		</div>
	)
}

export default AdminContentManager

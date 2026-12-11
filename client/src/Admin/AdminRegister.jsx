import { useState } from 'react'
import {
	FaArrowRight,
	FaEnvelope,
	FaEye,
	FaEyeSlash,
	FaLock,
	FaShieldAlt,
	FaUser,
	FaUserShield
} from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'

const AdminRegister = () => {
	const [isRegister, setIsRegister] = useState(true)

	const [fullname, setFullname] = useState('')
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [confirmPassword, setConfirmPassword] = useState('')

	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')
	const [message, setMessage] = useState('')
	const [showPassword, setShowPassword] = useState(false)
	const [showConfirmPassword, setShowConfirmPassword] = useState(false)

	const navigate = useNavigate()

	// LOGIN / REGISTER
	const submit = async e => {
		e.preventDefault()

		if (loading) return

		setError('')
		setMessage('')

		if (isRegister && password.length < 8) {
			setError('Password must contain at least 8 characters')
			return
		}

		if (isRegister && password !== confirmPassword) {
			setError('Passwords do not match')
			return
		}

		setLoading(true)

		try {
			let res

			if (isRegister) {
				res = await API.post('/register-admin', {
					fullname: fullname.trim(),
					email: email.trim().toLowerCase(),
					password
				})

				if (!res.data.token) {
					setMessage(res.data.msg || 'Registration successful. Please login.')
					setIsRegister(false)
					setPassword('')
					setConfirmPassword('')
					return
				}
			} else {
				res = await API.post('/login-admin', {
					email: email.trim().toLowerCase(),
					password
				})

				if (!res.data.success || !res.data.token) {
					setError(res.data.msg || 'Login failed')
					return
				}
			}

			// Save authentication
			localStorage.setItem('token', res.data.token)

			if (res.data.admin) {
				localStorage.setItem('admin', JSON.stringify(res.data.admin))
			}

			navigate('/admin-dashboard', { replace: true })
		} catch (err) {
			console.error('Admin Authentication Error:', err)

			setError(
				err.response?.data?.msg || 'Something went wrong. Please try again.'
			)
		} finally {
			setLoading(false)
		}
	}

	// SWITCH LOGIN / REGISTER
	const switchMode = () => {
		setIsRegister(!isRegister)
		setError('')
		setMessage('')
		setPassword('')
		setConfirmPassword('')
		setShowPassword(false)
		setShowConfirmPassword(false)
	}

	const inputClass =
		'mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 disabled:opacity-50 dark:border-gray-700 dark:bg-[#0b1220] dark:text-white dark:placeholder:text-gray-500 dark:focus:border-indigo-400'

	const labelClass = 'text-sm font-semibold text-gray-700 dark:text-gray-300'

	return (
		<div className='relative flex min-h-screen items-center justify-center overflow-hidden bg-gray-50 px-4 py-12 transition-colors duration-300 dark:bg-[#080d19]'>
			{/* Background decoration */}
			<div className='pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl' />
			<div className='pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl' />

			<div className='relative w-full max-w-md'>
				{/* Header */}
				<div className='mb-8 text-center'>
					<div className='mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 text-2xl text-white shadow-xl shadow-indigo-500/20'>
						<FaUserShield />
					</div>

					<h1 className='mt-5 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white'>
						Admin{' '}
						<span className='text-indigo-600 dark:text-indigo-400'>Portal</span>
					</h1>

					<p className='mt-2 text-sm text-gray-500 dark:text-gray-400'>
						Secure access to your portfolio management system
					</p>
				</div>

				{/* Main card */}
				<div className='rounded-3xl border border-gray-200 bg-white p-7 shadow-xl shadow-gray-200/50 transition-colors duration-300 dark:border-gray-800 dark:bg-[#101827] dark:shadow-black/20 sm:p-9'>
					<div className='mb-7'>
						<div className='flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-xl text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400'>
							{isRegister ? <FaUser /> : <FaLock />}
						</div>

						<h2 className='mt-5 text-2xl font-bold text-gray-900 dark:text-white'>
							{isRegister ? 'Create Admin Account' : 'Welcome Back'}
						</h2>

						<p className='mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400'>
							{isRegister
								? 'Create your administrator account to manage your portfolio.'
								: 'Sign in with your administrator credentials to continue.'}
						</p>
					</div>

					{/* Error */}
					{error && (
						<div
							role='alert'
							className='mb-5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400'
						>
							{error}
						</div>
					)}

					{/* Success */}
					{message && (
						<div
							role='status'
							className='mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400'
						>
							{message}
						</div>
					)}

					<form onSubmit={submit} className='space-y-5'>
						{/* Full Name */}
						{isRegister && (
							<div>
								<label className={labelClass}>Full Name</label>

								<div className='relative'>
									<FaUser className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400' />

									<input
										type='text'
										placeholder='Enter your full name'
										value={fullname}
										onChange={e => {
											setFullname(e.target.value)
											setError('')
										}}
										required
										disabled={loading}
										autoComplete='name'
										className={`${inputClass} pl-11`}
									/>
								</div>
							</div>
						)}

						{/* Email */}
						<div>
							<label className={labelClass}>Email Address</label>

							<div className='relative'>
								<FaEnvelope className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400' />

								<input
									type='email'
									placeholder='Enter your email'
									value={email}
									onChange={e => {
										setEmail(e.target.value)
										setError('')
									}}
									required
									disabled={loading}
									autoComplete='email'
									className={`${inputClass} pl-11`}
								/>
							</div>
						</div>

						{/* Password */}
						<div>
							<label className={labelClass}>Password</label>

							<div className='relative'>
								<FaLock className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400' />

								<input
									type={showPassword ? 'text' : 'password'}
									placeholder='Enter your password'
									value={password}
									onChange={e => {
										setPassword(e.target.value)
										setError('')
									}}
									required
									minLength={isRegister ? 8 : undefined}
									disabled={loading}
									autoComplete={
										isRegister ? 'new-password' : 'current-password'
									}
									className={`${inputClass} pl-11 pr-12`}
								/>

								<button
									type='button'
									onClick={() => setShowPassword(!showPassword)}
									aria-label={showPassword ? 'Hide password' : 'Show password'}
									className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-indigo-500'
								>
									{showPassword ? <FaEyeSlash /> : <FaEye />}
								</button>
							</div>
						</div>

						{/* Confirm Password */}
						{isRegister && (
							<div>
								<label className={labelClass}>Confirm Password</label>

								<div className='relative'>
									<FaLock className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400' />

									<input
										type={showConfirmPassword ? 'text' : 'password'}
										placeholder='Confirm your password'
										value={confirmPassword}
										onChange={e => {
											setConfirmPassword(e.target.value)
											setError('')
										}}
										required
										minLength={8}
										disabled={loading}
										autoComplete='new-password'
										className={`${inputClass} pl-11 pr-12`}
									/>

									<button
										type='button'
										onClick={() => setShowConfirmPassword(!showConfirmPassword)}
										aria-label={
											showConfirmPassword ? 'Hide password' : 'Show password'
										}
										className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-indigo-500'
									>
										{showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
									</button>
								</div>
							</div>
						)}

						{/* Forgot Password */}
						{!isRegister && (
							<div className='flex justify-end'>
								<button
									type='button'
									onClick={() => navigate('/admin-login')}
									className='text-sm font-semibold text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300'
								>
									Forgot Password?
								</button>
							</div>
						)}

						{/* Submit */}
						<button
							type='submit'
							disabled={loading}
							className='flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 py-3.5 font-semibold text-white shadow-lg shadow-indigo-500/20 transition duration-300 hover:-translate-y-0.5 hover:from-indigo-700 hover:to-blue-700 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50'
						>
							{loading
								? 'Please wait...'
								: isRegister
									? 'Create Account'
									: 'Sign In'}

							{!loading && <FaArrowRight />}
						</button>
					</form>

					{/* Switch Mode */}
					<div className='mt-7 border-t border-gray-200 pt-6 text-center dark:border-gray-700'>
						<p className='text-sm text-gray-500 dark:text-gray-400'>
							{isRegister
								? 'Already have an account? '
								: "Don't have an account? "}

							<button
								type='button'
								onClick={switchMode}
								className='font-bold text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300'
							>
								{isRegister ? 'Login' : 'Register Now'}
							</button>
						</p>
					</div>

					{/* Security footer */}
					<div className='mt-7 flex items-center justify-center gap-2 text-xs text-gray-400 dark:text-gray-500'>
						<FaShieldAlt className='text-emerald-500' />
						Secure Admin Authentication
					</div>
				</div>

				<p className='mt-6 text-center text-xs text-gray-400 dark:text-gray-600'>
					© {new Date().getFullYear()} Aryan Jinjariya
				</p>
			</div>
		</div>
	)
}

export default AdminRegister

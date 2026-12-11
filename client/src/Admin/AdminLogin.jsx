import { useState } from 'react'
import {
	FaArrowLeft,
	FaEnvelope,
	FaEye,
	FaEyeSlash,
	FaKey,
	FaLock,
	FaShieldAlt
} from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'

const AdminLogin = () => {
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')

	const [forgotMode, setForgotMode] = useState(false)
	const [forgotEmail, setForgotEmail] = useState('')
	const [message, setMessage] = useState('')
	const [showPassword, setShowPassword] = useState(false)

	const navigate = useNavigate()

	// ADMIN LOGIN
	const submit = async e => {
		e.preventDefault()

		if (loading) return

		setLoading(true)
		setError('')
		setMessage('')

		try {
			const res = await API.post('/login-admin', {
				email: email.trim().toLowerCase(),
				password
			})

			if (!res.data.success || !res.data.token) {
				setError(res.data.msg || 'Login failed')
				return
			}

			localStorage.setItem('token', res.data.token)

			if (res.data.admin) {
				localStorage.setItem('admin', JSON.stringify(res.data.admin))
			}

			navigate('/admin-dashboard', { replace: true })
		} catch (err) {
			console.error('Admin Login Error:', err)

			setError(
				err.response?.data?.msg ||
					'Unable to login. Please check your credentials.'
			)
		} finally {
			setLoading(false)
		}
	}

	// FORGOT PASSWORD
	const forgotPassword = async e => {
		e.preventDefault()

		if (loading) return

		setLoading(true)
		setError('')
		setMessage('')

		try {
			const res = await API.post('/admin-password/forgot-password', {
				email: forgotEmail.trim().toLowerCase()
			})

			setMessage(
				res.data.msg || 'If the email is registered, a reset link will be sent.'
			)
		} catch (err) {
			console.error('Forgot Password Error:', err)

			setError(
				err.response?.data?.msg ||
					'Unable to send reset link. Please try again.'
			)
		} finally {
			setLoading(false)
		}
	}

	const backToLogin = () => {
		setForgotMode(false)
		setError('')
		setMessage('')
		setForgotEmail('')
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
				{/* Brand */}
				<div className='mb-8 text-center'>
					<div className='mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 text-2xl text-white shadow-xl shadow-indigo-500/20'>
						<FaShieldAlt />
					</div>

					<h1 className='mt-5 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white'>
						Admin{' '}
						<span className='text-indigo-600 dark:text-indigo-400'>Portal</span>
					</h1>

					<p className='mt-2 text-sm text-gray-500 dark:text-gray-400'>
						Secure access to your portfolio management system
					</p>
				</div>

				{/* Login card */}
				<form
					onSubmit={forgotMode ? forgotPassword : submit}
					className='rounded-3xl border border-gray-200 bg-white p-7 shadow-xl shadow-gray-200/50 transition-colors duration-300 dark:border-gray-800 dark:bg-[#101827] dark:shadow-black/20 sm:p-9'
				>
					<div className='mb-7'>
						<div className='flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-xl text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400'>
							{forgotMode ? <FaKey /> : <FaLock />}
						</div>

						<h2 className='mt-5 text-2xl font-bold text-gray-900 dark:text-white'>
							{forgotMode ? 'Forgot Password?' : 'Welcome Back'}
						</h2>

						<p className='mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400'>
							{forgotMode
								? 'Enter your registered email address to request a password reset link.'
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

					{forgotMode ? (
						<>
							{/* Forgot password */}
							<div>
								<label className={labelClass}>Registered Email Address</label>

								<div className='relative'>
									<FaEnvelope className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400' />

									<input
										type='email'
										value={forgotEmail}
										placeholder='Enter your admin email'
										onChange={e => {
											setForgotEmail(e.target.value)
											setError('')
											setMessage('')
										}}
										autoComplete='email'
										required
										disabled={loading || !!message}
										className={`${inputClass} pl-11`}
									/>
								</div>
							</div>

							<button
								type='submit'
								disabled={loading || !!message}
								className='mt-6 w-full rounded-xl bg-indigo-600 py-3.5 font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50'
							>
								{loading ? 'Sending Reset Link...' : 'Send Reset Link'}
							</button>

							<button
								type='button'
								onClick={backToLogin}
								disabled={loading}
								className='mt-5 flex w-full items-center justify-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400'
							>
								<FaArrowLeft />
								Back to Login
							</button>
						</>
					) : (
						<>
							{/* Email */}
							<div className='mb-5'>
								<label className={labelClass}>Email Address</label>

								<div className='relative'>
									<FaEnvelope className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400' />

									<input
										type='email'
										value={email}
										placeholder='Enter your email'
										onChange={e => {
											setEmail(e.target.value)
											setError('')
										}}
										autoComplete='username'
										required
										disabled={loading}
										className={`${inputClass} pl-11`}
									/>
								</div>
							</div>

							{/* Password */}
							<div>
								<div className='flex items-center justify-between'>
									<label className={labelClass}>Password</label>

									<button
										type='button'
										onClick={() => {
											setForgotEmail(email)
											setForgotMode(true)
											setError('')
											setMessage('')
										}}
										className='text-xs font-semibold text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300'
									>
										Forgot Password?
									</button>
								</div>

								<div className='relative'>
									<FaLock className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400' />

									<input
										type={showPassword ? 'text' : 'password'}
										value={password}
										placeholder='Enter your password'
										onChange={e => {
											setPassword(e.target.value)
											setError('')
										}}
										autoComplete='current-password'
										required
										disabled={loading}
										className={`${inputClass} pl-11 pr-12`}
									/>

									<button
										type='button'
										onClick={() => setShowPassword(!showPassword)}
										aria-label={
											showPassword ? 'Hide password' : 'Show password'
										}
										className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-indigo-500'
									>
										{showPassword ? <FaEyeSlash /> : <FaEye />}
									</button>
								</div>
							</div>

							{/* Login */}
							<button
								type='submit'
								disabled={loading}
								className='mt-7 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 py-3.5 font-semibold text-white shadow-lg shadow-indigo-500/20 transition duration-300 hover:-translate-y-0.5 hover:from-indigo-700 hover:to-blue-700 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50'
							>
								{loading ? 'Logging in...' : 'Sign In to Dashboard'}
							</button>

							{/* Register */}
							<div className='mt-7 border-t border-gray-200 pt-6 text-center dark:border-gray-700'>
								<p className='text-sm text-gray-500 dark:text-gray-400'>
									Don't have an account?{' '}
									<button
										type='button'
										onClick={() => navigate('/admin-register')}
										className='font-bold text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300'
									>
										Register Now
									</button>
								</p>
							</div>
						</>
					)}

					{/* Security footer */}
					<div className='mt-7 flex items-center justify-center gap-2 text-xs text-gray-400 dark:text-gray-500'>
						<FaShieldAlt className='text-emerald-500' />
						Secure Admin Authentication
					</div>
				</form>

				<p className='mt-6 text-center text-xs text-gray-400 dark:text-gray-600'>
					© {new Date().getFullYear()} Aryan Jinjariya
				</p>
			</div>
		</div>
	)
}

export default AdminLogin

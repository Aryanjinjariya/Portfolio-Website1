import { useState } from 'react'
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

	// SWITCH TO LOGIN
	const backToLogin = () => {
		setForgotMode(false)
		setError('')
		setMessage('')
		setForgotEmail('')
	}

	return (
		<div className='min-h-screen flex items-center justify-center bg-zinc-950 px-4 py-8'>
			<form
				onSubmit={forgotMode ? forgotPassword : submit}
				className='w-full max-w-md bg-white/5 border border-white/10 rounded-2xl p-8 shadow-xl backdrop-blur'
			>
				{/* HEADER */}
				<div className='text-center mb-7'>
					<div className='w-14 h-14 mx-auto mb-4 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center'>
						{forgotMode ? (
							<svg
								xmlns='http://www.w3.org/2000/svg'
								width='27'
								height='27'
								viewBox='0 0 24 24'
								fill='none'
								stroke='currentColor'
								strokeWidth='1.8'
								strokeLinecap='round'
								strokeLinejoin='round'
								className='text-blue-400'
							>
								<rect x='3' y='5' width='18' height='14' rx='2' />
								<path d='m3 7 9 6 9-6' />
							</svg>
						) : (
							<svg
								xmlns='http://www.w3.org/2000/svg'
								width='27'
								height='27'
								viewBox='0 0 24 24'
								fill='none'
								stroke='currentColor'
								strokeWidth='1.8'
								strokeLinecap='round'
								strokeLinejoin='round'
								className='text-blue-400'
							>
								<rect x='3' y='11' width='18' height='11' rx='2' />
								<path d='M7 11V7a5 5 0 0 1 10 0v4' />
							</svg>
						)}
					</div>

					<h2 className='text-2xl font-bold text-white'>
						{forgotMode ? 'Forgot Password?' : 'Admin Login'}
					</h2>

					<p className='text-sm text-gray-400 mt-2'>
						{forgotMode
							? 'Enter your registered email to receive a password reset link.'
							: 'Sign in to access your admin dashboard.'}
					</p>
				</div>

				{/* ERROR MESSAGE */}
				{error && (
					<div className='mb-5 p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-red-400 text-sm'>
						{error}
					</div>
				)}

				{/* SUCCESS MESSAGE */}
				{message && (
					<div className='mb-5 p-3 rounded-lg border border-green-500/30 bg-green-500/10 text-green-400 text-sm'>
						{message}
					</div>
				)}

				{forgotMode ? (
					<>
						{/* FORGOT PASSWORD FORM */}

						<div className='mb-6'>
							<label className='text-sm text-gray-300'>
								Registered Email Address
							</label>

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
								className='w-full mt-2 p-3 rounded-lg bg-white/5 border border-white/10 text-white outline-none focus:border-blue-500 disabled:opacity-50'
							/>
						</div>

						{/* SEND RESET LINK */}
						<button
							type='submit'
							disabled={loading || !!message}
							className='w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed transition text-white font-medium'
						>
							{loading ? 'Sending Reset Link...' : 'Send Reset Link'}
						</button>

						{/* BACK TO LOGIN */}
						<button
							type='button'
							onClick={backToLogin}
							disabled={loading}
							className='w-full mt-5 py-2 text-sm text-gray-400 hover:text-white transition'
						>
							← Back to Login
						</button>
					</>
				) : (
					<>
						{/* EMAIL */}
						<div className='mb-4'>
							<label className='text-sm text-gray-300'>Email Address</label>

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
								className='w-full mt-2 p-3 rounded-lg bg-white/5 border border-white/10 text-white outline-none focus:border-blue-500 disabled:opacity-50'
							/>
						</div>

						{/* PASSWORD */}
						<div className='mb-2'>
							<label className='text-sm text-gray-300'>Password</label>

							<input
								type='password'
								value={password}
								placeholder='Enter your password'
								onChange={e => {
									setPassword(e.target.value)
									setError('')
								}}
								autoComplete='current-password'
								required
								disabled={loading}
								className='w-full mt-2 p-3 rounded-lg bg-white/5 border border-white/10 text-white outline-none focus:border-blue-500 disabled:opacity-50'
							/>
						</div>

						{/* FORGOT PASSWORD LINK */}
						<div className='flex justify-end mb-6'>
							<button
								type='button'
								onClick={() => {
									setForgotEmail(email)
									setForgotMode(true)
									setError('')
									setMessage('')
								}}
								className='text-sm text-blue-400 hover:text-blue-300 transition'
							>
								Forgot Password?
							</button>
						</div>

						{/* LOGIN BUTTON */}
						<button
							type='submit'
							disabled={loading}
							className='w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed transition text-white font-medium'
						>
							{loading ? 'Logging in...' : 'Login'}
						</button>
					</>
				)}

				{/* FOOTER */}
				<p className='text-xs text-gray-500 text-center mt-7'>
					Secure Admin Authentication
				</p>
			</form>
		</div>
	)
}

export default AdminLogin

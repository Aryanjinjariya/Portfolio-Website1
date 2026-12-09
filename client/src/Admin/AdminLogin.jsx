import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'

const AdminLogin = () => {
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')

	const navigate = useNavigate()

	const submit = async e => {
		e.preventDefault()

		if (loading) return

		setLoading(true)
		setError('')

		try {
			const res = await API.post('/login-admin', {
				email: email.trim().toLowerCase(),
				password
			})

			// Validate backend response
			if (!res.data.success || !res.data.token) {
				setError(res.data.msg || 'Login failed')
				return
			}

			// Save authentication token
			localStorage.setItem('token', res.data.token)

			// Optional: Save admin details
			if (res.data.admin) {
				localStorage.setItem('admin', JSON.stringify(res.data.admin))
			}

			// Redirect to dashboard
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

	return (
		<div className='min-h-screen flex items-center justify-center bg-zinc-950 px-4'>
			<form
				onSubmit={submit}
				className='w-full max-w-md bg-white/5 border border-white/10 rounded-2xl p-8 shadow-xl backdrop-blur'
			>
				{/* TITLE */}
				<h2 className='text-2xl font-bold text-white text-center mb-2'>
					Admin Login
				</h2>

				<p className='text-sm text-gray-400 text-center mb-6'>
					Sign in to access your admin dashboard
				</p>

				{/* ERROR MESSAGE */}
				{error && (
					<div className='mb-5 p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-red-400 text-sm'>
						{error}
					</div>
				)}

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
						className='w-full mt-1 p-3 rounded-lg bg-white/5 border border-white/10 text-white outline-none focus:border-blue-500 disabled:opacity-50'
					/>
				</div>

				{/* PASSWORD */}
				<div className='mb-6'>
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
						className='w-full mt-1 p-3 rounded-lg bg-white/5 border border-white/10 text-white outline-none focus:border-blue-500 disabled:opacity-50'
					/>
				</div>

				{/* LOGIN BUTTON */}
				<button
					type='submit'
					disabled={loading}
					className='w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed transition text-white font-medium'
				>
					{loading ? 'Logging in...' : 'Login'}
				</button>

				<p className='text-xs text-gray-500 text-center mt-6'>
					Secure Admin Authentication
				</p>
			</form>
		</div>
	)
}

export default AdminLogin

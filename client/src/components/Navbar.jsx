import { ArrowRight, Code2, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

const navItems = [
	{ name: 'Home', path: '/', end: true },
	{ name: 'About', path: '/about' },
	{ name: 'Skills', path: '/skills' },
	{ name: 'Projects', path: '/projects' },
	{ name: 'Education', path: '/education' },
	{ name: 'Services', path: '/service' }
]

const Navbar = () => {
	const [open, setOpen] = useState(false)
	const location = useLocation()

	// Close menu after navigation
	useEffect(() => {
		setOpen(false)
	}, [location.pathname])

	// Prevent background scrolling while mobile menu is open
	useEffect(() => {
		if (!open) return

		const previousOverflow = document.body.style.overflow
		document.body.style.overflow = 'hidden'

		const handleEscape = event => {
			if (event.key === 'Escape') {
				setOpen(false)
			}
		}

		document.addEventListener('keydown', handleEscape)

		return () => {
			document.body.style.overflow = previousOverflow
			document.removeEventListener('keydown', handleEscape)
		}
	}, [open])

	const linkClass = ({ isActive }) =>
		`relative py-2 text-sm font-medium transition-colors duration-200 ${
			isActive
				? 'text-indigo-500'
				: 'text-slate-600 hover:text-indigo-500 dark:text-slate-300 dark:hover:text-indigo-400'
		}`

	return (
		<header className='sticky top-0 z-50 border-b border-slate-200/70 bg-white dark:border-white/10 dark:bg-[#080d19]'>
			<nav
				className='mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8'
				aria-label='Main navigation'
			>
				{/* Logo */}
				<NavLink
					to='/'
					end
					className='group flex items-center gap-3'
					aria-label='Aryan Jinjariya home'
				>
					<div className='relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-linear-to-br from-indigo-600 via-blue-600 to-cyan-500 text-white shadow-lg shadow-indigo-600/25 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none'>
						<Code2 size={25} strokeWidth={2.4} aria-hidden='true' />

						<span className='absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-[2.5px] border-white bg-emerald-400 dark:border-[#080d19]' />
					</div>

					<div className='leading-tight'>
						<p className='text-base font-extrabold tracking-tight text-slate-900 dark:text-white'>
							Aryan<span className='text-indigo-500'>.dev</span>
						</p>

						<p className='mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400'>
							Full-Stack Developer
						</p>
					</div>
				</NavLink>

				{/* Desktop Navigation */}
				<div className='hidden items-center gap-7 lg:flex'>
					{navItems.map(item => (
						<NavLink
							key={item.path}
							to={item.path}
							end={item.end}
							className={linkClass}
						>
							{({ isActive }) => (
								<>
									{item.name}
									{isActive && (
										<span className='absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-indigo-500' />
									)}
								</>
							)}
						</NavLink>
					))}
				</div>

				{/* Desktop Actions */}
				<div className='hidden items-center gap-4 lg:flex'>
					<ThemeToggle />

					<NavLink
						to='/contact'
						className='group inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-colors duration-200 hover:bg-indigo-700'
					>
						Let's Talk
						<ArrowRight
							size={15}
							className='transition-transform duration-200 group-hover:translate-x-1'
							aria-hidden='true'
						/>
					</NavLink>
				</div>

				{/* Mobile Actions */}
				<div className='flex items-center gap-3 lg:hidden'>
					<ThemeToggle />

					<button
						type='button'
						onClick={() => setOpen(previous => !previous)}
						className='flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors hover:border-indigo-500 hover:text-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:border-white/10 dark:text-white'
						aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
						aria-expanded={open}
						aria-controls='mobile-navigation'
					>
						{open ? (
							<X size={19} aria-hidden='true' />
						) : (
							<Menu size={19} aria-hidden='true' />
						)}
					</button>
				</div>
			</nav>

			{/* Mobile Navigation */}
			{open && (
				<div
					id='mobile-navigation'
					className='absolute left-0 top-full w-full border-b border-slate-200 bg-white px-5 pb-6 pt-3 shadow-xl dark:border-white/10 dark:bg-[#0b1220] lg:hidden'
				>
					<div className='mx-auto flex max-w-7xl flex-col'>
						{navItems.map((item, index) => (
							<NavLink
								key={item.path}
								to={item.path}
								end={item.end}
								onClick={() => setOpen(false)}
								className={({ isActive }) =>
									`border-b border-slate-100 py-3.5 text-sm font-medium transition-colors dark:border-white/5 ${
										isActive
											? 'text-indigo-500'
											: 'text-slate-700 hover:text-indigo-500 dark:text-slate-300'
									}`
								}
							>
								<span className='mr-3 text-xs text-slate-400'>
									{String(index + 1).padStart(2, '0')}
								</span>
								{item.name}
							</NavLink>
						))}

						<NavLink
							to='/contact'
							onClick={() => setOpen(false)}
							className='mt-5 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700'
						>
							Let's Talk
							<ArrowRight size={14} aria-hidden='true' />
						</NavLink>
					</div>
				</div>
			)}
		</header>
	)
}

export default Navbar

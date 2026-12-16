import { ArrowRight, Bars3, Code2, X } from 'lucide-react'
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

	useEffect(() => {
		setOpen(false)
	}, [location.pathname])

	useEffect(() => {
		document.body.style.overflow = open ? 'hidden' : ''

		return () => {
			document.body.style.overflow = ''
		}
	}, [open])

	const linkClass = ({ isActive }) =>
		`relative py-2 text-sm font-medium transition-colors duration-200 ${
			isActive
				? 'text-indigo-500'
				: 'text-slate-600 hover:text-indigo-500 dark:text-slate-300 dark:hover:text-indigo-400'
		}`

	return (
		<header className='sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-[#080d19]/85'>
			<nav className='mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8'>
				{/* Professional Developer Logo */}
				<NavLink
					to='/'
					end
					className='group flex items-center gap-3'
					aria-label='Aryan Jinjariya home'
				>
					<div className='relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 text-white shadow-lg shadow-indigo-600/25 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-indigo-600/40'>
						<Code2 size={25} strokeWidth={2.4} />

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
						className='group inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-indigo-600/30'
					>
						Let's Talk
						<ArrowRight
							size={15}
							className='transition-transform duration-300 group-hover:translate-x-1'
						/>
					</NavLink>
				</div>

				{/* Mobile Actions */}
				<div className='flex items-center gap-3 lg:hidden'>
					<ThemeToggle />

					<button
						type='button'
						onClick={() => setOpen(previous => !previous)}
						className='flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:border-indigo-500 hover:text-indigo-500 dark:border-white/10 dark:text-white'
						aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
						aria-expanded={open}
					>
						{open ? <X size={19} /> : <Bars3 size={19} />}
					</button>
				</div>
			</nav>

			{/* Mobile Navigation */}
			{open && (
				<div className='absolute left-0 top-full w-full border-b border-slate-200 bg-white px-5 pb-6 pt-3 shadow-xl dark:border-white/10 dark:bg-[#0b1220] lg:hidden'>
					<div className='mx-auto flex max-w-7xl flex-col'>
						{navItems.map((item, index) => (
							<NavLink
								key={item.path}
								to={item.path}
								end={item.end}
								className={({ isActive }) =>
									`border-b border-slate-100 py-3.5 text-sm font-medium transition dark:border-white/5 ${
										isActive
											? 'text-indigo-500'
											: 'text-slate-700 hover:text-indigo-500 dark:text-slate-300'
									}`
								}
								onClick={() => setOpen(false)}
							>
								<span className='mr-3 text-xs text-slate-400'>
									0{index + 1}
								</span>
								{item.name}
							</NavLink>
						))}

						<NavLink
							to='/contact'
							onClick={() => setOpen(false)}
							className='mt-5 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700'
						>
							Let's Talk <ArrowRight size={14} />
						</NavLink>
					</div>
				</div>
			)}
		</header>
	)
}

export default Navbar

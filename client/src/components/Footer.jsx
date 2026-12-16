import {
	FaArrowUp,
	FaEnvelope,
	FaGithub,
	FaHeart,
	FaLinkedin
} from 'react-icons/fa'
import { Link } from 'react-router-dom'

const quickLinks = [
	{ label: 'Home', path: '/' },
	{ label: 'About', path: '/about' },
	{ label: 'Skills', path: '/skills' },
	{ label: 'Projects', path: '/projects' },
	{ label: 'Education', path: '/education' },
	{ label: 'Services', path: '/service' },
	{ label: 'Contact', path: '/contact' }
]

const socialLinks = [
	{
		label: 'GitHub',
		href: 'https://github.com/Aryanjinjariya',
		icon: FaGithub
	},
	{
		label: 'LinkedIn',
		href: 'https://linkedin.com/in/aryan-jinjariya-807a23125',
		icon: FaLinkedin
	},
	{
		label: 'Email',
		href: 'mailto:aryan13.aj@gmail.com',
		icon: FaEnvelope
	}
]

const Footer = () => {
	const scrollToTop = () => {
		const prefersReducedMotion = window.matchMedia(
			'(prefers-reduced-motion: reduce)'
		).matches

		window.scrollTo({
			top: 0,
			behavior: prefersReducedMotion ? 'instant' : 'smooth'
		})
	}

	return (
		<footer className='relative mt-20 overflow-hidden border-t border-gray-200 bg-gray-50 text-gray-700 dark:border-gray-800 dark:bg-[#080d19] dark:text-gray-300'>
			{/* Decorative background */}
			<div
				aria-hidden='true'
				className='pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-indigo-500/5 blur-3xl'
			/>

			<div
				aria-hidden='true'
				className='pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-blue-500/5 blur-3xl'
			/>

			<div className='relative mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16'>
				{/* Brand */}
				<div>
					<Link
						to='/'
						className='inline-block'
						aria-label='Aryan Jinjariya home'
					>
						<h2 className='text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white'>
							Aryan<span className='text-indigo-500'>.</span>
						</h2>
					</Link>

					<p className='mt-5 max-w-sm text-sm leading-7 text-gray-600 dark:text-gray-400'>
						Full-stack developer focused on building modern, responsive, and
						practical web applications using React, Node.js, Express, and
						MongoDB.
					</p>

					<div className='mt-6 flex items-center gap-3'>
						{socialLinks.map(({ label, href, icon: Icon }) => (
							<a
								key={label}
								href={href}
								target={label === 'Email' ? undefined : '_blank'}
								rel={label === 'Email' ? undefined : 'noopener noreferrer'}
								aria-label={label}
								title={label}
								className='flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition-colors duration-200 hover:border-indigo-500 hover:bg-indigo-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:border-gray-700 dark:bg-[#101827] dark:text-gray-300 motion-reduce:transition-none'
							>
								<Icon size={18} aria-hidden='true' />
							</a>
						))}
					</div>
				</div>

				{/* Quick links */}
				<div>
					<h3 className='text-sm font-bold uppercase tracking-[0.18em] text-gray-900 dark:text-white'>
						Quick Links
					</h3>

					<nav aria-label='Footer navigation'>
						<div className='mt-6 grid grid-cols-2 gap-x-6 gap-y-4'>
							{quickLinks.map(link => (
								<Link
									key={link.path}
									to={link.path}
									className='w-fit text-sm text-gray-600 transition-colors duration-200 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400'
								>
									{link.label}
								</Link>
							))}
						</div>
					</nav>
				</div>

				{/* Contact */}
				<div>
					<h3 className='text-sm font-bold uppercase tracking-[0.18em] text-gray-900 dark:text-white'>
						Let’s Connect
					</h3>

					<p className='mt-6 text-sm leading-7 text-gray-600 dark:text-gray-400'>
						Have an idea or opportunity? Feel free to reach out. I’d be happy to
						connect.
					</p>

					<a
						href='mailto:aryan13.aj@gmail.com'
						className='mt-5 inline-flex items-center gap-3 break-all text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300'
					>
						<FaEnvelope className='shrink-0' aria-hidden='true' />
						aryan13.aj@gmail.com
					</a>

					<div className='mt-6'>
						<Link
							to='/contact'
							className='inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'
						>
							Contact Me
							<span aria-hidden='true'>→</span>
						</Link>
					</div>
				</div>
			</div>

			{/* Bottom bar */}
			<div className='relative border-t border-gray-200 dark:border-gray-800'>
				<div className='mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 text-center sm:flex-row sm:text-left'>
					<p className='text-xs text-gray-500'>
						© {new Date().getFullYear()} Aryan Jinjariya. All rights reserved.
					</p>

					<p className='flex items-center gap-1.5 text-xs text-gray-500'>
						Built with
						<FaHeart className='text-red-500' aria-label='love' />
						using React
					</p>

					<button
						type='button'
						onClick={scrollToTop}
						aria-label='Back to top'
						title='Back to top'
						className='flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700 transition-colors duration-200 hover:border-indigo-500 hover:bg-indigo-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:border-gray-700 dark:bg-[#101827] dark:text-gray-300'
					>
						<FaArrowUp aria-hidden='true' />
					</button>
				</div>
			</div>
		</footer>
	)
}

export default Footer

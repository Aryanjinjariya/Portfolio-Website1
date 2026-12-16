import { motion } from 'framer-motion'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import {
	FaArrowDown,
	FaArrowRight,
	FaCode,
	FaGithub,
	FaLaptopCode,
	FaLinkedin
} from 'react-icons/fa'
import { Link } from 'react-router-dom'

import API from '../api/axios'
import a1 from '../assets/a1 (1).jpeg'

// Lazy-load below-the-fold sections
const About = lazy(() => import('./About'))
const Contact = lazy(() => import('./Contact'))
const Education = lazy(() => import('./Education'))
const Project = lazy(() => import('./Project'))
const Service = lazy(() => import('./Service'))
const Skills = lazy(() => import('./Skills'))

const HomeSections = [About, Skills, Project, Service, Education, Contact]

const defaultHome = {
	eyebrow: 'Junior Software Developer',
	greeting: "Hello, I'm",
	firstName: 'Aryan',
	lastName: 'Jinjariya.',
	role: 'MERN Stack Developer',
	heading: 'Building modern applications with MERN Stack.',
	description:
		'I’m a Junior Software Developer and B.E. Information Technology graduate with practical experience in web development and the MERN stack. I have gained internship experience at Veritech, BrainyBeam Technologies Pvt. Ltd., and SkillUpServe, working with React.js, JavaScript, Node.js, Express.js, MongoDB, and REST APIs. I enjoy building responsive web applications, solving technical problems, and continuously improving my development skills.',
	profileImage: '',
	primaryButtonText: 'Explore My Projects',
	primaryButtonLink: '/projects',
	secondaryButtonText: 'Contact Me',
	secondaryButtonLink: '/contact',
	githubUrl: 'https://github.com/Aryanjinjariya',
	linkedinUrl: 'https://linkedin.com/in/aryan-jinjariya-807a23125',
	socialHeading: 'Find me on',
	technologyHeading: 'Technical Skills & Technologies',
	technologies: [
		'React.js',
		'JavaScript ES6+',
		'HTML5',
		'CSS3',
		'Tailwind CSS',
		'Redux Toolkit',
		'Node.js',
		'Express.js',
		'MongoDB',
		'REST APIs',
		'JWT Authentication',
		'MySQL (Basic)',
		'Git & GitHub',
		'Postman',
		'Python (Basic)'
	],
	cardTitle: 'MERN Stack Development',
	cardSubtitle: 'React · Node · Express · MongoDB',
	floatingTitle: 'Open to Opportunities',
	floatingSubtitle: 'Ready to grow and contribute.'
}

const BACKEND_URL = (
	API.defaults.baseURL || 'https://portfolio-website1-ejud.onrender.com/api'
)
	.replace(/\/api\/?$/i, '')
	.replace(/\/+$/, '')

const getImageUrl = imagePath => {
	if (!imagePath || typeof imagePath !== 'string') return a1

	const cleanPath = imagePath.trim()

	if (/^(https?:\/\/|data:image\/)/i.test(cleanPath)) {
		return cleanPath
	}

	return `${BACKEND_URL}/${cleanPath.replace(/^\/+/, '')}`
}

// Lightweight placeholder while a section is loading
const SectionFallback = () => (
	<div className='min-h-[280px]' aria-hidden='true' />
)

// Load sections only when they approach the viewport
const DeferredSection = ({ Component }) => {
	const sectionRef = useRef(null)
	const [shouldLoad, setShouldLoad] = useState(false)

	useEffect(() => {
		const element = sectionRef.current
		if (!element) return

		if (!('IntersectionObserver' in window)) {
			setShouldLoad(true)
			return
		}

		const observer = new IntersectionObserver(
			entries => {
				if (entries[0].isIntersecting) {
					setShouldLoad(true)
					observer.disconnect()
				}
			},
			{
				rootMargin: '200px 0px',
				threshold: 0
			}
		)

		observer.observe(element)

		return () => observer.disconnect()
	}, [])

	return (
		<motion.section
			ref={sectionRef}
			className='mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28'
			initial={{ opacity: 0, y: 25 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.08 }}
			transition={{ duration: 0.45, ease: 'easeOut' }}
		>
			{shouldLoad ? (
				<Suspense fallback={<SectionFallback />}>
					<Component />
				</Suspense>
			) : (
				<SectionFallback />
			)}
		</motion.section>
	)
}

const Home = () => {
	const [home, setHome] = useState(defaultHome)
	const [imageError, setImageError] = useState(false)

	useEffect(() => {
		let isMounted = true

		const controller = new AbortController()

		const fetchHome = async () => {
			try {
				// Removed Date.now() to avoid unnecessary cache-busting.
				const response = await API.get('/home', {
					signal: controller.signal
				})

				if (!isMounted) return

				const responseData = response.data

				const data =
					responseData?.home ||
					responseData?.data?.home ||
					responseData?.data ||
					responseData

				if (!data || typeof data !== 'object') return

				setHome({
					...defaultHome,
					...data,
					technologies: Array.isArray(data.technologies)
						? data.technologies
						: defaultHome.technologies
				})

				setImageError(false)
			} catch (error) {
				if (error.code !== 'ERR_CANCELED') {
					console.error(
						'Unable to load homepage content:',
						error.response?.data || error.message
					)
				}
			}
		}

		fetchHome()

		return () => {
			isMounted = false
			controller.abort()
		}
	}, [])

	const profileImage = imageError ? a1 : getImageUrl(home.profileImage)

	return (
		<main
			id='top'
			className='overflow-hidden bg-white text-slate-900 dark:bg-[#080d19] dark:text-white'
		>
			{/* HERO SECTION */}
			<section className='relative isolate flex min-h-[calc(100vh-72px)] items-center px-5 py-20 sm:px-8 lg:px-10'>
				<div className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'>
					<div className='absolute -right-40 top-10 h-112.5 w-112.5 rounded-full bg-indigo-500/10 blur-[120px]' />
					<div className='absolute -left-40 bottom-0 h-87.5 w-87.5 rounded-full bg-blue-500/10 blur-[110px]' />
					<div className='absolute inset-0 bg-[linear-gradient(to_right,#64748b_1px,transparent_1px),linear-gradient(to_bottom,#64748b_1px,transparent_1px)] bg-size-[50px_50px] opacity-[0.035] dark:opacity-[0.07]' />
				</div>

				<div className='mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]'>
					{/* INTRODUCTION */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
						className='order-2 text-center lg:order-1 lg:text-left'
					>
						<div className='mb-7 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-semibold tracking-wide text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-300'>
							<span className='h-2 w-2 animate-pulse rounded-full bg-emerald-500' />
							{home.eyebrow} | {home.role}
						</div>

						<p className='mb-3 text-lg font-medium text-slate-500 dark:text-slate-400'>
							{home.greeting}
						</p>

						<h1 className='text-5xl font-extrabold leading-[1.12] tracking-tight sm:text-6xl xl:text-7xl'>
							{home.firstName}
							<br />
							<span className='bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 bg-clip-text text-transparent'>
								{home.lastName}
							</span>
						</h1>

						<h2 className='mt-6 text-xl font-semibold text-slate-700 dark:text-slate-200 sm:text-2xl'>
							{home.heading}
						</h2>

						<p className='mx-auto mt-5 max-w-xl whitespace-pre-line text-base leading-8 text-slate-600 dark:text-slate-400 lg:mx-0'>
							{home.description}
						</p>

						<div className='mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start'>
							<Link
								to={home.primaryButtonLink || '/projects'}
								className='group inline-flex items-center gap-3 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-indigo-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-700 hover:shadow-indigo-600/30'
							>
								{home.primaryButtonText}
								<FaArrowRight className='transition-transform duration-300 group-hover:translate-x-1' />
							</Link>

							<Link
								to={home.secondaryButtonLink || '/contact'}
								className='inline-flex items-center gap-3 rounded-xl border border-slate-300 bg-white/70 px-6 py-3.5 text-sm font-semibold text-slate-800 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500 hover:text-indigo-600 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-indigo-400 dark:hover:text-indigo-400'
							>
								{home.secondaryButtonText}
							</Link>
						</div>

						<div className='mt-10 flex items-center justify-center gap-5 lg:justify-start'>
							<span className='text-xs font-semibold uppercase tracking-[0.2em] text-slate-400'>
								{home.socialHeading}
							</span>

							{home.githubUrl && (
								<a
									href={home.githubUrl}
									target='_blank'
									rel='noopener noreferrer'
									aria-label='GitHub profile'
									className='flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:-translate-y-1 hover:border-indigo-500 hover:text-indigo-500 dark:border-white/10 dark:text-slate-300'
								>
									<FaGithub size={19} />
								</a>
							)}

							{home.linkedinUrl && (
								<a
									href={home.linkedinUrl}
									target='_blank'
									rel='noopener noreferrer'
									aria-label='LinkedIn profile'
									className='flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:-translate-y-1 hover:border-indigo-500 hover:text-indigo-500 dark:border-white/10 dark:text-slate-300'
								>
									<FaLinkedin size={18} />
								</a>
							)}
						</div>
					</motion.div>

					{/* PROFILE IMAGE */}
					<motion.div
						initial={{ opacity: 0, scale: 0.95 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.55 }}
						className='order-1 flex justify-center lg:order-2'
					>
						<div className='relative mx-auto w-full max-w-[360px] sm:max-w-[410px]'>
							<div className='absolute -inset-5 rotate-6 rounded-[2.5rem] border border-indigo-400/20' />
							<div className='absolute -inset-2 -rotate-3 rounded-[2.5rem] border border-blue-400/20' />

							<div className='relative overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-br from-indigo-100 via-white to-blue-100 p-3 shadow-2xl shadow-indigo-900/10 dark:border-white/10 dark:from-indigo-950 dark:via-[#111a2e] dark:to-blue-950'>
								<img
									key={profileImage}
									src={profileImage}
									alt={`${home.firstName} ${home.lastName} - ${home.role}`}
									width='600'
									height='675'
									fetchPriority='high'
									loading='eager'
									decoding='async'
									onError={() => setImageError(true)}
									className='aspect-[4/4.5] w-full rounded-[1.5rem] object-cover'
								/>

								<div className='absolute bottom-7 left-7 right-7 rounded-2xl border border-white/20 bg-white/90 p-4 shadow-xl backdrop-blur-xl dark:bg-[#0b1220]/90'>
									<div className='flex items-center gap-3'>
										<div className='flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white'>
											<FaLaptopCode size={20} />
										</div>

										<div className='min-w-0'>
											<p className='truncate text-sm font-bold text-slate-900 dark:text-white'>
												{home.cardTitle}
											</p>
											<p className='mt-1 truncate text-xs text-slate-500 dark:text-slate-400'>
												{home.cardSubtitle}
											</p>
										</div>
									</div>
								</div>
							</div>

							<div className='absolute -right-5 top-12 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-indigo-600 text-white shadow-xl shadow-indigo-600/30 sm:-right-8'>
								<FaCode size={23} />
							</div>

							<div className='absolute -left-5 bottom-24 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xl dark:border-white/10 dark:bg-[#111a2e] sm:-left-10'>
								<p className='text-xs font-semibold text-slate-800 dark:text-white'>
									{home.floatingTitle}
								</p>
								<p className='mt-1 text-[10px] text-slate-500 dark:text-slate-400'>
									{home.floatingSubtitle}
								</p>
							</div>
						</div>
					</motion.div>
				</div>
			</section>

			{/* TECHNOLOGY STRIP */}
			<section className='border-y border-slate-200 bg-slate-50/80 px-5 py-8 dark:border-white/10 dark:bg-white/[0.025]'>
				<div className='mx-auto max-w-7xl'>
					<p className='mb-5 text-center text-xs font-bold uppercase tracking-[0.22em] text-slate-400'>
						{home.technologyHeading}
					</p>

					<div className='flex flex-wrap items-center justify-center gap-3'>
						{home.technologies.map((technology, index) => (
							<span
								key={`${technology}-${index}`}
								className='rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition hover:-translate-y-1 hover:border-indigo-300 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300'
							>
								{technology}
							</span>
						))}
					</div>
				</div>
			</section>

			{/* LAZY-LOADED PAGE SECTIONS */}
			<div className='relative'>
				{HomeSections.map((Section, index) => (
					<DeferredSection key={index} Component={Section} />
				))}
			</div>

			{/* BACK TO TOP */}
			<div className='pb-10 text-center'>
				<a
					href='#top'
					onClick={event => {
						event.preventDefault()
						window.scrollTo({ top: 0, behavior: 'smooth' })
					}}
					className='inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400 transition hover:text-indigo-500'
				>
					Back to top <FaArrowDown className='rotate-180' />
				</a>
			</div>
		</main>
	)
}

export default Home

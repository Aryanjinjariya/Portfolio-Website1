import { motion } from 'framer-motion'
import {
	FaArrowRight,
	FaCheckCircle,
	FaCode,
	FaLayerGroup,
	FaPlug,
	FaServer
} from 'react-icons/fa'
import { Link } from 'react-router-dom'

const services = [
	{
		icon: FaCode,
		number: '01',
		title: 'Frontend Development',
		desc: 'Building modern, responsive, and user-friendly interfaces with React and contemporary frontend technologies.',
		points: [
			'Responsive Web Design',
			'Reusable React Components',
			'Interactive User Interfaces',
			'UI Performance Optimization'
		],
		color: 'from-blue-500 to-cyan-500'
	},
	{
		icon: FaServer,
		number: '02',
		title: 'Backend Development',
		desc: 'Developing reliable server-side applications and REST APIs with Node.js, Express, and MongoDB.',
		points: [
			'REST API Development',
			'JWT Authentication',
			'Database Integration',
			'Server-side Validation'
		],
		color: 'from-violet-500 to-indigo-500'
	},
	{
		icon: FaLayerGroup,
		number: '03',
		title: 'Full Stack Development',
		desc: 'Creating complete web applications by connecting responsive React frontends with backend services.',
		points: [
			'MERN Stack Applications',
			'Frontend-Backend Integration',
			'Application Deployment',
			'Maintainable Code Structure'
		],
		color: 'from-fuchsia-500 to-pink-500'
	},
	{
		icon: FaPlug,
		number: '04',
		title: 'API Integration',
		desc: 'Connecting frontend applications with backend endpoints and external services for smooth data flow.',
		points: [
			'Third-party API Integration',
			'Axios & Fetch Integration',
			'API Error Handling',
			'Authentication & Data Handling'
		],
		color: 'from-emerald-500 to-teal-500'
	}
]

const Service = () => {
	return (
		<div className='min-h-screen overflow-hidden bg-white text-gray-900 transition-colors duration-300 dark:bg-[#080d19] dark:text-white'>
			{/* Hero */}
			<section className='relative px-6 pb-16 pt-24 text-center sm:pt-28'>
				<div className='pointer-events-none absolute left-1/2 top-10 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl' />

				<motion.div
					initial={{ opacity: 0, y: 25 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					className='relative mx-auto max-w-3xl'
				>
					<span className='inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300'>
						<span className='h-2 w-2 rounded-full bg-indigo-500' />
						What I Can Do
					</span>

					<h1 className='mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl'>
						My{' '}
						<span className='bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 bg-clip-text text-transparent'>
							Services
						</span>
					</h1>

					<p className='mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 dark:text-gray-400 sm:text-lg'>
						I build modern web experiences and practical full-stack solutions,
						focusing on clean code, responsive design, and reliable
						functionality.
					</p>
				</motion.div>
			</section>

			{/* Services */}
			<section className='mx-auto max-w-6xl px-6 pb-24'>
				<div className='grid gap-6 md:grid-cols-2'>
					{services.map((service, index) => {
						const Icon = service.icon

						return (
							<motion.article
								key={service.number}
								initial={{ opacity: 0, y: 30 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, amount: 0.15 }}
								transition={{
									duration: 0.5,
									delay: index * 0.1
								}}
								whileHover={{ y: -6 }}
								className='group relative overflow-hidden rounded-3xl border border-gray-200 bg-gray-50 p-7 shadow-sm transition-colors duration-300 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/10 dark:border-gray-800 dark:bg-[#101827] dark:hover:border-indigo-500/50 sm:p-9'
							>
								<div className='absolute -right-12 -top-12 h-40 w-40 rounded-full bg-indigo-500/5 blur-2xl transition-all duration-500 group-hover:bg-indigo-500/10' />

								<div className='relative'>
									<div className='flex items-center justify-between'>
										<div
											className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${service.color} text-2xl text-white shadow-lg`}
										>
											<Icon />
										</div>

										<span className='text-4xl font-bold text-gray-200 dark:text-gray-700'>
											{service.number}
										</span>
									</div>

									<h2 className='mt-7 text-2xl font-bold transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400'>
										{service.title}
									</h2>

									<p className='mt-3 min-h-[72px] text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base'>
										{service.desc}
									</p>

									<div className='my-6 h-px bg-gray-200 dark:bg-gray-700' />

									<h3 className='mb-4 text-xs font-bold uppercase tracking-[0.18em] text-gray-500 dark:text-gray-400'>
										What’s included
									</h3>

									<ul className='grid gap-3 sm:grid-cols-2'>
										{service.points.map(point => (
											<li
												key={point}
												className='flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300'
											>
												<FaCheckCircle className='shrink-0 text-indigo-500' />
												{point}
											</li>
										))}
									</ul>
								</div>
							</motion.article>
						)
					})}
				</div>
			</section>

			{/* CTA */}
			<section className='px-6 pb-24'>
				<motion.div
					initial={{ opacity: 0, y: 25 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					className='relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 px-6 py-16 text-center text-white shadow-2xl shadow-indigo-500/20 sm:px-12'
				>
					<div className='pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10' />
					<div className='pointer-events-none absolute -bottom-32 -right-16 h-80 w-80 rounded-full border border-white/10' />

					<div className='relative'>
						<p className='text-sm font-semibold uppercase tracking-[0.2em] text-blue-100'>
							Let’s Work Together
						</p>

						<h2 className='mt-4 text-3xl font-extrabold sm:text-4xl'>
							Have a project in mind?
						</h2>

						<p className='mx-auto mt-4 max-w-xl leading-7 text-blue-100'>
							Let’s discuss your idea and turn it into a useful, well-built web
							application.
						</p>

						<Link
							to='/contact'
							className='mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-3.5 font-bold text-indigo-700 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-gray-100'
						>
							Contact Me
							<FaArrowRight />
						</Link>
					</div>
				</motion.div>
			</section>
		</div>
	)
}

export default Service

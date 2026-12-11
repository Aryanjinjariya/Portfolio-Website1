import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import {
	FaBookOpen,
	FaCalendarAlt,
	FaCode,
	FaGraduationCap,
	FaUniversity
} from 'react-icons/fa'
import API from '../api/axios'

const defaultEducation = [
	{
		_id: 'default-1',
		degree: 'Bachelor of Engineering',
		field: 'Information Technology',
		institution: 'Gandhinagar Institute of Technology',
		duration: '2020 – 2024',
		description:
			'Completed a degree in Information Technology with a focus on software development, programming fundamentals, databases, and full-stack web development.',
		subjects: ['Data Structures', 'Web Development', 'OOP', 'Databases']
	},
	{
		_id: 'default-2',
		degree: 'Higher Secondary Education',
		field: 'Science Stream',
		institution: 'Gujarat Secondary Education Board',
		duration: '2018 – 2020',
		description:
			'Built a foundation in Mathematics, Physics, Chemistry, and English while developing analytical and problem-solving skills.',
		subjects: ['Mathematics', 'Physics', 'Chemistry', 'English']
	}
]

const Education = () => {
	const [education, setEducation] = useState(defaultEducation)
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState('')

	useEffect(() => {
		let isMounted = true

		const fetchEducation = async () => {
			try {
				setLoading(true)
				setError('')

				const response = await API.get('/education')

				const data = Array.isArray(response.data)
					? response.data
					: response.data?.education || []

				if (isMounted) {
					setEducation(data)
				}
			} catch (err) {
				console.error('Fetch education error:', err)

				if (isMounted) {
					setEducation(defaultEducation)
					setError(
						'Unable to connect to the education database. Showing default information.'
					)
				}
			} finally {
				if (isMounted) {
					setLoading(false)
				}
			}
		}

		fetchEducation()

		return () => {
			isMounted = false
		}
	}, [])

	return (
		<main className='relative min-h-screen overflow-hidden bg-white px-6 pb-24 pt-28 text-gray-900 transition-colors duration-300 dark:bg-[#080d19] dark:text-white'>
			{/* BACKGROUND DECORATION */}
			<div className='pointer-events-none absolute -left-32 top-40 h-80 w-80 rounded-full bg-indigo-500/10 blur-[120px]' />
			<div className='pointer-events-none absolute -right-32 top-[600px] h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]' />

			{/* HERO */}
			<motion.section
				initial={{ opacity: 0, y: 25 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6 }}
				className='relative mx-auto max-w-3xl text-center'
			>
				<div className='mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300'>
					<FaGraduationCap />
					My Background
				</div>

				<h1 className='text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl'>
					My Academic{' '}
					<span className='bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 bg-clip-text text-transparent'>
						Journey
					</span>
				</h1>

				<p className='mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 dark:text-gray-400 sm:text-lg'>
					My educational journey has helped me build the technical foundation,
					analytical thinking, and problem-solving skills I apply in software
					development.
				</p>
			</motion.section>

			{/* EDUCATION TIMELINE */}
			<section className='relative mx-auto mt-20 max-w-4xl'>
				<div className='mb-10 text-center'>
					<p className='text-sm font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400'>
						Qualifications
					</p>
					<h2 className='mt-3 text-2xl font-bold sm:text-3xl'>
						Education & Learning
					</h2>
				</div>

				<div className='relative space-y-10'>
					{/* TIMELINE LINE */}
					<div className='absolute bottom-8 left-[19px] top-8 w-px bg-gradient-to-b from-indigo-500 via-blue-500 to-cyan-400 sm:left-[27px]' />

					{loading && (
						<p className='pl-16 text-sm text-gray-500'>Loading education...</p>
					)}

					{error && (
						<p
							role='status'
							className='mb-4 pl-16 text-sm text-amber-600 dark:text-amber-400'
						>
							{error}
						</p>
					)}

					{!loading && education.length === 0 && (
						<p className='pl-16 text-sm text-gray-500'>
							No education information available.
						</p>
					)}

					{!loading &&
						education.map((item, index) => {
							const Icon = index === 0 ? FaUniversity : FaBookOpen
							const subjects = Array.isArray(item.subjects) ? item.subjects : []

							return (
								<motion.article
									key={item._id || item.id || index}
									initial={{ opacity: 0, x: index % 2 === 0 ? -25 : 25 }}
									whileInView={{ opacity: 1, x: 0 }}
									viewport={{ once: true, amount: 0.2 }}
									transition={{ duration: 0.6, delay: index * 0.15 }}
									className='relative flex gap-5 sm:gap-8'
								>
									{/* TIMELINE ICON */}
									<div className='relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 border-white bg-indigo-600 text-sm text-white shadow-lg shadow-indigo-600/20 sm:h-14 sm:w-14 sm:text-lg dark:border-[#080d19]'>
										<Icon />
									</div>

									{/* EDUCATION CARD */}
									<div className='flex-1 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/5 sm:p-7 dark:border-gray-800 dark:bg-[#101827] dark:hover:border-indigo-500/50'>
										{/* DATE */}
										<div className='mb-5 flex flex-wrap items-center justify-between gap-3'>
											<span className='inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300'>
												<FaCalendarAlt />
												{item.duration || 'Duration not specified'}
											</span>

											<span className='text-xs font-medium uppercase tracking-wider text-gray-400'>
												{item.degree?.toLowerCase().includes('bachelor')
													? 'Degree'
													: item.degree?.toLowerCase().includes('secondary')
														? 'Higher Secondary'
														: 'Education'}
											</span>
										</div>

										{/* TITLE */}
										<h3 className='text-xl font-bold leading-snug text-gray-900 sm:text-2xl dark:text-white'>
											{item.degree}
										</h3>

										<p className='mt-1 text-base font-semibold text-indigo-600 dark:text-indigo-400'>
											{item.field}
										</p>

										{/* INSTITUTION */}
										<div className='mt-4 flex items-start gap-3'>
											<FaUniversity className='mt-1 shrink-0 text-gray-400' />
											<p className='text-sm font-medium text-gray-700 dark:text-gray-300'>
												{item.institution}
											</p>
										</div>

										{/* DESCRIPTION */}
										{item.description && (
											<p className='mt-5 text-sm leading-8 text-gray-600 dark:text-gray-400'>
												{item.description}
											</p>
										)}

										{/* SUBJECTS */}
										{subjects.length > 0 && (
											<div className='mt-6 border-t border-gray-100 pt-5 dark:border-gray-800'>
												<div className='mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400'>
													<FaCode />
													Key Subjects
												</div>

												<div className='flex flex-wrap gap-2'>
													{subjects.map((subject, subjectIndex) => (
														<span
															key={`${subject}-${subjectIndex}`}
															className='rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-medium text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300'
														>
															{subject}
														</span>
													))}
												</div>
											</div>
										)}
									</div>
								</motion.article>
							)
						})}
				</div>
			</section>

			{/* LEARNING MESSAGE */}
			<motion.section
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.6 }}
				className='mx-auto mt-20 max-w-4xl rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-blue-50 p-8 text-center dark:border-indigo-500/20 dark:from-indigo-500/10 dark:to-blue-500/5 sm:p-10'
			>
				<div className='mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-2xl text-white shadow-lg shadow-indigo-600/20'>
					<FaGraduationCap />
				</div>

				<h2 className='mt-5 text-2xl font-bold text-gray-900 dark:text-white'>
					Learning Never Stops
				</h2>

				<p className='mx-auto mt-3 max-w-2xl text-sm leading-8 text-gray-600 dark:text-gray-400'>
					Beyond formal education, I continue developing my skills through
					hands-on projects, exploring new technologies, and practical software
					development.
				</p>
			</motion.section>
		</main>
	)
}

export default Education

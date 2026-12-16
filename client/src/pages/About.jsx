import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import {
	FaBriefcase,
	FaCheckCircle,
	FaCode,
	FaDownload,
	FaExternalLinkAlt,
	FaGraduationCap,
	FaLaptopCode,
	FaLightbulb,
	FaMapMarkerAlt,
	FaRocket
} from 'react-icons/fa'

import API from '../api/axios'
import Resume from '../assets/Aryan_Jinjariya_Resume.pdf'

const defaultAbout = {
	eyebrow: 'Get to know me',
	title: 'About Me',
	subtitle:
		'A developer who enjoys transforming ideas into useful digital experiences through technology, creativity, and continuous learning.',
	introTitle: 'Who I Am',
	paragraphs: [
		"Hi, I'm Aryan Jinjariya, a Full-Stack Developer specializing in the MERN stack. I have completed my Bachelor of Engineering in Information Technology and enjoy developing modern, responsive, and user-friendly web applications.",
		'I have practical development experience through my MERN Stack Developer internship at BrainyBeam Technologies Pvt. Ltd., Ahmedabad, where I gained exposure to full-stack web development.',
		'Alongside my internship experience, I continue to strengthen my skills by building hands-on projects involving frontend interfaces, REST APIs, authentication, database integration, and complete application workflows.',
		'My goal is to create reliable software, write better code, and grow as a developer by working on meaningful real-world problems.'
	],
	quickInfo: [
		{ label: 'Name', value: 'Aryan Jinjariya' },
		{ label: 'Role', value: 'Full-Stack Developer' },
		{ label: 'Specialization', value: 'MERN Stack' },
		{ label: 'Education', value: 'B.E. Information Technology' },
		{ label: 'Location', value: 'Gujarat, India' }
	],
	opportunityText: 'Open to developer opportunities',
	internshipTitle: 'MERN Stack Developer Intern',
	company: 'BrainyBeam Technologies Pvt. Ltd.',
	internshipLocation: 'Ahmedabad, Gujarat',
	internshipPeriod: 'August 2024 – March 2025',
	internshipDescription:
		'Gained practical exposure to MERN stack development and full-stack application workflows, strengthening my understanding of frontend and backend technologies.',
	educationTitle: 'Bachelor of Engineering',
	educationField: 'Information Technology',
	institution: 'Gandhinagar Institute of Technology',
	educationPeriod: '2020 – 2024',
	educationDescription:
		'Completed engineering studies with a foundation in programming, computer science, software development, and information technology.',
	approachTitle: 'My Approach',
	highlightsHeading: 'What Drives My Work',
	highlights: [
		{
			title: 'Clean Development',
			description:
				'Writing readable, reusable, and maintainable code with a focus on practical solutions.'
		},
		{
			title: 'Full-Stack Development',
			description:
				'Building complete web applications with React, Node.js, Express, and MongoDB.'
		},
		{
			title: 'Continuous Learning',
			description:
				'Exploring modern technologies, improving development skills, and learning through hands-on projects.'
		}
	],
	ctaTitle: "Let's Build Something Great",
	ctaDescription:
		"I'm interested in opportunities where I can contribute my development skills, learn from a team, and build meaningful software.",
	ctaButtonText: 'Get in Touch'
}

const highlightIcons = [FaCode, FaLaptopCode, FaLightbulb]

const About = () => {
	const [about, setAbout] = useState(defaultAbout)
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		let mounted = true

		const fetchAbout = async () => {
			try {
				const response = await API.get('/about')
				const data = response.data?.about || response.data

				if (mounted && data) {
					setAbout({
						...defaultAbout,
						...data,
						paragraphs: Array.isArray(data.paragraphs)
							? data.paragraphs
							: defaultAbout.paragraphs,
						quickInfo: Array.isArray(data.quickInfo)
							? data.quickInfo
							: defaultAbout.quickInfo,
						highlights: Array.isArray(data.highlights)
							? data.highlights
							: defaultAbout.highlights
					})
				}
			} catch (error) {
				console.error('Failed to load About content:', error)
			} finally {
				if (mounted) setLoading(false)
			}
		}

		fetchAbout()

		return () => {
			mounted = false
		}
	}, [])

	if (loading) {
		return (
			<div className='flex min-h-[300px] items-center justify-center'>
				<div className='h-10 w-10 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent' />
			</div>
		)
	}

	return (
		<div className='relative'>
			{/* PAGE HEADING */}
			<motion.div
				initial={{ opacity: 0, y: 25 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.6 }}
				className='mx-auto mb-16 max-w-3xl text-center'
			>
				<p className='mb-3 text-sm font-bold uppercase tracking-[0.25em] text-indigo-500'>
					{about.eyebrow}
				</p>

				<h1 className='text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl'>
					{about.title}
				</h1>

				<div className='mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500' />

				<p className='mt-6 text-base leading-8 text-slate-600 dark:text-slate-400'>
					{about.subtitle}
				</p>
			</motion.div>

			{/* INTRODUCTION */}
			<div className='grid items-start gap-8 lg:grid-cols-[1.5fr_0.8fr]'>
				<motion.div
					initial={{ opacity: 0, x: -30 }}
					whileInView={{ opacity: 1, x: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.65 }}
					className='rounded-3xl border border-slate-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-white/[0.035] sm:p-9'
				>
					<div className='mb-6 flex items-center gap-3'>
						<div className='flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400'>
							<FaCode size={20} />
						</div>

						<h2 className='text-2xl font-bold text-slate-900 dark:text-white'>
							{about.introTitle}
						</h2>
					</div>

					<div className='space-y-5 text-sm leading-8 text-slate-600 dark:text-slate-400 sm:text-base'>
						{about.paragraphs.map((paragraph, index) => (
							<p key={index}>{paragraph}</p>
						))}
					</div>

					{/* RESUME ACTIONS */}
					<div className='mt-8 flex flex-wrap gap-4'>
						<a
							href={Resume}
							target='_blank'
							rel='noreferrer'
							className='inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-1 hover:bg-indigo-700'
						>
							<FaExternalLinkAlt size={13} />
							View Resume
						</a>

						<a
							href={Resume}
							download='Aryan_Jinjariya_Resume.pdf'
							className='inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-1 hover:border-indigo-500 hover:text-indigo-600 dark:border-white/15 dark:text-slate-200 dark:hover:border-indigo-400 dark:hover:text-indigo-400'
						>
							<FaDownload size={14} />
							Download CV
						</a>
					</div>
				</motion.div>

				{/* QUICK INFORMATION */}
				<motion.div
					initial={{ opacity: 0, x: 30 }}
					whileInView={{ opacity: 1, x: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.65 }}
					className='rounded-3xl border border-slate-200 bg-slate-50 p-7 dark:border-white/10 dark:bg-white/[0.035] sm:p-8'
				>
					<div className='mb-7 flex items-center gap-3'>
						<div className='flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400'>
							<FaMapMarkerAlt size={18} />
						</div>

						<h3 className='text-xl font-bold text-slate-900 dark:text-white'>
							Quick Info
						</h3>
					</div>

					<div className='space-y-5'>
						{about.quickInfo.map((item, index) => (
							<div
								key={`${item.label}-${index}`}
								className='border-b border-slate-200 pb-4 last:border-0 dark:border-white/10'
							>
								<p className='mb-1 text-xs font-medium uppercase tracking-wider text-slate-400'>
									{item.label}
								</p>

								<p className='text-sm font-semibold text-slate-800 dark:text-slate-200'>
									{item.value}
								</p>
							</div>
						))}
					</div>

					<div className='mt-5 flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400'>
						<FaCheckCircle />
						{about.opportunityText}
					</div>
				</motion.div>
			</div>

			{/* EXPERIENCE AND EDUCATION */}
			<div className='mt-10 grid gap-6 md:grid-cols-2'>
				<motion.div
					initial={{ opacity: 0, y: 25 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className='rounded-2xl border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-white/[0.035]'
				>
					<div className='mb-5 flex items-center gap-3'>
						<div className='flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400'>
							<FaBriefcase size={19} />
						</div>
						<h3 className='text-lg font-bold text-slate-900 dark:text-white'>
							Internship Experience
						</h3>
					</div>

					<h4 className='font-semibold text-slate-900 dark:text-white'>
						{about.internshipTitle}
					</h4>

					<p className='mt-1 text-sm font-medium text-indigo-600 dark:text-indigo-400'>
						{about.company}
					</p>

					<p className='mt-2 text-xs text-slate-500 dark:text-slate-400'>
						{about.internshipLocation} · {about.internshipPeriod}
					</p>

					<p className='mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400'>
						{about.internshipDescription}
					</p>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, y: 25 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className='rounded-2xl border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-white/[0.035]'
				>
					<div className='mb-5 flex items-center gap-3'>
						<div className='flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-600 dark:bg-purple-500/15 dark:text-purple-400'>
							<FaGraduationCap size={20} />
						</div>
						<h3 className='text-lg font-bold text-slate-900 dark:text-white'>
							Education
						</h3>
					</div>

					<h4 className='font-semibold text-slate-900 dark:text-white'>
						{about.educationTitle}
					</h4>

					<p className='mt-1 text-sm font-medium text-indigo-600 dark:text-indigo-400'>
						{about.educationField}
					</p>

					<p className='mt-2 text-xs text-slate-500 dark:text-slate-400'>
						{about.institution} · {about.educationPeriod}
					</p>

					<p className='mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400'>
						{about.educationDescription}
					</p>
				</motion.div>
			</div>

			{/* DEVELOPMENT VALUES */}
			<div className='mt-20'>
				<div className='mb-10 text-center'>
					<p className='text-sm font-bold uppercase tracking-[0.2em] text-indigo-500'>
						{about.approachTitle}
					</p>

					<h2 className='mt-3 text-3xl font-bold text-slate-900 dark:text-white'>
						{about.highlightsHeading}
					</h2>
				</div>

				<div className='grid gap-6 md:grid-cols-3'>
					{about.highlights.map((item, index) => {
						const Icon = highlightIcons[index % highlightIcons.length]

						return (
							<motion.div
								key={`${item.title}-${index}`}
								initial={{ opacity: 0, y: 25 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.5, delay: index * 0.12 }}
								className='group rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/5 dark:border-white/10 dark:bg-white/[0.035] dark:hover:border-indigo-400/40'
							>
								<div className='mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-xl text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-500/15 dark:text-indigo-400'>
									<Icon />
								</div>

								<h3 className='text-lg font-bold text-slate-900 dark:text-white'>
									{item.title}
								</h3>

								<p className='mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400'>
									{item.description}
								</p>
							</motion.div>
						)
					})}
				</div>
			</div>

			{/* FINAL CTA */}
			<motion.div
				initial={{ opacity: 0, y: 25 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				className='relative mt-20 overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 to-blue-600 px-7 py-12 text-center text-white sm:px-12'
			>
				<div className='absolute -right-16 -top-24 h-64 w-64 rounded-full border-[35px] border-white/10' />
				<div className='absolute -bottom-28 -left-16 h-64 w-64 rounded-full border-[35px] border-white/10' />

				<div className='relative'>
					<div className='mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-2xl'>
						<FaRocket />
					</div>

					<h2 className='text-2xl font-bold sm:text-3xl'>{about.ctaTitle}</h2>

					<p className='mx-auto mt-4 max-w-xl text-sm leading-7 text-indigo-100'>
						{about.ctaDescription}
					</p>

					<a
						href='/contact'
						className='mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-indigo-700 transition hover:-translate-y-1 hover:bg-indigo-50'
					>
						{about.ctaButtonText} <FaExternalLinkAlt size={12} />
					</a>
				</div>
			</motion.div>
		</div>
	)
}

export default About

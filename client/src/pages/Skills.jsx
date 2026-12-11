import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import * as FaIcons from 'react-icons/fa'
import * as SiIcons from 'react-icons/si'
import API from '../api/axios'

const defaultSkills = [
	{
		category: 'Frontend Development',
		subtitle: 'Building responsive and interactive user interfaces',
		categoryIcon: 'FaReact',
		name: 'HTML5',
		icon: 'FaHtml5'
	},
	{
		category: 'Frontend Development',
		subtitle: 'Building responsive and interactive user interfaces',
		categoryIcon: 'FaReact',
		name: 'CSS3',
		icon: 'FaCss3Alt'
	},
	{
		category: 'Frontend Development',
		subtitle: 'Building responsive and interactive user interfaces',
		categoryIcon: 'FaReact',
		name: 'JavaScript',
		icon: 'FaJs'
	},
	{
		category: 'Frontend Development',
		subtitle: 'Building responsive and interactive user interfaces',
		categoryIcon: 'FaReact',
		name: 'React.js',
		icon: 'FaReact'
	},
	{
		category: 'Frontend Development',
		subtitle: 'Building responsive and interactive user interfaces',
		categoryIcon: 'FaReact',
		name: 'Tailwind CSS',
		icon: 'SiTailwindcss'
	},
	{
		category: 'Frontend Development',
		subtitle: 'Building responsive and interactive user interfaces',
		categoryIcon: 'FaReact',
		name: 'Redux Toolkit',
		icon: 'SiRedux'
	},
	{
		category: 'Backend Development',
		subtitle: 'Developing APIs and server-side application logic',
		categoryIcon: 'FaServer',
		name: 'Node.js',
		icon: 'FaNodeJs'
	},
	{
		category: 'Backend Development',
		subtitle: 'Developing APIs and server-side application logic',
		categoryIcon: 'FaServer',
		name: 'Express.js',
		icon: 'SiExpress'
	},
	{
		category: 'Backend Development',
		subtitle: 'Developing APIs and server-side application logic',
		categoryIcon: 'FaServer',
		name: 'REST APIs',
		icon: 'FaCode'
	},
	{
		category: 'Backend Development',
		subtitle: 'Developing APIs and server-side application logic',
		categoryIcon: 'FaServer',
		name: 'JWT Authentication',
		icon: 'SiJsonwebtokens'
	},
	{
		category: 'Backend Development',
		subtitle: 'Developing APIs and server-side application logic',
		categoryIcon: 'FaServer',
		name: 'Axios',
		icon: 'SiAxios'
	},
	{
		category: 'Database Management',
		subtitle: 'Working with structured and NoSQL databases',
		categoryIcon: 'FaDatabase',
		name: 'MongoDB',
		icon: 'SiMongodb'
	},
	{
		category: 'Database Management',
		subtitle: 'Working with structured and NoSQL databases',
		categoryIcon: 'FaDatabase',
		name: 'MySQL Basics',
		icon: 'SiMysql'
	},
	{
		category: 'Tools & Technologies',
		subtitle: 'Development, testing, version control and deployment',
		categoryIcon: 'FaTools',
		name: 'Git',
		icon: 'FaGitAlt'
	},
	{
		category: 'Tools & Technologies',
		subtitle: 'Development, testing, version control and deployment',
		categoryIcon: 'FaTools',
		name: 'GitHub',
		icon: 'FaGithub'
	},
	{
		category: 'Tools & Technologies',
		subtitle: 'Development, testing, version control and deployment',
		categoryIcon: 'FaTools',
		name: 'Postman',
		icon: 'SiPostman'
	},
	{
		category: 'Tools & Technologies',
		subtitle: 'Development, testing, version control and deployment',
		categoryIcon: 'FaTools',
		name: 'Vercel',
		icon: 'FaCloud'
	},
	{
		category: 'Tools & Technologies',
		subtitle: 'Development, testing, version control and deployment',
		categoryIcon: 'FaTools',
		name: 'Render',
		icon: 'FaCloud'
	},
	{
		category: 'Tools & Technologies',
		subtitle: 'Development, testing, version control and deployment',
		categoryIcon: 'FaTools',
		name: 'Vite',
		icon: 'SiVite'
	},
	{
		category: 'Programming & Other',
		subtitle: 'Additional programming knowledge and concepts',
		categoryIcon: 'FaPython',
		name: 'Python',
		icon: 'FaPython'
	},
	{
		category: 'Programming & Other',
		subtitle: 'Additional programming knowledge and concepts',
		categoryIcon: 'FaPython',
		name: 'MVC Architecture',
		icon: 'FaCode'
	}
]

const getIcon = iconName =>
	FaIcons[iconName] || SiIcons[iconName] || FaIcons.FaCode

const Skills = () => {
	const [skills, setSkills] = useState(defaultSkills)
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState('')

	useEffect(() => {
		let isMounted = true

		const fetchSkills = async () => {
			try {
				setLoading(true)
				setError('')

				const response = await API.get('/skills')

				const data = Array.isArray(response.data)
					? response.data
					: response.data?.skills || []

				if (isMounted) {
					setSkills(data)
				}
			} catch (err) {
				console.error('Fetch skills error:', err)

				if (isMounted) {
					setSkills(defaultSkills)
					setError(
						'Unable to connect to the skills database. Showing default skills.'
					)
				}
			} finally {
				if (isMounted) {
					setLoading(false)
				}
			}
		}

		fetchSkills()

		return () => {
			isMounted = false
		}
	}, [])

	// Group skills dynamically by category
	const skillGroups = Object.values(
		skills.reduce((groups, skill) => {
			const category = skill.category || 'Other Skills'

			if (!groups[category]) {
				groups[category] = {
					title: category,
					subtitle: skill.subtitle || '',
					icon: getIcon(skill.categoryIcon || 'FaCode'),
					skills: []
				}
			}

			const SkillIcon = getIcon(skill.icon || 'FaCode')

			groups[category].skills.push({
				name: skill.name,
				icon: SkillIcon
			})

			return groups
		}, {})
	)

	return (
		<section className='relative'>
			{/* Heading */}
			<motion.div
				initial={{ opacity: 0, y: 25 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.6 }}
				className='mx-auto mb-16 max-w-3xl text-center'
			>
				<p className='mb-3 text-sm font-bold uppercase tracking-[0.25em] text-indigo-500'>
					My Technical Expertise
				</p>

				<h1 className='text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl'>
					Technical <span className='text-indigo-500'>Skills</span>
				</h1>

				<div className='mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500' />

				<p className='mt-6 text-base leading-8 text-slate-600 dark:text-slate-400'>
					Technologies and tools I use to develop full-stack applications, build
					responsive interfaces, and solve practical development problems.
				</p>
			</motion.div>

			{/* Loading */}
			{loading && (
				<p className='py-10 text-center text-sm text-slate-500'>
					Loading skills...
				</p>
			)}

			{/* API Error */}
			{!loading && error && (
				<p
					role='status'
					className='mb-6 text-center text-sm text-amber-600 dark:text-amber-400'
				>
					{error}
				</p>
			)}

			{/* Empty state */}
			{!loading && skillGroups.length === 0 && (
				<p className='py-10 text-center text-slate-500'>
					No skills available. Add skills from the admin dashboard.
				</p>
			)}

			{/* Skills categories */}
			{!loading && skillGroups.length > 0 && (
				<div className='mx-auto max-w-6xl space-y-7'>
					{skillGroups.map((group, index) => {
						const CategoryIcon = group.icon

						return (
							<motion.div
								key={group.title}
								initial={{ opacity: 0, y: 30 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, amount: 0.12 }}
								transition={{ duration: 0.55, delay: index * 0.08 }}
								className='rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-colors dark:border-white/10 dark:bg-white/[0.035] sm:p-8'
							>
								{/* Category heading */}
								<div className='mb-7 flex items-start gap-4'>
									<div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-xl text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400'>
										<CategoryIcon />
									</div>

									<div>
										<h2 className='text-xl font-bold text-slate-900 dark:text-white'>
											{group.title}
										</h2>

										<p className='mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400'>
											{group.subtitle}
										</p>
									</div>
								</div>

								{/* Individual skills */}
								<div className='grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4'>
									{group.skills.map((skill, skillIndex) => {
										const SkillIcon = skill.icon

										return (
											<motion.div
												key={skill.name}
												initial={{ opacity: 0, scale: 0.95 }}
												whileInView={{ opacity: 1, scale: 1 }}
												viewport={{ once: true }}
												transition={{
													duration: 0.3,
													delay: skillIndex * 0.04
												}}
												whileHover={{ y: -5 }}
												className='group flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-4 transition-all duration-300 hover:border-indigo-300 hover:bg-indigo-50/60 hover:shadow-lg hover:shadow-indigo-500/5 dark:border-white/10 dark:bg-white/[0.025] dark:hover:border-indigo-400/40 dark:hover:bg-indigo-500/10 sm:px-4'
											>
												<span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-lg text-indigo-600 shadow-sm transition-colors group-hover:bg-indigo-600 group-hover:text-white dark:bg-white/10 dark:text-indigo-400 dark:group-hover:bg-indigo-500 dark:group-hover:text-white'>
													<SkillIcon />
												</span>

												<span className='text-xs font-semibold text-slate-700 dark:text-slate-200 sm:text-sm'>
													{skill.name}
												</span>
											</motion.div>
										)
									})}
								</div>
							</motion.div>
						)
					})}
				</div>
			)}

			{/* Bottom message */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				className='mt-12 rounded-2xl border border-indigo-200 bg-indigo-50/70 px-6 py-8 text-center dark:border-indigo-400/20 dark:bg-indigo-500/[0.07]'
			>
				<h3 className='text-xl font-bold text-slate-900 dark:text-white'>
					Always Learning, Always Building
				</h3>

				<p className='mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400'>
					I continuously improve my technical knowledge through hands-on
					projects, practical problem-solving, and exploring modern development
					technologies.
				</p>
			</motion.div>
		</section>
	)
}

export default Skills

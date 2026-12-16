import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import {
	FaArrowRight,
	FaBriefcase,
	FaCalendarAlt,
	FaCheckCircle,
	FaCode,
	FaDownload,
	FaExternalLinkAlt,
	FaFilePdf,
	FaGraduationCap,
	FaMapMarkerAlt,
	FaUniversity,
	FaUser
} from 'react-icons/fa'
import API from '../api/axios'

const defaultAbout = {
	resumeUrl: '',
	cvUrl: ''
}

const BACKEND_URL = (
	API.defaults.baseURL || 'https://portfolio-website1-ejud.onrender.com/api'
)
	.replace(/\/api\/?$/i, '')
	.replace(/\/+$/, '')

const getDocumentUrl = filePath => {
	if (!filePath || typeof filePath !== 'string') return ''

	const cleanPath = filePath.trim()

	if (/^https?:\/\//i.test(cleanPath)) return cleanPath

	return `${BACKEND_URL}/${cleanPath.replace(/^\/+/, '')}`
}

const About = () => {
	const [about, setAbout] = useState(defaultAbout)
	const [loading, setLoading] = useState(true)
	const [downloading, setDownloading] = useState('')

	useEffect(() => {
		let active = true

		const fetchAbout = async () => {
			try {
				const response = await API.get('/about')
				const data = response.data?.about || response.data || {}

				if (active) {
					setAbout({
						...defaultAbout,
						...data
					})
				}
			} catch (err) {
				console.error('Error fetching About information:', err)
			} finally {
				if (active) setLoading(false)
			}
		}

		fetchAbout()

		return () => {
			active = false
		}
	}, [])

	const resumeUrl = getDocumentUrl(about.resumeUrl)
	const cvUrl = getDocumentUrl(about.cvUrl)

	// DOWNLOAD PDF FROM MONGODB GRIDFS
	const downloadDocument = async (fileUrl, fileName, type) => {
		if (!fileUrl) {
			alert('Document is not available.')
			return
		}

		try {
			setDownloading(type)

			const downloadUrl = new URL(fileUrl)
			downloadUrl.searchParams.set('download', '1')

			const response = await fetch(downloadUrl.toString())

			if (!response.ok) {
				throw new Error(`Download failed: ${response.status}`)
			}

			const blob = await response.blob()

			if (blob.type.includes('application/json')) {
				throw new Error('Server returned an error instead of a PDF.')
			}

			const blobUrl = window.URL.createObjectURL(blob)
			const link = document.createElement('a')

			link.href = blobUrl
			link.download = fileName

			document.body.appendChild(link)
			link.click()
			link.remove()

			window.URL.revokeObjectURL(blobUrl)
		} catch (error) {
			console.error('PDF Download Error:', error)
			alert('Unable to download the PDF. Please try again.')
		} finally {
			setDownloading('')
		}
	}

	const infoItems = [
		{
			icon: <FaUser />,
			label: 'Name',
			value: 'Aryan Jinjariya'
		},
		{
			icon: <FaGraduationCap />,
			label: 'Degree',
			value: 'B.E. Information Technology'
		},
		{
			icon: <FaMapMarkerAlt />,
			label: 'Location',
			value: 'Ahmedabad, Gujarat, India'
		},
		{
			icon: <FaBriefcase />,
			label: 'Experience',
			value: 'MERN Stack Developer Internship'
		}
	]

	const highlights = [
		'Building responsive and user-friendly web applications',
		'Developing REST APIs using Node.js and Express.js',
		'Working with MongoDB and MySQL databases',
		'Creating reusable components using React.js',
		'Using Git, GitHub, Postman and modern development tools'
	]

	return (
		<section
			id='about'
			className='relative overflow-hidden bg-slate-950 px-5 py-20 text-white sm:px-8 lg:px-12'
		>
			<div className='pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[100px]' />
			<div className='pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-purple-600/10 blur-[100px]' />

			<div className='relative mx-auto max-w-7xl'>
				<motion.div
					initial={{ opacity: 0, y: 25 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					className='mb-14 text-center'
				>
					<p className='mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400'>
						Get to know me
					</p>

					<h2 className='text-4xl font-extrabold tracking-tight sm:text-5xl'>
						About <span className='text-blue-400'>Me</span>
					</h2>

					<div className='mx-auto mt-5 h-1 w-20 rounded-full bg-blue-500' />

					<p className='mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400'>
						A passionate developer focused on creating modern, responsive and
						meaningful web applications.
					</p>
				</motion.div>

				<div className='grid items-start gap-10 lg:grid-cols-5'>
					<motion.div
						initial={{ opacity: 0, x: -30 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
						className='lg:col-span-3'
					>
						<div className='rounded-3xl border border-white/10 bg-white/3 p-6 shadow-2xl shadow-black/20 sm:p-9'>
							<div className='mb-6 flex items-center gap-3'>
								<div className='rounded-xl bg-blue-500/10 p-3 text-xl text-blue-400'>
									<FaCode />
								</div>
								<div>
									<h3 className='text-xl font-bold sm:text-2xl'>Who Am I?</h3>
									<p className='mt-1 text-sm text-slate-500'>
										Software Developer
									</p>
								</div>
							</div>

							<div className='space-y-5 text-[15px] leading-8 text-slate-400'>
								<p>
									Hello! I'm{' '}
									<span className='font-semibold text-white'>
										Aryan Jinjariya
									</span>
									, a Bachelor of Engineering graduate in Information Technology
									from Gandhinagar Institute of Technology.
								</p>

								<p>
									I am interested in full-stack web development and enjoy
									building practical applications using the MERN stack. My
									technical skills include React.js, JavaScript, Node.js,
									Express.js, MongoDB, REST APIs and Tailwind CSS.
								</p>

								<p>
									During my MERN Stack Developer internship at BrainyBeam
									Technologies Pvt. Ltd., Ahmedabad, I gained practical exposure
									to web development and application-building workflows.
								</p>

								<p>
									I continuously work on improving my problem-solving skills,
									learning new technologies and developing projects that provide
									useful real-world functionality.
								</p>
							</div>

							<div className='mt-9 flex flex-wrap gap-4'>
								{resumeUrl && (
									<>
										<a
											href={resumeUrl}
											target='_blank'
											rel='noopener noreferrer'
											className='inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500'
										>
											<FaFilePdf />
											View Resume
											<FaExternalLinkAlt className='text-xs' />
										</a>

										<button
											type='button'
											disabled={downloading === 'resume'}
											onClick={() =>
												downloadDocument(
													resumeUrl,
													'Aryan_Jinjariya_Resume.pdf',
													'resume'
												)
											}
											className='inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:border-blue-400 hover:bg-blue-500/10 disabled:cursor-not-allowed disabled:opacity-50'
										>
											<FaDownload />
											{downloading === 'resume'
												? 'Downloading...'
												: 'Download Resume'}
										</button>
									</>
								)}

								{cvUrl && (
									<button
										type='button'
										disabled={downloading === 'cv'}
										onClick={() =>
											downloadDocument(cvUrl, 'Aryan_Jinjariya_CV.pdf', 'cv')
										}
										className='inline-flex items-center gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 px-6 py-3 font-semibold text-white transition hover:bg-purple-500/20 disabled:cursor-not-allowed disabled:opacity-50'
									>
										<FaDownload />
										{downloading === 'cv' ? 'Downloading...' : 'Download CV'}
									</button>
								)}

								{!loading && !resumeUrl && !cvUrl && (
									<p className='text-sm text-slate-500'>
										Resume and CV will be available soon.
									</p>
								)}
							</div>
						</div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, x: 30 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
						className='lg:col-span-2'
					>
						<div className='rounded-3xl border border-white/10 bg-white/3 p-6 sm:p-8'>
							<h3 className='mb-7 text-xl font-bold'>Quick Information</h3>

							<div className='space-y-6'>
								{infoItems.map((item, index) => (
									<div key={index} className='flex items-start gap-4'>
										<div className='rounded-xl bg-blue-500/10 p-3 text-blue-400'>
											{item.icon}
										</div>
										<div>
											<p className='text-xs font-medium uppercase tracking-wider text-slate-500'>
												{item.label}
											</p>
											<p className='mt-1 text-sm font-semibold text-slate-200'>
												{item.value}
											</p>
										</div>
									</div>
								))}
							</div>
						</div>

						<div className='mt-6 rounded-3xl border border-white/10 bg-white/3 p-6 sm:p-8'>
							<div className='mb-5 flex items-center gap-3'>
								<div className='rounded-xl bg-purple-500/10 p-3 text-purple-400'>
									<FaBriefcase />
								</div>
								<h3 className='text-xl font-bold'>Internship</h3>
							</div>

							<h4 className='font-semibold text-white'>
								MERN Stack Developer Intern
							</h4>

							<p className='mt-2 text-sm text-blue-400'>
								BrainyBeam Technologies Pvt. Ltd.
							</p>

							<p className='mt-3 flex items-center gap-2 text-sm text-slate-500'>
								<FaCalendarAlt />
								August 2024 – March 2025
							</p>

							<p className='mt-4 text-sm leading-7 text-slate-400'>
								Gained practical exposure to full-stack web development,
								frontend implementation and backend application workflows.
							</p>
						</div>
					</motion.div>
				</div>

				<motion.div
					initial={{ opacity: 0, y: 25 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					className='mt-10 rounded-3xl border border-white/10 bg-white/3 p-6 sm:p-9'
				>
					<div className='mb-7 flex items-center gap-3'>
						<div className='rounded-xl bg-green-500/10 p-3 text-green-400'>
							<FaGraduationCap />
						</div>
						<h3 className='text-2xl font-bold'>Education</h3>
					</div>

					<div className='flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between'>
						<div>
							<h4 className='text-lg font-bold text-white'>
								Bachelor of Engineering
							</h4>
							<p className='mt-2 text-blue-400'>Information Technology</p>
							<p className='mt-2 flex items-center gap-2 text-sm text-slate-400'>
								<FaUniversity />
								Gandhinagar Institute of Technology
							</p>
						</div>

						<div className='inline-flex w-fit items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-sm font-semibold text-green-400'>
							<FaCalendarAlt />
							2020 – 2024
						</div>
					</div>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, y: 25 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					className='mt-10'
				>
					<div className='mb-7 text-center'>
						<h3 className='text-2xl font-bold'>What I Bring to the Table</h3>
						<p className='mt-2 text-sm text-slate-500'>
							My approach to development and continuous learning
						</p>
					</div>

					<div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
						{highlights.map((item, index) => (
							<div
								key={index}
								className='flex items-start gap-3 rounded-2xl border border-white/10 bg-white/3 p-5'
							>
								<FaCheckCircle className='mt-1 shrink-0 text-blue-400' />
								<p className='text-sm leading-6 text-slate-300'>{item}</p>
							</div>
						))}
					</div>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, y: 25 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					className='mt-12 rounded-3xl border border-blue-500/20 bg-linear-to-r from-blue-600/10 to-purple-600/10 p-8 text-center sm:p-12'
				>
					<h3 className='text-2xl font-bold sm:text-3xl'>
						Let's Build Something Great Together
					</h3>

					<p className='mx-auto mt-4 max-w-2xl leading-7 text-slate-400'>
						I am always interested in learning, collaborating and exploring
						opportunities to build useful software applications.
					</p>

					<a
						href='/contact'
						className='mt-7 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-500'
					>
						Get In Touch
						<FaArrowRight />
					</a>
				</motion.div>
			</div>
		</section>
	)
}

export default About

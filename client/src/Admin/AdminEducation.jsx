import { GraduationCap } from 'lucide-react'
import AdminContentManager from './AdminContentManager'

const config = {
	title: 'Education',
	singular: 'Education',
	endpoint: '/education',
	responseKey: 'education',
	Icon: GraduationCap,
	fields: [
		{
			name: 'degree',
			label: 'Degree',
			required: true,
			placeholder: 'Bachelor of Engineering'
		},
		{
			name: 'field',
			label: 'Field of Study',
			placeholder: 'Information Technology'
		},
		{
			name: 'institution',
			label: 'Institution',
			required: true,
			placeholder: 'Gandhinagar Institute of Technology'
		},
		{
			name: 'duration',
			label: 'Duration',
			placeholder: '2020 – 2024'
		},
		{
			name: 'description',
			label: 'Description',
			type: 'textarea',
			fullWidth: true,
			rows: 4
		},
		{
			name: 'subjects',
			label: 'Subjects',
			type: 'textarea',
			array: true,
			fullWidth: true,
			rows: 5,
			placeholder:
				'Data Structures\nWeb Development\nObject Oriented Programming\nDatabase Management',
			help: 'Enter one subject per line.'
		}
	],
	getTitle: item => item.degree,
	getSubtitle: item =>
		`${item.field || ''}${item.field && item.institution ? ' • ' : ''}${item.institution}`,
	getDescription: item =>
		[
			item.duration,
			item.description,
			...(Array.isArray(item.subjects)
				? item.subjects.map(subject => `• ${subject}`)
				: [])
		]
			.filter(Boolean)
			.join('\n')
}

const AdminEducation = () => <AdminContentManager config={config} />

export default AdminEducation

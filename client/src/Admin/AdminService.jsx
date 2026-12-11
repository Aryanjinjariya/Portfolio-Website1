import { Wrench } from 'lucide-react'
import AdminContentManager from './AdminContentManager'

const config = {
	title: 'Services',
	singular: 'Service',
	endpoint: '/service',
	responseKey: 'services',
	Icon: Wrench,
	fields: [
		{
			name: 'number',
			label: 'Service Number',
			placeholder: '01'
		},
		{
			name: 'title',
			label: 'Service Title',
			required: true,
			placeholder: 'Frontend Development'
		},
		{
			name: 'icon',
			label: 'Service Icon',
			placeholder: 'FaCode',
			help: 'Enter a react-icons component name.'
		},
		{
			name: 'desc',
			label: 'Description',
			type: 'textarea',
			required: true,
			fullWidth: true,
			rows: 4
		},
		{
			name: 'points',
			label: 'Service Features',
			type: 'textarea',
			array: true,
			fullWidth: true,
			rows: 5,
			placeholder:
				'Responsive UI development\nReact application development\nPerformance optimization',
			help: 'Enter one feature per line.'
		},
		{
			name: 'color',
			label: 'Gradient Color',
			placeholder: 'from-blue-500 to-cyan-500',
			fullWidth: true,
			help: 'Example: from-purple-500 to-pink-500'
		}
	],
	getTitle: item => item.title,
	getSubtitle: item => `Service ${item.number || ''}`,
	getDescription: item =>
		[
			item.desc,
			...(Array.isArray(item.points)
				? item.points.map(point => `• ${point}`)
				: [])
		].join('\n')
}

const AdminService = () => <AdminContentManager config={config} />

export default AdminService

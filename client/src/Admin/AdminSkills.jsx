import { Code2 } from 'lucide-react'
import AdminContentManager from './AdminContentManager'

const config = {
	title: 'Skills',
	singular: 'Skill',
	endpoint: '/skills',
	responseKey: 'skills',
	Icon: Code2,
	fields: [
		{
			name: 'category',
			label: 'Skill Category',
			required: true,
			placeholder: 'Frontend Development'
		},
		{
			name: 'subtitle',
			label: 'Category Subtitle',
			placeholder: 'Building modern user interfaces'
		},
		{
			name: 'categoryIcon',
			label: 'Category Icon',
			placeholder: 'FaCode',
			help: 'Enter a react-icons component name, for example FaCode.'
		},
		{
			name: 'name',
			label: 'Skill Name',
			required: true,
			placeholder: 'React.js'
		},
		{
			name: 'icon',
			label: 'Skill Icon',
			placeholder: 'FaReact',
			help: 'Enter the react-icons component name used by your public Skills page.'
		}
	],
	getTitle: item => item.name,
	getSubtitle: item => item.category,
	getDescription: item =>
		[
			item.subtitle,
			item.icon ? `Skill icon: ${item.icon}` : '',
			item.categoryIcon ? `Category icon: ${item.categoryIcon}` : ''
		]
			.filter(Boolean)
			.join('\n')
}

const AdminSkills = () => <AdminContentManager config={config} />

export default AdminSkills

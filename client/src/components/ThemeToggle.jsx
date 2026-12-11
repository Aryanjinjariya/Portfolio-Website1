import { useEffect, useState } from 'react'
import { FaMoon, FaSun } from 'react-icons/fa'

const getInitialTheme = () => {
	const savedTheme = localStorage.getItem('theme')
	return savedTheme === 'light' ? 'light' : 'dark'
}

const applyTheme = theme => {
	const root = document.documentElement

	root.classList.toggle('dark', theme === 'dark')
	root.classList.toggle('light', theme === 'light')

	root.style.colorScheme = theme
}

const ThemeToggle = () => {
	const [theme, setTheme] = useState(getInitialTheme)

	useEffect(() => {
		applyTheme(theme)
		localStorage.setItem('theme', theme)
	}, [theme])

	const toggleTheme = () => {
		setTheme(current => {
			const nextTheme = current === 'dark' ? 'light' : 'dark'

			applyTheme(nextTheme)
			localStorage.setItem('theme', nextTheme)

			return nextTheme
		})
	}

	return (
		<button
			type='button'
			onClick={toggleTheme}
			aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
			title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
			className='inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition-all duration-300 hover:border-indigo-500 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-indigo-400 dark:hover:text-indigo-400'
		>
			{theme === 'dark' ? (
				<>
					<FaSun className='text-amber-500' />
					<span>Light</span>
				</>
			) : (
				<>
					<FaMoon className='text-indigo-600' />
					<span>Dark</span>
				</>
			)}
		</button>
	)
}

export default ThemeToggle

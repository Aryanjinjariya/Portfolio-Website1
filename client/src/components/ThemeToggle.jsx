import { useEffect, useState } from 'react'
import { FaMoon, FaSun } from 'react-icons/fa'

const getInitialTheme = () => {
	try {
		return localStorage.getItem('theme') === 'light' ? 'light' : 'dark'
	} catch {
		return 'dark'
	}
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

		try {
			localStorage.setItem('theme', theme)
		} catch {
			// Theme still works if browser storage is unavailable.
		}
	}, [theme])

	const toggleTheme = () => {
		setTheme(current => (current === 'dark' ? 'light' : 'dark'))
	}

	const isDark = theme === 'dark'
	const nextTheme = isDark ? 'light' : 'dark'

	return (
		<button
			type='button'
			onClick={toggleTheme}
			aria-label={`Switch to ${nextTheme} mode`}
			aria-pressed={isDark}
			title={`Switch to ${nextTheme} mode`}
			className='inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition-colors duration-200 hover:border-indigo-500 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-indigo-400 dark:hover:text-indigo-400 motion-reduce:transition-none'
		>
			{isDark ? (
				<>
					<FaSun className='text-amber-500' aria-hidden='true' />
					<span>Light</span>
				</>
			) : (
				<>
					<FaMoon className='text-indigo-600' aria-hidden='true' />
					<span>Dark</span>
				</>
			)}
		</button>
	)
}

export default ThemeToggle

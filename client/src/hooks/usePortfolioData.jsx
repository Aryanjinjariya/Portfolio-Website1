import { useCallback, useEffect, useState } from 'react'
import API from '../api/axios'

const usePortfolioData = endpoint => {
	const [data, setData] = useState([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState('')

	const fetchData = useCallback(async () => {
		try {
			setLoading(true)
			setError('')

			const response = await API.get(endpoint)
			const result = response.data

			setData(Array.isArray(result) ? result : [])
		} catch (err) {
			console.error(`Portfolio API error (${endpoint}):`, err)
			setError(
				err.response?.data?.msg ||
					err.response?.data?.message ||
					'Unable to load portfolio information.'
			)
		} finally {
			setLoading(false)
		}
	}, [endpoint])

	useEffect(() => {
		fetchData()
	}, [fetchData])

	return { data, loading, error, refetch: fetchData }
}

export default usePortfolioData

import { useEffect, useState } from "react"

export default function useFetch(request) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    let isMounted = true

    async function loadData() {
      setLoading(true)
      setError("")

      try {
        const result = await request()

        if (isMounted) {
          setData(result)
        }
      } catch (err) {
        if (isMounted) {
          setError("Failed to load users")
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadData()

    return () => {
      isMounted = false
    }
  }, [request])

  return {
    data,
    loading,
    error
  }
}

import { useEffect, useState } from 'react'

type LoadState<T> = {
  data: T | null
  loading: boolean
  error: Error | null
}

type Loader<T> = (key: string, signal: AbortSignal) => Promise<T>

export function useLoad<T>(loader: Loader<T>, key: string) {
  const [state, setState] = useState<LoadState<T>>({ data: null, loading: true, error: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setState({ data: null, loading: true, error: null })

    async function start() {
      try {
        const data = await loader(key, controller.signal)
        if (!controller.signal.aborted) setState({ data, loading: false, error: null })
      } catch (reason) {
        if (!controller.signal.aborted) {
          const error = reason instanceof Error ? reason : new Error('Не удалось получить данные')
          setState({ data: null, loading: false, error })
        }
      }
    }

    void start()
    return () => controller.abort()
  }, [loader, key, attempt])

  return { ...state, retry: () => setAttempt((value) => value + 1) }
}

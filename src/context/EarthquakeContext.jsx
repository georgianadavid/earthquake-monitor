import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { fetchEarthquakes } from '../api/usgsApi'
import { useLocalStorage } from '../hooks/useLocalStorage'

const EarthquakeContext = createContext(null)

export const DEFAULT_FILTERS = {
  feedRange: 'day',
  minMagnitude: 0,
  maxDepth: 700,
  searchText: '',
  dateFrom: '',
}

export function EarthquakeProvider({ children }) {
  const [events, setEvents] = useState([])
  const [feedMeta, setFeedMeta] = useState({ generatedAt: null, feedTitle: '' })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadTrigger, setReloadTrigger] = useState(0)

  const [filters, setFilters] = useLocalStorage('eq_filter_preferences', DEFAULT_FILTERS)
  const [savedEvents, setSavedEvents] = useLocalStorage('eq_saved_events', [])

  useEffect(() => {
    const controller = new AbortController()

    async function loadFeed() {
      try {
        setLoading(true)
        setError(null)
        const result = await fetchEarthquakes(filters.feedRange, controller.signal)
        setEvents(result.events)
        setFeedMeta({
          generatedAt: result.generatedAt,
          feedTitle: result.feedTitle,
        })
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Could not load earthquake data.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadFeed()
    return () => controller.abort()
  }, [filters.feedRange, reloadTrigger])

  const retryFetch = useCallback(() => {
    setReloadTrigger((prev) => prev + 1)
  }, [])

  const updateFilter = useCallback(
    (key, value) => {
      setFilters((prev) => ({ ...prev, [key]: value }))
    },
    [setFilters],
  )

  const resetFilters = useCallback(() => {
    setFilters((prev) => ({
      ...DEFAULT_FILTERS,
      feedRange: prev.feedRange,
    }))
  }, [setFilters])

  const isEventSaved = useCallback(
    (id) => savedEvents.some((item) => item.event.id === id),
    [savedEvents],
  )

  const toggleSaveEvent = useCallback(
    (eventObj) => {
      setSavedEvents((prev) => {
        const exists = prev.some((item) => item.event.id === eventObj.id)
        if (exists) {
          return prev.filter((item) => item.event.id !== eventObj.id)
        }
        return [
          { event: eventObj, note: '', savedAt: Date.now() },
          ...prev,
        ]
      })
    },
    [setSavedEvents],
  )

  const updateEventNote = useCallback(
    (id, note) => {
      setSavedEvents((prev) =>
        prev.map((item) =>
          item.event.id === id ? { ...item, note: note.trim() } : item,
        ),
      )
    },
    [setSavedEvents],
  )

  const removeSavedEvent = useCallback(
    (id) => {
      setSavedEvents((prev) => prev.filter((item) => item.event.id !== id))
    },
    [setSavedEvents],
  )

  const value = {
    events,
    feedMeta,
    loading,
    error,
    retryFetch,
    filters,
    updateFilter,
    resetFilters,
    savedEvents,
    isEventSaved,
    toggleSaveEvent,
    updateEventNote,
    removeSavedEvent,
  }

  return <EarthquakeContext value={value}>{children}</EarthquakeContext>
}

export function useEarthquakes() {
  const context = useContext(EarthquakeContext)
  if (!context) {
    throw new Error('useEarthquakes must be used within an EarthquakeProvider')
  }
  return context
}
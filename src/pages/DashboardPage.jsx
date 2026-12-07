import { useMemo, useDeferredValue } from 'react'
import { Alert, Box, Button, Chip, Paper, Skeleton, Stack, Typography } from '@mui/material'
import { Refresh, Update } from '@mui/icons-material'
import { useEarthquakes } from '../context/EarthquakeContext'
import DisclaimerBanner from '../components/DisclaimerBanner'
import FilterPanel from '../components/FilterPanel'
import EarthquakeTable from '../components/EarthquakeTable'

export default function DashboardPage() {
  const { events, feedMeta, loading, error, retryFetch, filters } = useEarthquakes()
  const deferredSearch = useDeferredValue(filters.searchText)

  const filteredEvents = useMemo(() => {
    const query = deferredSearch.trim().toLowerCase()
    const minDateMs = filters.dateFrom ? new Date(`${filters.dateFrom}T00:00:00`).getTime() : null

    return events.filter((eq) => {
      if ((eq.magnitude ?? 0) < filters.minMagnitude) {
        return false
      }
      if (eq.depth > filters.maxDepth) {
        return false
      }
      if (minDateMs && !Number.isNaN(minDateMs) && eq.time < minDateMs) {
        return false
      }
      if (query && !eq.place.toLowerCase().includes(query) && !eq.title.toLowerCase().includes(query)) {
        return false
      }
      return true
    })
  }, [events, deferredSearch, filters.minMagnitude, filters.maxDepth, filters.dateFrom])

  const strongestMag = useMemo(() => {
    if (filteredEvents.length === 0) return null
    return filteredEvents.reduce((max, item) => {
      if (item.magnitude === null) return max
      return max === null || item.magnitude > max ? item.magnitude : max
    }, null)
  }, [filteredEvents])

  return (
    <Box>
      <DisclaimerBanner />

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={1.5}
        sx={{ mb: 2.5 }}
      >
        <Box>
          <Typography variant="h1" gutterBottom>
            Recent Seismic Activity
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
            <Chip
              icon={<Update />}
              size="small"
              variant="outlined"
              label={
                feedMeta.generatedAt
                  ? `Feed updated: ${new Date(feedMeta.generatedAt).toLocaleString()}`
                  : 'Loading feed timestamp...'
              }
            />
            {strongestMag !== null && (
              <Chip
                size="small"
                color="primary"
                variant="outlined"
                label={`Peak filtered magnitude: M ${strongestMag.toFixed(1)}`}
              />
            )}
          </Stack>
        </Box>

        <Button
          variant="outlined"
          startIcon={<Refresh />}
          onClick={retryFetch}
          disabled={loading}
        >
          Refresh feed
        </Button>
      </Stack>

      <FilterPanel totalCount={events.length} filteredCount={filteredEvents.length} />

      {loading && (
        <Paper sx={{ p: 2 }}>
          <Skeleton variant="rectangular" height={42} sx={{ mb: 1.5 }} />
          <Skeleton variant="rectangular" height={52} sx={{ mb: 1 }} />
          <Skeleton variant="rectangular" height={52} sx={{ mb: 1 }} />
          <Skeleton variant="rectangular" height={52} />
        </Paper>
      )}

      {!loading && error && (
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={retryFetch}>
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      )}

      {!loading && !error && <EarthquakeTable events={filteredEvents} />}
    </Box>
  )
}
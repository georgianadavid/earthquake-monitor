import { useState, useEffect } from 'react'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material'
import { ArrowBack, Bookmark, BookmarkBorder, OpenInNew } from '@mui/icons-material'
import { Link as RouterLink, useParams } from 'react-router'
import { useEarthquakes } from '../context/EarthquakeContext'
import { normalizeEarthquakeFeature } from '../api/usgsApi'
import MagnitudeChip from '../components/MagnitudeChip'

export default function EventDetailPage() {
  const { id } = useParams()
  const { events, savedEvents, isEventSaved, toggleSaveEvent } = useEarthquakes()

  const cachedEvent =
    events.find((item) => item.id === id) ||
    savedEvents.find((item) => item.event.id === id)?.event ||
    null

  const [fetchedEvent, setFetchedEvent] = useState(null)
  const [loading, setLoading] = useState(!cachedEvent)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (cachedEvent) {
      setLoading(false)
      return
    }

    const controller = new AbortController()

    async function loadSingleEvent() {
      try {
        setLoading(true)
        setError(null)
        const response = await fetch(
          `https://earthquake.usgs.gov/fdsnws/event/1/query?eventid=${encodeURIComponent(id)}&format=geojson`,
          { signal: controller.signal },
        )
        if (!response.ok) {
          throw new Error('Earthquake event could not be found in USGS records.')
        }
        const feature = await response.json()
        setFetchedEvent(normalizeEarthquakeFeature(feature))
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadSingleEvent()
    return () => controller.abort()
  }, [id, cachedEvent])

  const eventData = cachedEvent || fetchedEvent

  if (loading) {
    return (
      <Card>
        <CardContent>
          <Skeleton variant="text" width="60%" height={40} />
          <Skeleton variant="rectangular" height={180} sx={{ mt: 2 }} />
        </CardContent>
      </Card>
    )
  }

  if (error || !eventData) {
    return (
      <Box>
        <Button component={RouterLink} to="/" startIcon={<ArrowBack />} sx={{ mb: 2 }}>
          Back to Dashboard
        </Button>
        <Alert severity="error">{error || 'Event not found.'}</Alert>
      </Box>
    )
  }

  const saved = isEventSaved(eventData.id)

  return (
    <Box>
      <Button component={RouterLink} to="/" startIcon={<ArrowBack />} sx={{ mb: 2 }}>
        Back to Dashboard
      </Button>

      <Card>
        <CardContent sx={{ p: 3 }}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            spacing={2}
            sx={{ mb: 2 }}
          >
            <Box>
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                <MagnitudeChip magnitude={eventData.magnitude} />
                <Chip label={`Scale: ${eventData.magType}`} size="small" variant="outlined" />
                <Chip label={`Status: ${eventData.status}`} size="small" variant="outlined" />
              </Stack>
              <Typography variant="h1">{eventData.place}</Typography>
            </Box>

            <Stack direction="row" spacing={1.5}>
              <Button
                variant={saved ? 'contained' : 'outlined'}
                color="secondary"
                startIcon={saved ? <Bookmark /> : <BookmarkBorder />}
                onClick={() => toggleSaveEvent(eventData)}
              >
                {saved ? 'Saved' : 'Save Event'}
              </Button>

              {eventData.url && (
                <Button
                  component="a"
                  href={eventData.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlined"
                  endIcon={<OpenInNew />}
                >
                  USGS Page
                </Button>
              )}
            </Stack>
          </Stack>

          <Divider sx={{ my: 2.5 }} />

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Typography variant="caption" color="text.secondary">
                Occurrence Time (Local)
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                {new Date(eventData.time).toLocaleString()}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Typography variant="caption" color="text.secondary">
                Occurrence Time (UTC)
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                {new Date(eventData.time).toUTCString()}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Typography variant="caption" color="text.secondary">
                Hypocenter Depth
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                {eventData.depth.toFixed(2)} km
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Typography variant="caption" color="text.secondary">
                Coordinates (Latitude, Longitude)
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                {eventData.latitude.toFixed(4)}°, {eventData.longitude.toFixed(4)}°
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Typography variant="caption" color="text.secondary">
                Community Felt Reports
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                {eventData.felt !== null ? `${eventData.felt} reports` : 'No reports recorded'}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Typography variant="caption" color="text.secondary">
                Tsunami Flag
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                {eventData.tsunami === 1 ? 'Yes (1)' : 'No (0)'}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  )
}
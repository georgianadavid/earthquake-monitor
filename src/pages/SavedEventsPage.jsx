import { useState } from 'react'
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Grid,
  IconButton,
  Snackbar,
  Alert,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { Delete, OpenInNew, Save } from '@mui/icons-material'
import { Link as RouterLink } from 'react-router'
import { useEarthquakes } from '../context/EarthquakeContext'
import MagnitudeChip from '../components/MagnitudeChip'

function SavedEventCard({ entry, onSaveNote, onRemove }) {
  const [noteInput, setNoteInput] = useState(entry.note || '')

  const handleSubmit = (event) => {
    event.preventDefault()
    onSaveNote(entry.event.id, noteInput)
  }

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
          <MagnitudeChip magnitude={entry.event.magnitude} />
          <Typography variant="caption" color="text.secondary">
            Saved {new Date(entry.savedAt).toLocaleDateString()}
          </Typography>
        </Stack>

        <Typography variant="h6" gutterBottom>
          {entry.event.place}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Depth: {entry.event.depth.toFixed(1)} km | {new Date(entry.event.time).toLocaleString()}
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            size="small"
            multiline
            minRows={2}
            label="Personal observation note"
            placeholder="Add notes about this seismic event..."
            value={noteInput}
            onChange={(event) => setNoteInput(event.target.value)}
          />
          <Button
            type="submit"
            size="small"
            variant="outlined"
            startIcon={<Save />}
            sx={{ mt: 1 }}
            disabled={noteInput.trim() === (entry.note || '')}
          >
            Save note
          </Button>
        </Box>
      </CardContent>

      <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
        <Button
          component={RouterLink}
          to={`/earthquake/${entry.event.id}`}
          size="small"
          endIcon={<OpenInNew fontSize="small" />}
        >
          View details
        </Button>

        <IconButton
          color="error"
          size="small"
          onClick={() => onRemove(entry.event.id)}
          aria-label={`Delete saved event ${entry.event.place}`}
        >
          <Delete />
        </IconButton>
      </CardActions>
    </Card>
  )
}

export default function SavedEventsPage() {
  const { savedEvents, updateEventNote, removeSavedEvent } = useEarthquakes()
  const [feedback, setFeedback] = useState('')

  const handleSaveNote = (id, note) => {
    updateEventNote(id, note)
    setFeedback('Note saved to localStorage.')
  }

  const handleRemove = (id) => {
    removeSavedEvent(id)
    setFeedback('Event removed from saved list.')
  }

  return (
    <Box>
      <Typography variant="h1" gutterBottom>
        Saved Seismic Events
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Bookmarked earthquakes and notes are stored locally in your browser.
      </Typography>

      {savedEvents.length === 0 ? (
        <Card sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" gutterBottom>
            No saved earthquakes yet
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Use the bookmark icon on any earthquake in the dashboard to save it here for quick reference.
          </Typography>
          <Button component={RouterLink} to="/" variant="contained">
            Browse Dashboard
          </Button>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {savedEvents.map((entry) => (
            <Grid key={entry.event.id} size={{ xs: 12, md: 6 }}>
              <SavedEventCard
                entry={entry}
                onSaveNote={handleSaveNote}
                onRemove={handleRemove}
              />
            </Grid>
          ))}
        </Grid>
      )}

      <Snackbar
        open={Boolean(feedback)}
        autoHideDuration={3000}
        onClose={() => setFeedback('')}
      >
        <Alert severity="success" variant="filled" onClose={() => setFeedback('')}>
          {feedback}
        </Alert>
      </Snackbar>
    </Box>
  )
}
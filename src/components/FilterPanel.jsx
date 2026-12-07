import {
  Box,
  Button,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Slider,
  TextField,
  Typography,
} from '@mui/material'
import { RestartAlt } from '@mui/icons-material'
import { useEarthquakes } from '../context/EarthquakeContext'

export default function FilterPanel({ totalCount, filteredCount }) {
  const { filters, updateFilter, resetFilters } = useEarthquakes()

  const handleDepthChange = (event) => {
    const raw = Number(event.target.value)
    if (Number.isNaN(raw)) {
      updateFilter('maxDepth', 700)
      return
    }
    const clamped = Math.max(1, Math.min(1000, raw))
    updateFilter('maxDepth', clamped)
  }

  return (
    <Paper sx={{ p: 2.5, mb: 3 }}>
      <Grid container spacing={2.5} alignItems="center">
        <Grid size={{ xs: 12, sm: 6, md: 2.5 }}>
          <FormControl fullWidth size="small">
            <InputLabel id="feed-range-label">USGS Feed Window</InputLabel>
            <Select
              labelId="feed-range-label"
              label="USGS Feed Window"
              value={filters.feedRange}
              onChange={(event) => updateFilter('feedRange', event.target.value)}
            >
              <MenuItem value="hour">Past Hour</MenuItem>
              <MenuItem value="day">Past 24 Hours</MenuItem>
              <MenuItem value="week">Past 7 Days</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField
            fullWidth
            size="small"
            label="Search location"
            placeholder="e.g. Japan, Alaska, Chile"
            value={filters.searchText}
            onChange={(event) => updateFilter('searchText', event.target.value)}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 2.5 }}>
          <TextField
            fullWidth
            size="small"
            type="date"
            label="Occurred on or after"
            value={filters.dateFrom}
            onChange={(event) => updateFilter('dateFrom', event.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 2 }}>
          <TextField
            fullWidth
            size="small"
            type="number"
            label="Max depth (km)"
            value={filters.maxDepth}
            onChange={handleDepthChange}
            slotProps={{ htmlInput: { min: 1, max: 1000 } }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 2 }}>
          <Box sx={{ px: 1 }}>
            <Typography variant="caption" color="text.secondary" id="min-mag-slider-label">
              Min Magnitude: {filters.minMagnitude.toFixed(1)}
            </Typography>
            <Slider
              aria-labelledby="min-mag-slider-label"
              size="small"
              min={0}
              max={8}
              step={0.5}
              value={filters.minMagnitude}
              onChange={(_, newValue) => updateFilter('minMagnitude', newValue)}
            />
          </Box>
        </Grid>
      </Grid>

      <Box
        sx={{
          mt: 2,
          pt: 1.5,
          borderTop: '1px solid',
          borderColor: 'divider',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 1,
        }}
      >
        <Typography variant="body2" color="text.secondary">
          Showing {filteredCount} of {totalCount} seismic events
        </Typography>

        <Button size="small" startIcon={<RestartAlt />} onClick={resetFilters}>
          Reset filters
        </Button>
      </Box>
    </Paper>
  )
}
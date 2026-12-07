import { useState, useMemo, useEffect } from 'react'
import {
  Button,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  Tooltip,
  Typography,
} from '@mui/material'
import { Bookmark, BookmarkBorder, OpenInNew } from '@mui/icons-material'
import { Link as RouterLink } from 'react-router'
import MagnitudeChip from './MagnitudeChip'
import { useEarthquakes } from '../context/EarthquakeContext'

export default function EarthquakeTable({ events }) {
  const [orderBy, setOrderBy] = useState('time')
  const [order, setOrder] = useState('desc')
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(15)
  const { isEventSaved, toggleSaveEvent } = useEarthquakes()

  useEffect(() => {
    setPage(0)
  }, [events.length])

  const handleSort = (property) => {
    const isAscending = orderBy === property && order === 'asc'
    setOrder(isAscending ? 'desc' : 'asc')
    setOrderBy(property)
    setPage(0)
  }

  const sortedEvents = useMemo(() => {
    return [...events].sort((a, b) => {
      let comparison = 0
      if (orderBy === 'place') {
        comparison = a.place.localeCompare(b.place)
      } else if (orderBy === 'magnitude') {
        comparison = (a.magnitude ?? -1) - (b.magnitude ?? -1)
      } else if (orderBy === 'depth') {
        comparison = a.depth - b.depth
      } else {
        comparison = a.time - b.time
      }
      return order === 'asc' ? comparison : -comparison
    })
  }, [events, orderBy, order])

  const paginatedEvents = useMemo(() => {
    const start = page * rowsPerPage
    return sortedEvents.slice(start, start + rowsPerPage)
  }, [sortedEvents, page, rowsPerPage])

  if (events.length === 0) {
    return (
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6" gutterBottom>
          No earthquakes match your current filters
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Try lowering the minimum magnitude, increasing max depth, or clearing the search text.
        </Typography>
      </Paper>
    )
  }

  return (
    <Paper>
      <TableContainer>
        <Table aria-label="Recent earthquakes table">
          <TableHead>
            <TableRow>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'magnitude'}
                  direction={orderBy === 'magnitude' ? order : 'desc'}
                  onClick={() => handleSort('magnitude')}
                >
                  Magnitude
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'place'}
                  direction={orderBy === 'place' ? order : 'asc'}
                  onClick={() => handleSort('place')}
                >
                  Location
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'depth'}
                  direction={orderBy === 'depth' ? order : 'asc'}
                  onClick={() => handleSort('depth')}
                >
                  Depth (km)
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={orderBy === 'time'}
                  direction={orderBy === 'time' ? order : 'desc'}
                  onClick={() => handleSort('time')}
                >
                  Time (Local)
                </TableSortLabel>
              </TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedEvents.map((eq) => {
              const saved = isEventSaved(eq.id)
              return (
                <TableRow key={eq.id} hover>
                  <TableCell>
                    <MagnitudeChip magnitude={eq.magnitude} />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {eq.place}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {eq.latitude.toFixed(2)}°, {eq.longitude.toFixed(2)}°
                    </Typography>
                  </TableCell>
                  <TableCell>{eq.depth.toFixed(1)} km</TableCell>
                  <TableCell>{new Date(eq.time).toLocaleString()}</TableCell>
                  <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                    <Tooltip title={saved ? 'Remove from saved' : 'Save event'}>
                      <IconButton
                        size="small"
                        color={saved ? 'secondary' : 'default'}
                        onClick={() => toggleSaveEvent(eq)}
                        aria-label={saved ? `Remove ${eq.place} from saved` : `Save ${eq.place}`}
                      >
                        {saved ? <Bookmark /> : <BookmarkBorder />}
                      </IconButton>
                    </Tooltip>
                    <Button
                      component={RouterLink}
                      to={`/earthquake/${eq.id}`}
                      size="small"
                      endIcon={<OpenInNew fontSize="small" />}
                      sx={{ ml: 1 }}
                    >
                      Details
                    </Button>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={sortedEvents.length}
        page={page}
        onPageChange={(_, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(event) => {
          setRowsPerPage(parseInt(event.target.value, 10))
          setPage(0)
        }}
        rowsPerPageOptions={[15, 25, 50]}
      />
    </Paper>
  )
}
import { Chip } from '@mui/material'

export default function MagnitudeChip({ magnitude }) {
  if (magnitude === null || magnitude === undefined) {
    return <Chip label="M n/a" size="small" variant="outlined" />
  }

  let color = 'default'
  if (magnitude >= 6.0) {
    color = 'error'
  } else if (magnitude >= 4.5) {
    color = 'warning'
  } else if (magnitude >= 2.5) {
    color = 'info'
  } else {
    color = 'success'
  }

  return (
    <Chip
      label={`M ${magnitude.toFixed(1)}`}
      color={color}
      size="small"
      sx={{ fontWeight: 600, minWidth: 68 }}
    />
  )
}
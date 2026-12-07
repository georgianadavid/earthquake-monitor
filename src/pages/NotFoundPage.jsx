import { Box, Button, Paper, Typography } from '@mui/material'
import { Home } from '@mui/icons-material'
import { Link as RouterLink } from 'react-router'

export default function NotFoundPage() {
  return (
    <Paper sx={{ p: 5, textAlign: 'center', maxWidth: 520, mx: 'auto', mt: 4 }}>
      <Typography variant="h2" gutterBottom>
        404 — Page Not Found
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        The route you requested does not exist in Earthquake Monitor.
      </Typography>
      <Box>
        <Button component={RouterLink} to="/" variant="contained" startIcon={<Home />}>
          Return to Dashboard
        </Button>
      </Box>
    </Paper>
  )
}
import { AppBar, Badge, Box, Button, Container, Toolbar, Typography } from '@mui/material'
import { Bookmark, Public } from '@mui/icons-material'
import { Link as RouterLink, useLocation } from 'react-router'
import { useEarthquakes } from '../context/EarthquakeContext'

export default function Navbar() {
  const { savedEvents } = useEarthquakes()
  const location = useLocation()

  return (
    <AppBar position="sticky" color="primary" elevation={1}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2 }}>
          <Public sx={{ mr: 0.5 }} />
          <Typography
            variant="h6"
            component={RouterLink}
            to="/"
            sx={{
              flexGrow: 1,
              color: 'inherit',
              textDecoration: 'none',
              fontWeight: 700,
            }}
          >
            Earthquake Monitor
          </Typography>

          <Box component="nav" aria-label="Main navigation" sx={{ display: 'flex', gap: 1 }}>
            <Button
              component={RouterLink}
              to="/"
              color="inherit"
              variant={location.pathname === '/' ? 'outlined' : 'text'}
              sx={{ borderColor: 'rgba(255,255,255,0.5)' }}
            >
              Dashboard
            </Button>

            <Button
              component={RouterLink}
              to="/saved"
              color="inherit"
              variant={location.pathname === '/saved' ? 'outlined' : 'text'}
              sx={{ borderColor: 'rgba(255,255,255,0.5)' }}
              startIcon={
                <Badge badgeContent={savedEvents.length} color="secondary">
                  <Bookmark />
                </Badge>
              }
            >
              Saved
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  )
}
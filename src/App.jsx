import { Container, Box } from '@mui/material'
import { BrowserRouter, Route, Routes } from 'react-router'
import { EarthquakeProvider } from './context/EarthquakeContext'
import Navbar from './components/Navbar'
import DashboardPage from './pages/DashboardPage'
import EventDetailPage from './pages/EventDetailPage'
import SavedEventsPage from './pages/SavedEventsPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <BrowserRouter>
      <EarthquakeProvider>
        <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <Container component="main" maxWidth="lg" sx={{ py: 4, flexGrow: 1 }}>
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/earthquake/:id" element={<EventDetailPage />} />
              <Route path="/saved" element={<SavedEventsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Container>
        </Box>
      </EarthquakeProvider>
    </BrowserRouter>
  )
}
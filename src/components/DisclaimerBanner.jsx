import { Alert, AlertTitle } from '@mui/material'

export default function DisclaimerBanner() {
  return (
    <Alert severity="info" sx={{ mb: 3 }}>
      <AlertTitle>Informational Data Dashboard</AlertTitle>
      This application displays public seismic feed data from the U.S. Geological Survey (USGS) for educational and analytical exploration only. It is not an emergency-warning service; always follow official civil protection authorities during seismic events.
    </Alert>
  )
}
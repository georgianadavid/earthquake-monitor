const FEED_ENDPOINTS = {
  hour: 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_hour.geojson',
  day: 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson',
  week: 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_week.geojson',
}

export function normalizeEarthquakeFeature(feature) {
  const properties = feature?.properties ?? {}
  const coordinates = Array.isArray(feature?.geometry?.coordinates)
    ? feature.geometry.coordinates
    : [0, 0, 0]

  return {
    id: String(feature?.id ?? crypto.randomUUID()),
    title: properties.title || 'Untitled seismic event',
    place: properties.place || 'Unknown location',
    magnitude: typeof properties.mag === 'number' ? properties.mag : null,
    magType: properties.magType || 'n/a',
    time: typeof properties.time === 'number' ? properties.time : Date.now(),
    updated: typeof properties.updated === 'number' ? properties.updated : null,
    depth: typeof coordinates[2] === 'number' ? coordinates[2] : 0,
    longitude: typeof coordinates[0] === 'number' ? coordinates[0] : 0,
    latitude: typeof coordinates[1] === 'number' ? coordinates[1] : 0,
    felt: typeof properties.felt === 'number' ? properties.felt : null,
    tsunami: properties.tsunami === 1 ? 1 : 0,
    status: properties.status || 'automatic',
    url: properties.url || '',
  }
}

export async function fetchEarthquakes(feedRange = 'day', signal) {
  const url = FEED_ENDPOINTS[feedRange] || FEED_ENDPOINTS.day
  const response = await fetch(url, { signal })

  if (!response.ok) {
    throw new Error(`USGS feed request failed (HTTP ${response.status})`)
  }

  const data = await response.json()
  const features = Array.isArray(data?.features) ? data.features : []

  return {
    generatedAt: typeof data?.metadata?.generated === 'number' ? data.metadata.generated : Date.now(),
    feedTitle: data?.metadata?.title || 'USGS Earthquakes',
    events: features.map(normalizeEarthquakeFeature),
  }
}
import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Plan My Admission',
    short_name: 'Plan My Admission',
    start_url: '/',
    display: 'browser',
  }
}

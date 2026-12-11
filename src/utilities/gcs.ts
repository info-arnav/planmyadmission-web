import { Storage } from '@google-cloud/storage'

let client: Storage | null = null

export const getStorage = () => {
  if (!client) {
    client = new Storage({
      projectId: process.env.GCS_PROJECT_ID,
      keyFilename: process.env.GOOGLE_APPLICATION_CREDENTIALS,
    })
  }
  return client
}

export const GCS_BUCKET = process.env.GCS_BUCKET || ''

export async function signedURL(prefix: string, filename: string, ttlSeconds = 3600) {
  const [url] = await getStorage()
    .bucket(GCS_BUCKET)
    .file(`${prefix}/${filename}`)
    .getSignedUrl({ action: 'read', version: 'v4', expires: Date.now() + ttlSeconds * 1000 })
  return url
}

export const signedMediaURL = (filename: string, ttl?: number) => signedURL('media', filename, ttl)

export const serverURL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

export const absoluteURL = (path: string) =>
  `${serverURL}${path.startsWith('/') ? path : `/${path}`}`

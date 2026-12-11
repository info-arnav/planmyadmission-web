export const serviceScopes = ['content:post'] as const

export type ServiceScope = (typeof serviceScopes)[number]

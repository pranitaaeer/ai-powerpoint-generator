
export type PresentationTheme =
  | 'corporate'
  | 'minimal'
  | 'dark'
  | 'elegant'

export interface PresentationRequest {
  topic: string
  slide_count: number
  audience: string
  theme: PresentationTheme
}

export interface ThemeOption {
  id: PresentationTheme
  name: string
  description: string
  background: string
  accent: string
}

export interface EventItem {
  id: string
  title: string
  slug: string
  description: string | null
  event_date: string | null
  cover_url: string | null
  published: boolean
  created_at: string
}

export interface EventMedia {
  id: string
  event_id: string
  url: string
  caption: string | null
  position: number
  created_at: string
}

export interface Comment {
  id: string
  event_id: string
  author_name: string
  body: string
  created_at: string
}

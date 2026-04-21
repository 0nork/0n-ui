export interface ActivityItem {
  id: string
  actor: { name: string; avatar?: string; color?: string }
  action: string
  target?: string
  timestamp: string
  metadata?: Record<string, unknown>
}

export interface ActivityFeedProps {
  items: ActivityItem[]
  maxItems?: number
  title?: string
  className?: string
}

export interface TimelineNode {
  id: string
  label: string
  description?: string
  timestamp?: string
  status: 'pending' | 'active' | 'completed' | 'error'
  icon?: React.ReactNode
}

export interface TimelineProps {
  nodes: TimelineNode[]
  className?: string
}

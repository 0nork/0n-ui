export interface PipelineLog {
  timestamp: string
  message: string
  level: 'info' | 'warn' | 'error' | 'success'
}

export interface PipelineStep {
  id: string
  label: string
  status: 'queued' | 'running' | 'success' | 'error' | 'skipped'
  progress?: number
  logs?: PipelineLog[]
  duration?: string
  detail?: string
}

export interface DeployPipelineProps {
  steps: PipelineStep[]
  title?: string
  onRetry?: (stepId: string) => void
  onAction?: (stepId: string, action: string) => void
  className?: string
}

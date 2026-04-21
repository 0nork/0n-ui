export type StepStatus = 'pending' | 'in_progress' | 'completed' | 'skipped'

export interface ChecklistStep {
  id: string
  label: string
  description?: string
  status: StepStatus
  children?: React.ReactNode
}

export interface ChecklistProps {
  title: string
  steps: ChecklistStep[]
  onStepComplete?: (stepId: string) => void
  onAllComplete?: () => void
  dismissable?: boolean
  onDismiss?: () => void
  className?: string
}

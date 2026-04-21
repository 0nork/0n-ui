export interface WizardStep {
  id: string
  label: string
  description?: string
  icon?: React.ReactNode
  status: 'pending' | 'active' | 'completed' | 'error'
}

export interface StepWizardProps {
  steps: WizardStep[]
  currentStep: number
  onStepClick?: (index: number) => void
  orientation?: 'horizontal' | 'vertical'
  className?: string
}

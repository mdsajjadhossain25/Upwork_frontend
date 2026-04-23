import { Button } from '@/components/ui/button'

interface ConfirmDialogProps {
  title: string
  description: string
  onConfirm: () => void
  confirmLabel?: string
}

export function ConfirmDialog({ title, description, onConfirm, confirmLabel = 'Confirm' }: ConfirmDialogProps) {
  return (
    <Button
      variant="outline"
      onClick={() => {
        const ok = window.confirm(`${title}\n\n${description}`)
        if (ok) {
          onConfirm()
        }
      }}
    >
      {confirmLabel}
    </Button>
  )
}

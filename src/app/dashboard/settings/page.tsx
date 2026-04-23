import { toast } from 'sonner'
import { PageHeader } from '@/components/shared'
import { Button, Card, CardContent, Label, Switch } from '@/components/ui'

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Configure automation boundaries and account preferences." />
      <Card>
        <CardContent className="space-y-6 pt-6">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="auto-apply">Auto apply</Label>
              <p className="text-sm text-muted-foreground">Allow the agent to submit top-rated jobs automatically.</p>
            </div>
            <Switch id="auto-apply" />
          </div>
          <Button
            variant="outline"
            onClick={() => {
              toast.success('Settings saved')
            }}
          >
            Save settings
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

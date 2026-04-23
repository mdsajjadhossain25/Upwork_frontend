import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { LoadingSpinner, PageHeader } from '@/components/shared'
import { Button, Card, CardContent, Input, Label, Switch, Textarea } from '@/components/ui'
import { useProfile, useUpdateProfile } from '@/lib/hooks/useProfile'
import { profileSchema, type ProfileSchema } from '@/lib/validators/profile'

export function ProfilePage() {
  const { data, isLoading } = useProfile()
  const update = useUpdateProfile()

  const { register, handleSubmit, formState, watch, setValue } = useForm<ProfileSchema>({
    resolver: zodResolver(profileSchema),
    values: {
      full_name: data?.full_name ?? '',
      hourly_rate: data?.hourly_rate ?? 60,
      summary: data?.summary ?? data?.profile_summary ?? '',
      skills: data?.skills?.join(', ') ?? '',
      auto_apply_enabled: data?.auto_apply_enabled ?? false,
    },
  })

  if (isLoading) {
    return <LoadingSpinner />
  }

  const autoApplyEnabled = watch('auto_apply_enabled')

  return (
    <div className="space-y-6">
      <PageHeader title="Profile" description="Control the context your AI proposals use." />
      <Card>
        <CardContent className="pt-6">
          <form
            className="space-y-4"
            onSubmit={handleSubmit(async (values) => {
              try {
                await update.mutateAsync({
                  hourly_rate: values.hourly_rate,
                  summary: values.summary,
                  auto_apply_enabled: values.auto_apply_enabled,
                  skills: values.skills
                    .split(',')
                    .map((item) => item.trim())
                    .filter(Boolean),
                })
                toast.success('Profile updated successfully')
              } catch {
                toast.error('Failed to update profile')
              }
            })}
          >
            <input type="hidden" {...register('auto_apply_enabled')} />
            <div className="space-y-2">
              <Label htmlFor="full_name">Full name</Label>
              <Input id="full_name" {...register('full_name')} disabled />
              <p className="text-xs text-muted-foreground">Name is managed from your account settings.</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="hourly_rate">Hourly rate</Label>
              <Input id="hourly_rate" type="number" {...register('hourly_rate', { valueAsNumber: true })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="skills">Skills (comma-separated)</Label>
              <Input id="skills" {...register('skills')} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="summary">Summary</Label>
              <Textarea id="summary" className="min-h-40" {...register('summary')} />
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
              <div>
                <Label htmlFor="auto_apply_enabled">Auto apply</Label>
                <p className="text-xs text-muted-foreground">Allow the agent to auto submit for high-score jobs.</p>
              </div>
              <Switch
                id="auto_apply_enabled"
                checked={autoApplyEnabled}
                onCheckedChange={(checked) => setValue('auto_apply_enabled', checked, { shouldDirty: true })}
              />
            </div>
            {formState.errors.summary && (
              <p className="text-xs text-red-600">{formState.errors.summary.message}</p>
            )}
            <Button disabled={update.isPending} type="submit">
              {update.isPending ? 'Saving...' : 'Save profile'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

import { useState } from 'react'
import { Input, Label } from '@/components/ui'

interface JobFiltersProps {
  onChange: (filters: { min_score?: number }) => void
}

export function JobFilters({ onChange }: JobFiltersProps) {
  const [value, setValue] = useState('')

  return (
    <div className="grid gap-2 rounded-lg border bg-card p-4 md:max-w-xs">
      <Label htmlFor="min_score">Minimum score (%)</Label>
      <Input
        id="min_score"
        value={value}
        type="number"
        min={0}
        max={100}
        onChange={(event) => {
          const next = event.target.value
          setValue(next)
          if (!next) {
            onChange({})
            return
          }
          onChange({ min_score: Number(next) / 100 })
        }}
      />
    </div>
  )
}

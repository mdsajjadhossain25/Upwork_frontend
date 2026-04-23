import { z } from 'zod'

export const profileSchema = z.object({
  full_name: z.string().min(2),
  hourly_rate: z.number().min(1).max(500),
  summary: z.string().min(20),
  skills: z.string().min(2),
  auto_apply_enabled: z.boolean(),
})

export type ProfileSchema = z.infer<typeof profileSchema>

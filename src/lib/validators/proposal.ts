import { z } from 'zod'

export const proposalSchema = z.object({
  text: z.string().min(30, 'Proposal text should be detailed'),
  bid_amount: z.coerce.number().min(1).nullable(),
})

export type ProposalSchema = z.infer<typeof proposalSchema>

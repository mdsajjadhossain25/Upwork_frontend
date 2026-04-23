/// <reference types="vitest" />

import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { JobCard } from '@/components/jobs/JobCard'
import type { Job } from '@/types/job'

const mockJob: Job = {
  id: 'j1',
  upwork_id: 'up-j1',
  title: 'Senior Python Developer',
  description: 'Build a REST API with FastAPI and PostgreSQL.',
  budget_min: 500,
  budget_max: 2000,
  skills: ['Python', 'FastAPI', 'PostgreSQL'],
  match_score: 0.87,
  score_reasons: ['Skills match', 'Rate fits budget'],
  is_applied: false,
  posted_at: new Date().toISOString(),
  created_at: new Date().toISOString(),
}

test('renders job title and score badge', () => {
  render(
    <BrowserRouter>
      <JobCard job={mockJob} />
    </BrowserRouter>,
  )
  expect(screen.getByText('Senior Python Developer')).toBeInTheDocument()
  expect(screen.getByText('87% match')).toBeInTheDocument()
})

test('renders all skills as badges', () => {
  render(
    <BrowserRouter>
      <JobCard job={mockJob} />
    </BrowserRouter>,
  )
  expect(screen.getByText('Python')).toBeInTheDocument()
  expect(screen.getByText('FastAPI')).toBeInTheDocument()
})

import { format, formatDistanceToNow } from 'date-fns'

function toValidDate(value: string | null | undefined) {
  if (!value) {
    return null
  }

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return null
  }

  return date
}

export function formatCurrency(value: number | null | undefined) {
  if (typeof value !== 'number') {
    return 'N/A'
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatScore(score: number) {
  return `${Math.round(score * 100)}%`
}

export function formatRelativeDate(dateIso: string | null | undefined) {
  const date = toValidDate(dateIso)
  if (!date) {
    return 'unknown date'
  }

  return formatDistanceToNow(date, { addSuffix: true })
}

export function formatDate(dateIso: string | null | undefined) {
  const date = toValidDate(dateIso)
  if (!date) {
    return 'N/A'
  }

  return format(date, 'MMM d, yyyy')
}

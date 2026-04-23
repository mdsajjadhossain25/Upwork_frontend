export interface ApiMeta {
  request_id: string
  timestamp: string
}

export interface ApiResponse<T> {
  data: T
  meta: ApiMeta
  errors: string[]
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  meta: ApiMeta & {
    total: number
    page: number
    per_page: number
  }
}

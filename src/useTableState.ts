import { useState } from 'react'

type TableStateOptions = {
  pageSize?: number
}

export function useTableState<T>(rows: T[], { pageSize = 5 }: TableStateOptions = {}) {
  const [page, setPage] = useState(1)

  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize))
  const start = (page - 1) * pageSize
  const pageRows = rows.slice(start, start + pageSize)

  const goToPage = (next: number) => setPage(Math.min(Math.max(1, next), pageCount))

  return {
    page,
    pageCount,
    pageRows,
    total: rows.length,
    goToPage,
    nextPage: () => goToPage(page + 1),
    prevPage: () => goToPage(page - 1),
  }
}

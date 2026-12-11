import type { ReactNode } from 'react'
import { STATUS_LABELS, type Order } from './orders'

export type Column<T> = {
  key: keyof T & string
  header: string
  align?: 'left' | 'right'
  render?: (row: T) => ReactNode
}

const currency = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'EUR' })
const date = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' })

export const orderColumns: Column<Order>[] = [
  { key: 'id', header: 'Order' },
  { key: 'customer', header: 'Customer' },
  { key: 'status', header: 'Status', render: (order) => STATUS_LABELS[order.status] },
  { key: 'total', header: 'Total', align: 'right', render: (order) => currency.format(order.total) },
  { key: 'createdAt', header: 'Created', render: (order) => date.format(new Date(order.createdAt)) },
]

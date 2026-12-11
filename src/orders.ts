export type OrderStatus = 'pending' | 'paid' | 'shipped' | 'cancelled' | 'refunded'

export type Order = {
  id: string
  customer: string
  status: OrderStatus
  total: number
  createdAt: string
}

export const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'Pending',
  paid: 'Paid',
  shipped: 'Shipped',
  cancelled: 'Cancelled',
  refunded: 'Refunded',
}

export const orders: Order[] = [
  { id: 'ORD-1001', customer: 'Lucía Martín', status: 'paid', total: 120, createdAt: '2026-09-02T09:15:00Z' },
  { id: 'ORD-1002', customer: 'Tom Becker', status: 'shipped', total: 89.9, createdAt: '2026-09-03T14:40:00Z' },
  { id: 'ORD-1003', customer: 'Aisha Khan', status: 'pending', total: 1049, createdAt: '2026-09-05T08:05:00Z' },
  { id: 'ORD-1004', customer: 'Marco Rossi', status: 'cancelled', total: 15.5, createdAt: '2026-09-06T17:22:00Z' },
  { id: 'ORD-1005', customer: 'Emma Dubois', status: 'paid', total: 230.75, createdAt: '2026-09-08T11:00:00Z' },
  { id: 'ORD-1006', customer: 'Noah Smith', status: 'refunded', total: 64, createdAt: '2026-09-10T10:30:00Z' },
  { id: 'ORD-1007', customer: 'Sofía García', status: 'shipped', total: 9.99, createdAt: '2026-09-11T19:45:00Z' },
  { id: 'ORD-1008', customer: 'Liam O’Brien', status: 'pending', total: 310, createdAt: '2026-09-13T07:50:00Z' },
  { id: 'ORD-1009', customer: 'Yuki Tanaka', status: 'paid', total: 75.2, createdAt: '2026-09-15T13:10:00Z' },
  { id: 'ORD-1010', customer: 'Ben Carter', status: 'shipped', total: 2150, createdAt: '2026-09-18T16:00:00Z' },
  { id: 'ORD-1011', customer: 'Ana Pereira', status: 'paid', total: 42, createdAt: '2026-09-20T09:35:00Z' },
  { id: 'ORD-1012', customer: 'David Cohen', status: 'pending', total: 198.4, createdAt: '2026-09-22T12:20:00Z' },
]

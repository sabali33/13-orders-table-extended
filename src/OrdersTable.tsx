import { useState } from 'react'
import { orderColumns } from './columns'
import { STATUS_LABELS, type Order, type OrderStatus } from './orders'
import { useTableState } from './useTableState'

type OrdersTableProps = {
  orders: Order[]
  pageSize?: number
}

export function OrdersTable({ orders, pageSize = 5 }: OrdersTableProps) {
  const [status, setStatus] = useState<OrderStatus | 'all'>('all')
  const filteredOrders = status === 'all' ? orders : orders.filter((order) => order.status === status)
  const { pageRows, page, pageCount, total, goToPage, nextPage, prevPage } = useTableState(filteredOrders, { pageSize })

  const handleStatusChange = (nextStatus: OrderStatus | 'all') => {
    setStatus(nextStatus)
    goToPage(1)
  }

  return (
    <section className="orders">
      <label>
        Filter by status
        <select
          value={status}
          onChange={(event) => handleStatusChange(event.target.value as OrderStatus | 'all')}
        >
          <option value="all">All statuses</option>
          {Object.entries(STATUS_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <div className="orders-table-wrap">
        <table aria-label="Orders">
          <thead>
            <tr>
                {orderColumns.map((column) => (
                <th key={column.key} scope="col" style={{ textAlign: column.align ?? 'left' }}>
                  {column.header}
                </th>
                ))}
            </tr>
          </thead>
          <tbody>
            {pageRows.length === 0 ? (
              <tr>
                <td colSpan={orderColumns.length}>No orders found</td>
              </tr>
            ) : (
              pageRows.map((order) => (
                <tr key={order.id}>
                  {orderColumns.map((column) => (
                    <td key={column.key} style={{ textAlign: column.align ?? 'left' }}>
                      {column.render ? column.render(order) : String(order[column.key])}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <nav aria-label="Pagination" className="orders-pagination">
        <button type="button" onClick={prevPage} disabled={page === 1}>
          Previous
        </button>
        <span>
          Page {page} of {pageCount} · {total} {total === 1 ? 'order' : 'orders'}
        </span>
        <button type="button" onClick={nextPage} disabled={page === pageCount}>
          Next
        </button>
      </nav>
    </section>
  )
}

import { orderColumns } from './columns'
import type { Order } from './orders'
import { useTableState } from './useTableState'

type OrdersTableProps = {
  orders: Order[]
  pageSize?: number
}

export function OrdersTable({ orders, pageSize = 5 }: OrdersTableProps) {
  const { pageRows, page, pageCount, total, nextPage, prevPage } = useTableState(orders, { pageSize })

  return (
    <section className="orders">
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

      <nav aria-label="Pagination" className="orders-pagination">
        <button type="button" onClick={prevPage} disabled={page === 1}>
          Previous
        </button>
        <span>
          Page {page} of {pageCount} · {total} orders
        </span>
        <button type="button" onClick={nextPage} disabled={page === pageCount}>
          Next
        </button>
      </nav>
    </section>
  )
}

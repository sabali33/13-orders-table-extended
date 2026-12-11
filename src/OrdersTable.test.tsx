import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { OrdersTable } from './OrdersTable'
import { orders } from './orders'

function bodyRows() {
  const [, body] = within(screen.getByRole('table', { name: 'Orders' })).getAllByRole('rowgroup')
  return within(body).getAllByRole('row')
}

function firstCells() {
  return bodyRows().map((row) => within(row).getAllByRole('cell')[0].textContent)
}

describe('OrdersTable', () => {
  it('renders a header for every column', () => {
    render(<OrdersTable orders={orders} />)

    const headers = screen.getAllByRole('columnheader').map((th) => th.textContent)
    expect(headers).toEqual(['Order', 'Customer', 'Status', 'Total', 'Created'])
  })

  it('formats status, total and date', () => {
    render(<OrdersTable orders={orders} />)

    const cells = within(bodyRows()[2]).getAllByRole('cell').map((td) => td.textContent)
    expect(cells).toEqual(['ORD-1003', 'Aisha Khan', 'Pending', '€1,049.00', '05/09/2026'])
  })

  it('shows the first page and lets the user move between pages', async () => {
    const user = userEvent.setup()
    render(<OrdersTable orders={orders} />)

    expect(firstCells()).toEqual(['ORD-1001', 'ORD-1002', 'ORD-1003', 'ORD-1004', 'ORD-1005'])
    expect(screen.getByText('Page 1 of 3 · 12 orders')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Previous' }).hasAttribute('disabled')).toBe(true)

    await user.click(screen.getByRole('button', { name: 'Next' }))
    await user.click(screen.getByRole('button', { name: 'Next' }))

    expect(firstCells()).toEqual(['ORD-1011', 'ORD-1012'])
    expect(screen.getByText('Page 3 of 3 · 12 orders')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Next' }).hasAttribute('disabled')).toBe(true)

    await user.click(screen.getByRole('button', { name: 'Previous' }))
    expect(firstCells()).toEqual(['ORD-1006', 'ORD-1007', 'ORD-1008', 'ORD-1009', 'ORD-1010'])
  })

  it('shows an empty state when there are no orders', () => {
    render(<OrdersTable orders={[]} />)

    expect(screen.getByText('No orders found')).toBeTruthy()
    expect(screen.getByText('Page 1 of 1 · 0 orders')).toBeTruthy()
  })

  it('filters orders by status and updates the count', async () => {
    const user = userEvent.setup()
    render(<OrdersTable orders={orders} />)

    await user.selectOptions(screen.getByRole('combobox', { name: 'Filter by status' }), 'shipped')

    expect(firstCells()).toEqual(['ORD-1002', 'ORD-1007', 'ORD-1010'])
    expect(screen.getByText('Page 1 of 1 · 3 orders')).toBeTruthy()
  })

  it('returns to the first page when the status filter changes', async () => {
    const user = userEvent.setup()
    const manyPaidOrders = Array.from({ length: 7 }, (_, index) => ({
      ...orders[0],
      id: `ORD-PAID-${index + 1}`,
    }))
    const tableOrders = [...manyPaidOrders, { ...orders[2], id: 'ORD-PENDING-1' }]
    render(<OrdersTable orders={tableOrders} pageSize={5} />)

    await user.selectOptions(screen.getByRole('combobox', { name: 'Filter by status' }), 'paid')
    await user.click(screen.getByRole('button', { name: 'Next' }))
    expect(screen.getByText('Page 2 of 2 · 7 orders')).toBeTruthy()

    await user.selectOptions(screen.getByRole('combobox', { name: 'Filter by status' }), 'pending')

    expect(firstCells()).toEqual(['ORD-PENDING-1'])
    expect(screen.getByText('Page 1 of 1 · 1 order')).toBeTruthy()
  })

  it('shows the empty state when the selected status has no matching orders', async () => {
    const user = userEvent.setup()
    render(<OrdersTable orders={[orders[0]]} />)

    await user.selectOptions(screen.getByRole('combobox', { name: 'Filter by status' }), 'refunded')

    expect(screen.getByText('No orders found')).toBeTruthy()
    expect(screen.getByText('Page 1 of 1 · 0 orders')).toBeTruthy()
  })
})

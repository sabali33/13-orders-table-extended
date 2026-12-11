import { OrdersTable } from './OrdersTable'
import { orders } from './orders'

export function App() {
  return (
    <main>
      <h1>Orders</h1>
      <OrdersTable orders={orders} />
    </main>
  )
}

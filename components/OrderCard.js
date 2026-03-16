export default function OrderCard({ order }) {

  return (

    <div className="border p-4 rounded shadow mb-4">

      <h3 className="font-semibold">
        Order ID: {order.id}
      </h3>

      <p>Status: {order.status}</p>

      <p>Total: ${order.total}</p>

    </div>

  )
}
export default function Orders() {

  const orders = [
    { id: "#2345", status: "Delivered", total: 115 },
    { id: "#2346", status: "Shipping", total: 89 }
  ]

  return (

    <div>

      <h1 className="text-3xl font-bold mb-6">
        Order History
      </h1>

      <div className="space-y-4">

        {orders.map((order, index) => (

          <div
            key={index}
            className="bg-white shadow p-5 rounded-xl flex justify-between"
          >

            <div>
              <p className="font-semibold">
                Order {order.id}
              </p>

              <p className="text-gray-500">
                Status: {order.status}
              </p>
            </div>

            <p className="font-bold">
              ${order.total}
            </p>

          </div>

        ))}

      </div>

    </div>

  )
}
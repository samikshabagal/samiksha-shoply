export default function Cart() {

  const cart = [
    { name: "Summer Dress", price: 49 },
    { name: "Casual Shirt", price: 29 }
  ]

  return (

    <div>

      <h1 className="text-3xl font-bold mb-6">
        Shopping Cart 🛒
      </h1>

      <div className="bg-white p-6 rounded-xl shadow">

        {cart.map((item, index) => (

          <div
            key={index}
            className="flex justify-between border-b py-4"
          >

            <p>{item.name}</p>

            <p className="font-semibold">
              ${item.price}
            </p>

          </div>

        ))}

        <button className="mt-6 bg-teal-500 text-white px-6 py-2 rounded">
          Proceed to Checkout
        </button>

      </div>

    </div>

  )
}
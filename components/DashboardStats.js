export default function DashboardStats() {

  const stats = [
    { title: "Orders", value: 12 },
    { title: "Wishlist", value: 8 },
    { title: "Cart Items", value: 3 },
    { title: "Favorites", value: 5 }
  ]

  return (

    <div className="grid grid-cols-4 gap-6 mb-8">

      {stats.map((item, index) => (

        <div
          key={index}
          className="bg-white p-6 rounded shadow"
        >

          <h3 className="text-lg">{item.title}</h3>

          <p className="text-2xl font-bold">
            {item.value}
          </p>

        </div>

      ))}

    </div>

  )
}
import Sidebar from "@/components/Sidebar"
import Navbar from "@/components/Navbar"
import ProductCard from "@/components/ProductCard"

export default function Dashboard() {

  const products = [
    {
      name: "Floral Summer Dress",
      price: 49,
      image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03"
    },
    {
      name: "Casual Beach Shirt",
      price: 29,
      image: "https://images.unsplash.com/photo-1520975954732-35dd22299614"
    },
    {
      name: "Denim Shorts",
      price: 35,
      image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
    },
    {
      name: "Summer T-Shirt",
      price: 25,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
    }
  ]

  return (

    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8">

          <h1 className="text-3xl font-bold mb-6">
            Summer Collection ☀️
          </h1>

          <div className="grid grid-cols-4 gap-6">

            {products.map((product, index) => (
              <ProductCard
                key={index}
                product={product}
              />
            ))}

          </div>

        </div>

      </div>

    </div>

  )
}
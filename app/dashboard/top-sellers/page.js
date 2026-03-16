import ProductCard from "@/components/ProductCard"

export default function TopSellers() {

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
    }
  ]

  return (

    <div>

      <h1 className="text-3xl font-bold mb-6">
        Top Sellers 🔥
      </h1>

      <div className="grid grid-cols-3 gap-6">

        {products.map((product, index) => (
          <ProductCard key={index} product={product}/>
        ))}

      </div>

    </div>

  )
}
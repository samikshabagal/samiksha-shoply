import ProductCard from "@/components/ProductCard"

export default function Wishlist() {

  const wishlist = [
    {
      name: "Floral Summer Dress",
      price: 49,
      image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03"
    },
    {
      name: "Beach Shirt",
      price: 29,
      image: "https://images.unsplash.com/photo-1520975954732-35dd22299614"
    }
  ]

  return (

    <div>

      <h1 className="text-3xl font-bold mb-6">
        My Wishlist ❤️
      </h1>

      <div className="grid grid-cols-3 gap-6">

        {wishlist.map((item, index) => (
          <ProductCard key={index} product={item}/>
        ))}

      </div>

    </div>

  )
}
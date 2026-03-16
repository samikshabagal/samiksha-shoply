export default function ProductCard({ product }) {

  return (

    <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-4">

      <img
        src={product.image}
        className="h-48 w-full object-cover rounded"
      />

      <h3 className="mt-3 font-semibold">
        {product.name}
      </h3>

      <p className="text-teal-600 font-bold">
        ${product.price}
      </p>

      <button className="mt-3 bg-teal-500 text-white px-4 py-2 rounded hover:bg-teal-600">
        Add to Cart
      </button>

    </div>

  )
}
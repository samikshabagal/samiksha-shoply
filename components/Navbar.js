export default function Navbar() {
  return (

    <div className="flex justify-between items-center bg-white p-4 shadow">

      <input
        type="text"
        placeholder="Search summer clothes..."
        className="border rounded-lg px-4 py-2 w-1/3"
      />

      <div className="flex items-center gap-4">

        <span className="text-gray-500">
          Welcome, Sarah
        </span>

        <div className="w-10 h-10 bg-teal-500 text-white flex items-center justify-center rounded-full">
          S
        </div>

      </div>

    </div>

  )
}
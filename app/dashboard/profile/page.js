export default function Profile() {
  return (
    <div>

      <h1 className="text-3xl font-bold mb-6">
        My Profile
      </h1>

      <div className="bg-white shadow rounded-xl p-6 max-w-xl">

        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-teal-500 text-white flex items-center justify-center rounded-full text-xl">
            S
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              Sarah Johnson
            </h2>
            <p className="text-gray-500">
              sarah@email.com
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <p><b>Phone:</b> +1 123 456 789</p>
          <p><b>Address:</b> New York, USA</p>
          <p><b>Member Since:</b> 2024</p>
        </div>

        <button className="mt-6 bg-teal-500 text-white px-4 py-2 rounded">
          Edit Profile
        </button>

      </div>

    </div>
  )
}
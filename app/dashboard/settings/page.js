export default function Settings() {

  return (

    <div>

      <h1 className="text-3xl font-bold mb-6">
        Settings ⚙️
      </h1>

      <div className="bg-white p-6 rounded-xl shadow max-w-xl">

        <div className="space-y-4">

          <button className="w-full border p-3 rounded hover:bg-gray-50">
            Change Password
          </button>

          <button className="w-full border p-3 rounded hover:bg-gray-50">
            Update Email
          </button>

          <button className="w-full border p-3 rounded hover:bg-gray-50">
            Manage Notifications
          </button>

          <button className="w-full bg-red-500 text-white p-3 rounded">
            Logout
          </button>

        </div>

      </div>

    </div>

  )
}
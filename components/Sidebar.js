"use client"
import Link from "next/link"

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-teal-600 text-white p-6">

      <h2 className="text-2xl font-bold mb-10">
        SummerShop ☀️
      </h2>

      <ul className="space-y-6">

        <li>
          <Link href="/dashboard" className="hover:text-yellow-300">
            Dashboard
          </Link>
        </li>

        <li>
          <Link href="/dashboard/profile" className="hover:text-yellow-300">
            Profile
          </Link>
        </li>

        <li>
          <Link href="/dashboard/orders" className="hover:text-yellow-300">
            Orders
          </Link>
        </li>

        <li>
          <Link href="/dashboard/wishlist" className="hover:text-yellow-300">
            Wishlist
          </Link>
        </li>

        <li>
          <Link href="/dashboard/cart" className="hover:text-yellow-300">
            Cart
          </Link>
        </li>

        <li>
          <Link href="/dashboard/top-sellers" className="hover:text-yellow-300">
            Top Sellers
          </Link>
        </li>

        <li>
          <Link href="/dashboard/settings" className="hover:text-yellow-300">
            Settings
          </Link>
        </li>

      </ul>
    </div>
  )
}
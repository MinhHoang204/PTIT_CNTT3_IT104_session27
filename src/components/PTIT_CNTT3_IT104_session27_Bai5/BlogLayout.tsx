import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function BlogLayout() {
  return (
    <div>
      <aside className="w-60 bg-gradient-to-b from-blue-600 to-purple-600 text-white p-4 flex flex-col">
        <h1 className="text-2xl font-bold mb-6">My Blog</h1>
        <nav className="flex flex-col space-y-2">
          <Link
            to="/blog/posts"
            className="px-3 py-2 rounded hover:bg-blue-700 transition"
          >
            Posts
          </Link>
        </nav>
        <div className="mt-auto text-sm text-gray-200">2025 My Blog</div>
      </aside>

      <main className="flex-1 bg-gray-100 p-6">
        <Outlet />
      </main>
    </div>
  )
}

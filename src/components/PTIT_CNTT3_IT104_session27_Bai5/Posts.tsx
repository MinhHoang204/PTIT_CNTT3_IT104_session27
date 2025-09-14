import React from 'react'
import { Link } from "react-router-dom";
import {posts} from './post'

export default function Posts() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Danh sách bài viết</h2>
      <div className="space-y-4">
        {posts.map((post:any) => (
          <div
            key={post.id}
            className="border rounded-md p-4 shadow-sm bg-white"
          >
            <Link
              to={`/blog/posts/${post.id}`}
              className="text-lg font-semibold text-blue-600 hover:underline"
            >
              {post.title}
            </Link>
            <p className="text-gray-600">{post.excerpt}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

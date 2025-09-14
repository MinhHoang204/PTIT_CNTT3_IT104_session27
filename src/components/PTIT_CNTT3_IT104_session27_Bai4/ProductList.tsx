import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';
import { products } from "./products";

export default function ProductList() {
      const [searchParams, setSearchParams] = useSearchParams();
      const searchQuery = searchParams.get("search") || "";

      const [keyword, setKeyword] = useState(searchQuery);

      useEffect(() => {
        setKeyword(searchQuery);
      }, [searchQuery]);

      const handleSearch = () => {
        if (keyword.trim()) {
           setSearchParams({ search: keyword.trim() });
        } else {
           setSearchParams({}); 
        }
      };
  return (
    <div>
      <h1>Danh sách sản phẩm</h1>

      <div className="flex space-x-2 mb-4">
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Nhập từ khóa tìm kiếm..."
        />
        <button onClick={handleSearch}>
          Search
        </button>
      </div>

      <ul className="space-y-3">
        {products.map((p) => (
          <li key={p.id}>
            <h2 className="font-semibold">{p.name}</h2>
            <p className="text-gray-600">{p.description}</p>
            <p className="text-red-500 font-bold">
              {p.price.toLocaleString()}₫
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}

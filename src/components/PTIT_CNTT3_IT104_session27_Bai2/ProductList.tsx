import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const data = [
    {
        id: 1,
        name: "Laptop",
        price: 5000,
    },
    {
        id: 2,
        name: "phone",
        price: 10000,
    },
    {
        id: 3,
        name: "headphone",
        price: 20000,
    }
]

export default function ProductList() {
    const [product, setProducts]= useState(data);
    const navigate = useNavigate();
    const handleClick=(id:number)=>{
        navigate(`/products/${id}`);
    }
  return (
    <div>
        <h1>Danh sách sản phẩm</h1>
        <div style={{display: "flex", padding: "20px"}}>
            {product.map((item, index)=>{
                return (
                    <div style={{margin: "20px"}} key={index}>
                      <p>Tên sản phẩm: {item.name}</p>
                      <p>Giá sản phẩm: {item.price}</p>
                      <button onClick={()=>handleClick(item.id)}>Xem chi tiết</button>
                    </div>
                )
            })}
        </div>
    </div>
  )
}

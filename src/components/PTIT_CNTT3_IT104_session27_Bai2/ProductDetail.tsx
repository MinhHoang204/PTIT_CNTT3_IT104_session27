import React from 'react'
import { useParams } from 'react-router-dom';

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
];

export default function ProductDetail() {
    const params = useParams();
    console.log(params);
    const result = data.filter((item:any ,index:any)=>{
        return item.id == params.id
    })
    console.log(result);
    
  return (
    <div>
        <h1>Trang chi tiết sản phẩm</h1>
        <div>
            <p>Tên sản phẩm: {result[0].name}</p>
            <p>Giá sản phẩm: {result[0].price}</p>
        </div>
    </div>
  )
}

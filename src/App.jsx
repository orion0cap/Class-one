import React from 'react'
import Product from './Component/Product'


export default function App() {
  return (
    <>
   <div>
    <h1 className='text-5xl text-blue-800 font-bold'>Product Details</h1>
    <Product Name="Samsung" Description="Galaxy Z Flip 7" Price={199.99} image="https://res.cloudinary.com/ddko730wt/image/upload/v1755779501/Z_flip_ef2bkr.jpg"/>
     <Product Name="Iphone" Description="16 Pro Max" Price={139.99} image="https://res.cloudinary.com/ddko730wt/image/upload/v1755779591/hongdae_guy_xytso8.jpg" />
      <Product Name="Device" Description="Wisdom Lappy" Price={9.99} image="https://res.cloudinary.com/ddko730wt/image/upload/v1755781746/device_r1hedy.jpg" />
       <Product Name="Lambo" Description="Urus" Price={1999.99} image="https://res.cloudinary.com/ddko730wt/image/upload/v1755779726/urus_zcaxgv.jpg" />
   </div>
    </>
  )
}




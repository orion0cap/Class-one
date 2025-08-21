import React from 'react'

function Product({Name,Description,Price,image}) {
  return (
    <div className='flex flex-col justify-between border-[#0f0f0f0] border-2 w-[500px] p-4 m-2'>
      <img src={image} className="w-[250px] h-[250px]" alt=""/>
      Name: {Name} <br />
      Description: {Description} <br />
      Price: ${Price} <br />
        </div>
  )
}

export default Product

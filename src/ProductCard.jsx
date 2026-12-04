import React from 'react'

const ProductCard = ({data, id,del}) => {
    
    
  return (
    // <div className='flex gap-2.5 flex-wrap'>

   
    <div className='flex flex-col justify-between p-2 border-2 gap-2 rounded flex-wrap'>
        <img className='w-40 h-40' src={data.image} alt="" />
        <div>
            <h1 className='w-35 text-[10px]'>{data.title}</h1>
            <h1 className='text-green-950 text-semibold'>{data.price}</h1>
        </div>
        <button onClick={()=>del(id)}  className='rounded p-1 border-0 bg-red-900 text-white cursor-pointer'>Delete</button>
    </div>
    // </div>
  )
}

export default ProductCard

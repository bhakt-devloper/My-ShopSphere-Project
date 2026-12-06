import React from 'react'

const ProductCard = ({data, id,del}) => {
  return (
    <div className='flex flex-col justify-between p-2 gap-1 rounded bg-white'>
        <img className='w-60 h-60' src={data.image} alt="" />
            <h1 className='w-50 text-[15px] m-0'>{data.title}</h1>
            <h1 className='text-green-950 text-semibold text-[20px]'>${data.price}</h1>
        <button onClick={()=>del(id)}  className='rounded p-2 border-0 bg-red-900 text-white cursor-pointer text-2xl'>Delete</button>
    </div>
  )
}

export default ProductCard

import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
const App = () => {
  let [productdata,setproductdata] = useState([]);
  let [loaded, setloaded] = useState(false)
  let product = fetch("https://fakestoreapi.com/products")
  let getdata =async ()=>{
    let get = await product;
    let data =await get.json()
    setloaded(true)
    setproductdata(data) 
  }
  let del = (id) =>{
    let get=productdata.filter((val)=>{
      return val.id !== id;
    });
    setproductdata(get);
  };
  if(!loaded){
    getdata()
  }
  return (
      <>
        <h1 className='bg-blue-950 px-5 py-1 text-white mb-1'>Product</h1>
        <div className='flex justify-center flex-wrap gap-2.5'>
        {
          productdata.map((val)=>{
            return <ProductCard del={del} data={val} id={val.id}/>;
          })
        }
      </div>
      </>
  )
}

export default App

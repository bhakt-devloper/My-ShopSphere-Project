import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
const App = () => {
  let [productdata, setproductdata] = useState([]);
  let [loaded, setloaded] = useState(false)
  
  let getdata = async () => {
    
    try {
      let product = await fetch("https://fakestoreapi.com/products")
      let data = await product.json()
      setloaded(true)
      setproductdata(data)
    }
    catch (error) {
      console.log(error);
    }
  }
  let del = (id) => {
    let get = productdata.filter((val) => {
      return val.id !== id;
    });
    setproductdata(get);
  };
  if (!loaded) {
    getdata()
  }
  return (
    <>
      <h1 className='bg-white px-5 py-4 text-black text-3xl font-semibold'>PRODUCT</h1>
      <div className='flex justify-center flex-wrap gap-10    font-sans py-10'>
        {
          productdata.map((val) => {
            return <ProductCard del={del} data={val} id={val.id} />;
          })
        }
      </div>
    </>
  )
}

export default App

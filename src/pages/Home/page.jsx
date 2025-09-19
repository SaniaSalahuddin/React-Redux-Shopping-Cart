import React, { useEffect, useState } from 'react'
import ProductTile from '../../component/ProductTile';
import { Circles } from 'react-loader-spinner'

import './style.css'
const Home = () => {
    const[loading,setLoading]=useState(false);
    const[products,setProducts]=useState([]);
   const FetchListProducts=async()=>{
    try{
        setLoading(true);
        const response= await fetch("https://fakestoreapi.com/products");
        const data=await response.json();
        console.log(data);
        if(data && data.length>0){
 setProducts(data);
        }
        setLoading(false);
       

    }
    catch(e)
    {
        console.log(e);
        setLoading(false);
    }
    

   }
    useEffect(()=>{
        FetchListProducts();

    },[])
  return (
    <>
    {loading?<div className='min-h-screen w-full flex justify-center items-center'>
        <Circles height={'120px'} width={'120px'} color='rgb(127,29,29)' visible={true}/>
    </div>:<div className='min-h-[80vh] grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-6xl mx-auto mt-[80px] p-3 gap-10'>
        {(products && products.length>0) ?products.map((productItem, index)=><ProductTile key={index} productItem={productItem}/>)
:null}    </div>}
    <div>
      
    </div>
    </>
  )
}

export default Home

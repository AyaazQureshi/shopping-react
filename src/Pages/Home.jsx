import React, { useEffect, useState } from 'react'
import Spinner from '../components/Spinner';
import Product from '../components/Product'

const Home = () => {
    const API_URL = "https://fakestoreapi.com/products";
    const [loading,setLoading] = useState(false);
    const [posts,setPosts] = useState([]);

  async function fetchProductData() {
    setLoading(true);
    try{
      const response  = await fetch(API_URL);
      const data =  await response.json();
      console.log(data)
      setPosts(data);
    }catch(e){
      console.log(e);
      setPosts([]);
    }
    setLoading(false);
  }

  useEffect(()=>{
    fetchProductData();
  },[])

  return (
    <div>
      {
        loading?<Spinner/>:
        posts.length>0 ?
         (<div className=' flex flex-wrap mx-auto ml-[8rem] mr-[8rem] gap-y-7 mt-[4rem]'>
          
          {
            posts.map((post)=>(
              <Product key={post.id} post={post}/>
            ))
          }
          
           </div>): <div className='flex justify-center items-center '>No data found</div>
      }
    </div>
  )
}

export default Home
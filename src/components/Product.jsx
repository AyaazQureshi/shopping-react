import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import {toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { add, remove } from '../redux/Slices/CartSlice';


const Product = ({post}) => {

  const {cart} = useSelector((state)=>state);

  const dispatch = useDispatch();

  const AddToCart = ()=>{
    dispatch(add(post));
    toast.success("Item Added");
  }

    const removeFromCart = ()=>{
    dispatch(remove(post.id));
    toast.error("Item Removed");
  }

  const desc = `${post.description.substring(0,65)}${"..."}`;
  const heading = `${post.title.substring(0,20)}${"..."}`

  return (
    <div className=' w-64 h-96 max-h-[800px] mx-auto border-2 p-4 rounded-lg shadow-md flex flex-col gap-3 hover:scale-110 transition-all  duration-300 ease-in rounded-xl  '>
      <div className='flex justify-center font-bold text-xl'>
        <p>{heading}</p>
      </div>
      <div className='mx-auto mt-2 text-neutral-400'>
        <p>{desc}</p>
      </div>
      <div className='h-40 w-full flex justify-center items-center overflow-hidden object-contain mx-auto'>
        <img className=' h-full object-contain ' src={post.image} alt=""/>
        </div>

      <div className='flex gap-2 mt-2 '>
        <div className='font-semibold text-green-500 mr-1 mt-2 '>
        <p>${post.price}</p>
      </div>
      
  <div className='text-sm rounded-full  mt-2 border-2 border-black  overflow-hidden text-center text-nowrap'>
          {
            cart.some((p)=>p.id===post.id) ?
          (<button className='px-9 py-1   hover:bg-gray-700 hover:text-white transition-all  duration-300 ease-in' onClick={removeFromCart}>
                <p className='text-center'>Remove Item</p>
              </button>) :
              (<button  className='px-3 py-1  hover:bg-gray-700 hover:text-white transition-all  duration-300 ease-in' onClick={AddToCart}>
               <p className='px-9 text-center'> Add to Cart</p>
              </button>) 
       }
  </div>
      
       
    </div>
      </div>
  );
};

export default Product
 
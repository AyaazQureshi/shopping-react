import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem'


const Cart = () => {

  const {cart} = useSelector((state)=>state);
  const [totalAmount,setTotalAmount] = useState(0);

  useEffect(()=>{
    setTotalAmount( cart.reduce((acc,curr)=>acc+curr.price,0));
  },[cart])

  return (
    <div>
      {
        cart.length>0?
        (<div className='flex  mx-auto'>
          <div className='flex flex-col ml-[16rem]'>
            {
              cart.map((item,index)=>{
                return <CartItem key={item.id} item={item} itemIndex={index}/>
              })
            }
          </div>

            <div className='flex flex-col justify-evenly ml-[15rem]'>
              <div className='mt-10'>
              <div className='font-bold text-green-500'>Your Cart</div>
              <div className='text-green-500 font-bold text-3xl'>Summary</div>
              <p className='mt-2'>
                <span className='font-semibold'>Total Items: {cart.length}</span>
              </p>
            </div>

            <div className='space-y-2'>
              <p className='font-bold'>Total Amount:${totalAmount}</p>
              <button className='bg-green-600 text-white px-9 py-2 rounded-md font-bold'>CheckOut Now</button>
            </div>
            </div>

        </div>):
        (<div className='flex flex-col justify-center items-center mt-20 gap-y-4'>
          <h1>Your Cart Empty !!</h1>
          <Link to="/">
          <button className='bg-green-400 px-4 py-1 rounded-md text-white'>Shop Now</button></Link>
          </div>)
      }

    </div>
  )
}

export default Cart
import React from 'react'
import { MdDelete } from "react-icons/md";
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { remove } from '../redux/Slices/CartSlice';


const CartItem = ({item,itemIndex}) => {

  const dispatch = useDispatch();
  const removeFromCart = ()=>{
    dispatch(remove(item.id));
    toast.error("item removed")
  }
  const heading = `${item.title.substring(0,20)}${"..."}`
  const desc = `${item.description.substring(0,65)}${"..."}`

  return (
    <div className='flex w-96 mt-9 border-b-2 border-b-black'>

      <div className='h-40 w-full flex justify-center items-center overflow-hidden object-contain mx-auto'>
        <img  className='h-full object-contain' src={item.image} alt=""/>
      </div>

     <div>
       <div className='flex flex-col space-y-2'>
        <h1 className='font-bold text-xl'>{heading}</h1>
        <h1 className='text-neutral-400'> {desc}</h1>
      </div>
      <div className='flex justify-between items-center'>
       <p className='font-semibold text-green-500 mr-1 mt-2'>${item.price}</p>
       <div className=' relative w-7 h-7  rounded-full bg-pink-400'>
        <div className='absolute flex top-1.5 left-1.5' onClick={removeFromCart}><MdDelete /></div>
       </div>
      </div>
     </div>

    </div>
  )
}

export default CartItem
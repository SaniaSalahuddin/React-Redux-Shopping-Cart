import React from 'react'
import { removeFromCart } from '../store/CartSlice';
import { useSelector,useDispatch } from 'react-redux';

const CartItem = ({cartItem}) => {
    const dispatch=useDispatch();
     function handleRemoveFromCart() {
        console.log('removed');
        dispatch(removeFromCart(cartItem.id))
        
    }
  return (
    <div className='flex flex-col p-3 border-2 border-b-blue-900 h-[380px] w-[300px] '>
      <div className='h-[200px]'>
        <img src={cartItem?.image} className='w-full h-full rounded-lg ' alt={cartItem?.title}/>
       </div> <div className='ml-10 self-start space-y-5'>
            <h1 className='text-lg font-bold truncate w-60 '>{cartItem?.title}</h1>
            <p className='text-lg font-bold'>Price: ${cartItem?.price}</p>
        </div>

     <div>
         <button className='bg-red-700 text-white text-lg py-3 px-3 rounded-lg mx-4 mt-3 ' onClick={handleRemoveFromCart}>Remove From Cart</button>
     </div>
    </div>
   
  )
}

export default CartItem


import {React,useEffect} from 'react'
import { addToCart, removeFromCart } from '../store/CartSlice';
import { useSelector, useDispatch } from 'react-redux';

const ProductTile = ({productItem}) => {
    const cart=useSelector(state => state.cart)
    const dispatch=useDispatch();
    function handleAddToCart(){
        dispatch(addToCart(productItem));
       
    }
    function handleRemoveFromCart(){
        dispatch(removeFromCart(productItem.id))
        console.log(cart);
    }


useEffect(() => {
  console.log("Cart updated:", cart);
}, [cart]);

  return (
    <div className='flex flex-col h-[360px] item-center border-2 border-black mt-10 ml-5 gap-2 p-4'>
    <div className='h-[180px]'>
      <img src={productItem?.image} alt={productItem?.title} className='h-full w-full object-cover' />
      </div>  
       <div className="font-bold text-lg text-gray-700 mt-3 truncate w-full">
<h1>{productItem?.title}</h1>
    </div>
    <div>
    <button onClick={cart.some(item=>item.id==productItem.id)?handleRemoveFromCart:handleAddToCart}className="flex justify-center rounded-lg py-3 px-5 items-center bg-red-700 text-white w-full mt-3">{cart.some(item=>item.id==productItem.id)?'Remove From Cart':'Add To Cart'}</button>
    </div>
    </div>
  
)
}
export default ProductTile;

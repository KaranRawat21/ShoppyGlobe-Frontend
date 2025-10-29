import { useDispatch } from "react-redux"
import { decrementCartItem, incrementCartItem, removeCartItem } from "../redux/slice/CartSlice";


export default function CartItem({ product }) {
  const dispatch = useDispatch();

  const handleIncrement = () => {
    dispatch(incrementCartItem(product?._id))
  };

  const handleDecrement = () => {
    if (product?.quantity > 1) {
      dispatch(decrementCartItem(product?._id));
    } else {
      dispatch(removeCartItem(product?._id));
    }
  };

  const handleRemoveItem = () => {
    dispatch(removeCartItem(product?._id))
  }

  return (
    <div className=" flex items-center  bg-[#f8f8f9] shadow-2xl rounded-xl relative overflow-hidden">

      {/* product image */}
      <div>
        <img
          className="w-[120px]"
          src={product?.productId?.thumbnail} />
      </div>

      {/* product details */}
      <div className="w-[50%] flex flex-col items-start md:flex-row md:items-center md:justify-between i gap-2 text-sm p-2">
        <div>
          <p className=" font-bold">{product?.productId?.title}</p>
          <p className=" font-semibold">${parseInt(product?.productId?.price)}</p>
          {/* total price by count  */}
          <p className=" text-[12px]"><span>Total:</span> ${parseInt(product?.productId?.price * product?.quantity)}</p>
        </div>



        {/* count increment/decrement */}
        <div className="flex">
          <button
            onClick={handleDecrement}
            className="bg-black px-2 rounded-sm text-white cursor-pointer">-</button>
          <p className="px-4 text-center w-[50px]">{product?.quantity}</p>
          <button
            onClick={handleIncrement}
            className="bg-black px-2 rounded-sm text-white cursor-pointer">+</button>
        </div>
      </div>
      <button
        onClick={handleRemoveItem}
        className=" absolute bg-black text-white w-[100px] h-[100px] rotate-320 right-0 bottom-0 translate-14 cursor-pointer">
        <p className=" absolute top-0 rotate-40 translate-x-10 text-xl">X</p>
      </button>
    </div>
  )
}

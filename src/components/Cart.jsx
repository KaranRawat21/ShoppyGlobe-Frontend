import { useDispatch, useSelector } from "react-redux";
import CartItem from "./CartItem";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { fetchCartItems } from "../redux/slice/CartSlice";
import { openLoginPopup } from "../redux/slice/popupSlice";

export default function Cart() {
  const dispatch = useDispatch();
  const { items: cartItems = [] } = useSelector((state) => state.cartItems);

  const login = useSelector(state => state.auth.authInfo);
  const handlePopup = () => {
    if (!login) {
      dispatch(openLoginPopup());
      return true;
    }
    return false;
  }


  useEffect(() => {
    if (handlePopup()) return;
    dispatch(fetchCartItems());
  }, [dispatch]);

  return (
    <>
      <h1 className="text-3xl text-[#515050] py-5 font-bold text-center">CART</h1>

      {cartItems.length > 0 ? (
        <div className="p-4 w-full grid gap-4 grid-cols-1 md:grid-cols-2 mb-[80px]">
          {cartItems.map((product) => (
            <CartItem key={product?._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="p-10 text-center">
          <p>Cart is Empty!</p>
        </div>
      )}

      {cartItems.length > 0 && (
        <div className="text-center mb-[80px]">
          <Link
            to="/checkout/details"
            className="bg-[#dc6a54] px-10 py-3 font-bold text-white rounded-md cursor-pointer"
          >
            Checkout
          </Link>
        </div>
      )}
    </>
  );
}

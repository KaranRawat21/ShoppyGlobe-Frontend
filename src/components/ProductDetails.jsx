import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Rating from "./Rating";

import { useEffect, useState } from "react";
import { getProductDetails } from "../helperFun/fetchProducts";
import { addCartItem, decrementCartItem, incrementCartItem } from "../redux/slice/CartSlice";
import { openLoginPopup } from "../redux/slice/popupSlice";

export default function ProductDetails() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  const cartItems = useSelector(state => state.cartItems.items);
  const login = useSelector(state => state.auth.authInfo);
  console.log(login)


  const alreadyInCart = cartItems?.find(
    item => String(item?.productId._id) === String(product?._id)
  );

  const { id } = useParams();

  const dispatch = useDispatch();

  const handlePopup = () => {
    if (!login) {
      dispatch(openLoginPopup());
      return true;
    }
    return false;
  }

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const response = await getProductDetails(id);
        if (!response.success) throw new Error(response.message);
        setProduct(response.data);
      } catch (err) {
        setError(err.message || "Failed to fetch product details!");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);



  const handleAddToCart = () => {
    if (handlePopup()) return;

    if (!alreadyInCart) {
      dispatch(addCartItem({ productId: product?._id, quantity: 1 }));
    }
  };

  const handleIncrement = () => {
    if (handlePopup()) return;

    if (alreadyInCart) {
      dispatch(incrementCartItem(alreadyInCart._id));
    }
  };

  const handleDecrement = () => {
    if (handlePopup()) return;
    if (alreadyInCart) {
      dispatch(decrementCartItem(alreadyInCart._id));
    }
  };


  // Conditional Rendering
  if (loading) return <p className="pt-4">Loading...</p>;
  if (error) return <p className="pt-4 text-red-500">Something went wrong!</p>;
  if (!product) return <p className="pt-4">No product found!</p>;

  return (
    <div className="md:pt-4 mb-[80px] flex flex-col md:flex-row">
      {/* product image */}
      <div>
        <img src={product?.image} alt={product?.title} />
      </div>

      {/* -------------PRODUCT DETAILS-------------- */}
      <div className="p-4 flex flex-col justify-center gap-4 lg:gap-6">
        {/* product title */}
        <h1 className="text-2xl font-bold">{product?.title}</h1>

        {/* price and discount Percentage */}
        <div className="flex gap-4 items-center font-semibold text-[#151414]">
          <p className="text-xl">${product?.price}</p>
          <p className="text-white bg-red-500 px-1 rounded-sm">
            {parseInt(product?.discountPercentage)}% OFF
          </p>
        </div>

        {/* ratings */}
        <div className="text-sm text-[#a1a2a3]">
          <Rating rating={product?.rating} />
          <p>{`(${product?.reviewCount} reviews)`}</p>
        </div>

        {/* product description */}
        <div className="lg:w-[80%] text-[#565656]">
          <p>{product?.description}</p>
        </div>

        {/* Additional details */}
        <div className="text-[13px] pb-6 border-b border-[#c2c2c4]">
          <p className="text-xl font-semibold text-[#464645] mb-3">
            Additional Details
          </p>
          <p>
            <span className="font-medium text-[15px]">Warranty:</span>{" "}
            {product?.warrantyInformation}
          </p>
          <p>
            <span className="font-medium text-[15px]">Shipping:</span>{" "}
            {product?.shippingInformation}
          </p>
        </div>

        {/* Add to Cart / Quantity Controls */}
        {!alreadyInCart ? (
          <button
            onClick={handleAddToCart}
            className="w-full lg:w-[60%] bg-[#dc6a54] p-3 rounded-2xl text-white font-semibold cursor-pointer"
          >
            ADD TO CART
          </button>
        ) : (
          <div className="flex text-3xl">
            <button
              onClick={handleDecrement}
              className="bg-black px-4 rounded-sm text-white cursor-pointer"
            >
              -
            </button>
            <p className="px-6 w-[100px] text-center">
              {alreadyInCart.quantity}
            </p>
            <button
              onClick={handleIncrement}
              className="bg-black px-4 rounded-sm text-white cursor-pointer"
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

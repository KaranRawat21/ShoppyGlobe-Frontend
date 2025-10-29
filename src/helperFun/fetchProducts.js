import axios from "axios";

const BASE_URL = "https://shoppy-globe-backend-gamma.vercel.app/api/products";



//get all the products
export const getAllProducts = async () => {
  try {
    const response = await axios.get(BASE_URL);
    return {
      success: true,
      data: response.data?.data?.products
    };

  } catch (err) {

    return {
      success: false,
      message: err.response?.data?.message || err.message || "Server Error",
      data: null,
    }
  }
};


//get selected product details
export const getProductDetails = async (productId) => {
  try {
    const response = await axios.get(`${BASE_URL}/${productId}`);
    return {
      success: true,
      data: response.data?.data?.product
    }

  } catch (err) {
    return {
      success: false,
      message: err.response?.data?.message || err.message || "Server Error",
      data: null
    }
  }
}

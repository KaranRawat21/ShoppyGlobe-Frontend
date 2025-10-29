import axios from "axios";

const API_URL = "https://shoppy-globe-backend-gamma.vercel.app/api/cart";

// Get token from localStorage
const getToken = () => {
  const authData = JSON.parse(localStorage.getItem("authInfo"));
  return authData?.token;
};

// -------------------- Fetch All Cart Items --------------------
export const getAllCartItems = async () => {
  try {
    const token = getToken();
    if (!token) return { success: false, message: "Please login first!" };

    const response = await axios.get(`${API_URL}/`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.data.success) throw Error(response.data.message);

    return {
      success: true,
      data: response.data.data.cart,
      message: response.data.message,
    };
  } catch (err) {
    return {
      success: false,
      message: err.response?.data?.message || err.message || "Something went wrong!",
    };
  }
};

// -------------------- Add Product to Cart --------------------
export const addToCart = async (productId, quantity) => {
  try {
    const token = getToken();
    if (!token) return { success: false, message: "Please login first!" };

    const response = await axios.post(
      `${API_URL}`,
      { productId, quantity: parseInt(quantity) },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    if (!response.data.success) throw Error(response.data.message);

    console.log(response.data.data.cart)
    return {
      success: true,
      data: response.data.data.cart,
      message: response.data.message,
    };
  } catch (err) {
    return {
      success: false,
      message: err.response?.data?.message || err.message || "Something went wrong!",
    };
  }
};

// -------------------- Increment Quantity --------------------
export const incrementQuantity = async (cartId) => {
  try {
    const token = getToken();
    if (!token) return { success: false, message: "Please login first!" };

    const response = await axios.put(
      `${API_URL}/increment/${cartId}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );

    if (!response.data.success) throw Error(response.data.message);

    return {
      success: true,
      data: response.data.data.cart,
      message: response.data.message,
    };
  } catch (err) {
    return {
      success: false,
      message: err.response?.data?.message || err.message || "Something went wrong!",
    };
  }
};

// -------------------- Decrement Quantity --------------------
export const decrementQuantity = async (cartId) => {
  try {
    const token = getToken();
    if (!token) return { success: false, message: "Please login first!" };

    const response = await axios.put(
      `${API_URL}/decrement/${cartId}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );

    if (!response.data.success) throw Error(response.data.message);

    return {
      success: true,
      data: response.data.data.cart,
      message: response.data.message,
    };
  } catch (err) {
    return {
      success: false,
      message: err.response?.data?.message || err.message || "Something went wrong!",
    };
  }
};

// -------------------- Remove Item from Cart --------------------
export const removeItem = async (cartId) => {
  try {
    const token = getToken();
    if (!token) return { success: false, message: "Please login first!" };

    const response = await axios.delete(`${API_URL}/${cartId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.data.success) throw Error(response.data.message);

    return {
      success: true,
      data: response.data.data.cart,
      message: response.data.message,
    };
  } catch (err) {
    return {
      success: false,
      message: err.response?.data?.message || err.message || "Something went wrong!",
    };
  }
};


// -------------------- Remove all Cart items --------------------

export const deleteAllCart = async () => {
  try {
    const token = getToken();
    if (!token) return { success: false, message: "Please login first!" };

    const response = await axios.delete(`${API_URL}/clear`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    return {
      success: true,
      data: null,
      message: response.data.message,
    };
  } catch (err) {
    return {
      success: false,
      message: err.response?.data?.message || err.message || "Something went wrong!",
    };
  }
}

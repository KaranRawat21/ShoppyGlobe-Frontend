import axios from "axios"

const BASE_URL = "https://shoppyglobe-backend-gkca.onrender.com/api/users"

//helper function for login
export const handleLogin = async (email, password) => {
  try {
    const response = await axios.post(`${BASE_URL}/login`, { email, password });

    if (!response.data.success) throw Error(response.data.message);

    return {
      success: true,
      data: {
        token: response.data.data.authToken,
        userInfo: {
          id: response.data.data.id,
          username: response.data.data.username,
          email: response.data.data.email,
        }
      }
    }
  }
  catch (err) {
    return {
      success: false,
      message: err.response?.data?.message || err.message || "Something went wrong, please try again."
    }
  }
};


//helper function for signup

export const handleRegister = async (username, email, password) => {
  try {
    const response = await axios.post(`${BASE_URL}/register`, {
      username,
      email,
      password
    });

    if (!response.data.success) {
      return {
        success: false,
        message: response.data.message
      };
    }

    return {
      success: true,
      data: response.data.data,
      message: response.data.message
    };
  } catch (err) {
    return {
      success: false,
      message:
        err.response?.data?.message ||
        err.message ||
        "Something went wrong. Please try again."
    };
  }
};

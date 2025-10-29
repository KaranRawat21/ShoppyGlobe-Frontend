import { Navigate, Outlet, useNavigate } from "react-router-dom";
import Header from "./Header";
import BottonRoutes from "./BottonRoutes";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllProducts } from "../redux/slice/ProductsSlice";
import isTokenExpired from "../helperFun/tokenExpired";
import LoginPopup from "./LoginPopup";
import { closeLoginPopup, openLoginPopup } from "../redux/slice/popupSlice";


export default function App() {

  const dispatch = useDispatch();
  const Navigate = useNavigate();
  const showPopup = useSelector(state => state.popup.showLoginPopup);






  //logout if Token expired
  useEffect(() => {
    const authInfo = JSON.parse(localStorage.getItem("authInfo"));
    const token = authInfo?.token;

    if (isTokenExpired(token)) {
      localStorage.removeItem("authInfo");
    }
  }, []);


  // fetching data from the api
  useEffect(() => {
    dispatch(fetchAllProducts())
  }, []);

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-[1650px] flex flex-col items-center relative">
        <Header />
        <Outlet />
        <BottonRoutes />
      </div>

      <LoginPopup show={showPopup}
        onClose={() => dispatch(closeLoginPopup())}
        onLogin={() => {
          Navigate("/login")
          dispatch(closeLoginPopup())
        }} />
    </div>
  )
}

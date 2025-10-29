import { useDispatch, useSelector } from "react-redux";
import profileBg from "../assets/images/profileBg.jpg";
import product from "../assets/images/products.png";
import { useNavigate } from "react-router-dom";
import { logout } from "../redux/slice/authSlice";

export default function Profile() {

  const userDetails = useSelector(state => state.auth.authInfo.userInfo);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  }

  return (
    <div className="relative flex flex-col items-center">
      {/* Background Image */}
      <div className="h-[200px] lg:h-[250px] w-screen">
        <img src={profileBg} className="h-full w-full object-cover" />
      </div>

      {/* Profile Image (Centered) */}
      <div className="absolute top-50 lg:top-60 left-1/2 -translate-x-1/2 translate-y-[-50%]">
        <img
          src={product}
          className="w-[150px] h-[150px] lg:w-[200px] lg:h-[200px] rounded-full border-4 border-white object-cover"
        />
      </div>

      <div className="mt-20 lg:mt-25 flex flex-col items-center gap-2">
        <p >{userDetails.username}</p>
        <p>{userDetails.email}</p>
        <button
          onClick={handleLogout}
          className=" bg-red-500 text-white py-2 px-6 rounded-xl cursor-pointer transiton ease-in-out duration-300 hover:bg-red-400 hover:scale-110">Logout</button>
      </div>
    </div>
  );
}

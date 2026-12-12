import React, { useState } from "react";
import Header from "./Header";
import BANNER_IMAGE from "../assets/BANNER_IMAGE.jpg";

const Login = () => {
  const [signIn, setSignIn] = useState(true);

  const handleSigninForm = () => {
    console.log("clicked");
    setSignIn(!signIn)
  };

  return (
    <div>
      <Header></Header>
      <div className="absolute">
        <img src={BANNER_IMAGE} alt="background" />
      </div>

      <form className="w-3/12 absolute p-12 bg-black my-36 mx-auto right-0 left-0 text-white opacity-85 rounded-b-lg">
        <h1 className="text-3xl my-1 p-2"> {signIn ? "Sign In" : "Sign up"}</h1>
        {!signIn && (<input type="text" placeholder="Full Name" className="p-4 my-4 w-full bg-gray-700" />)}
        <input type="text" placeholder="Email Address" className="p-4 my-4 w-full bg-gray-700" />
        <input type="password" placeholder="Password" className="p-4 my-4 w-full bg-gray-700" />
        <button className="p-4 my-6 w-full bg-red-900 cursor-pointer">{signIn ? "Sign In" : "Sign up"}</button>
        <p onClick={handleSigninForm} className="cursor-pointer">{signIn ? "New to Netflix? Sign up" : "Already on Netflix? Sign In"}</p>
      </form>
    </div>
  );
};

export default Login;

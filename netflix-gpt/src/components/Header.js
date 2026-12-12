import React from "react";
import LOGO_IMG from "../assets/Netflix_Logo_PMS.png";

const Header = () => {
  return (
    <div className="absolute px-8 py-2 bg-gradient-to-b from-black z-20">
      <img src={LOGO_IMG} alt="logo" className="w-44" />
    </div>
  );
};

export default Header;

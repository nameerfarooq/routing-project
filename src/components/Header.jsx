import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="text-center p-[20px] border-2 flex gap-3 items-center justify-center">
      <Link to={"/"}>
        <div className="border-2 cursor-pointer py-[10px] px-[20px]">Home</div>
      </Link>
      <Link to={"/about"}>
        <div className="border-2 cursor-pointer py-[10px] px-[20px]">About</div>
      </Link>
      <Link to={'/service'}>
        <div className="border-2 cursor-pointer py-[10px] px-[20px]">
          Services
        </div>
      </Link>
    </div>
  );
};

export default Header;

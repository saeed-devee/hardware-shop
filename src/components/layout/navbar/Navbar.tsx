import { Link } from "react-router";

import { IoSearch } from "react-icons/io5";
import { IoGitCompareOutline } from "react-icons/io5";
import { FcLikePlaceholder } from "react-icons/fc";
import { IoHardwareChipOutline } from "react-icons/io5";
import { FaCartShopping } from "react-icons/fa6";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-5 mx-auto h-20 bg-transparent z-50">
      <div className="flex items-center gap-2 shrink h-full">
        <h1 className="font-bold text-4xl flex items-center">Omega Shop</h1>
        <IoHardwareChipOutline size={35} />
      </div>

      <ul className="flex justify-center items-center gap-4 shrink">
        <li>
          <Link to={"/"} className="transition-colors hover:text-gray-300">
            خانه
          </Link>
        </li>
        <li>
          <Link to={"/blogs"} className="transition-colors hover:text-gray-300">
            بلاگ
          </Link>
        </li>
        <li>
          <Link
            to={"/products"}
            className="transition-colors hover:text-gray-300"
          >
            فروشگاه
          </Link>
        </li>
      </ul>

      <div className="flex items-center space-x-4 shrink">
        <div>
          <Link to={"/"} className="transition-colors hover:text-gray-300">
            ورود / ثبت نام
          </Link>
        </div>
        {/* icons */}
        <div className="flex items-center gap-4">
          <Link to={"/"} className="transition-colors hover:text-gray-300">
            <IoSearch className="size-6" />
          </Link>
          <Link to={"/"} className="transition-colors hover:text-gray-300">
            <IoGitCompareOutline className="size-6" />
          </Link>
          <Link to={"/"} className="transition-colors hover:text-gray-300">
            <FcLikePlaceholder className="size-6" />
          </Link>
          <Link to={"/"} className="transition-colors hover:text-gray-300">
            <FaCartShopping className="size-6" />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

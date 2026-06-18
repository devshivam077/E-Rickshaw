// import Link from "next/link";
// export default function Navigation() {
//     return(
//          <header className="bg-[rgb(13,43,56)]  w-full  h-[100px] font-bold text-white ">
//                         <nav className="grid grid-cols-1 grid-row-2 items-center   ">
//                             <div className=" gap-6 juctify-between px-10 py-3">
//                                 <p className="text-3xl font-bold " > LOGO</p>
//                                 <ul className="flex space-x-8 text-lg justify-end ">
//                                     <li ><Link href="/home">Home</Link></li>
//                                     <li><Link href="#">Vehicles</Link></li>
//                                     <li><Link href="/categories">Categories</Link></li>
//                                     <li><Link href="/dealers">Dealers</Link></li>
//                                     <li><Link href="/about">About</Link></li>
//                                     <li><Link href="/blog">Blog</Link></li>
//                                     <li><Link href="/contact">Contact Us</Link></li>
//                                 </ul>
//                                 <hr className=" border-t border-[#ffffff] mt-[23px] " />
//                             </div>
//                         </nav>
//                     </header>
//     )
// }

import Link from "next/link";
import React from "react";


 const Navigation: React.FC = () => {
  return (
    <>
     <header className="  top-0 left-0 w-full bg-[#0D2B38] text-white z-50 bg-[radial-gradient(circle_at_56.74%49.19%,#246670_31.73%,_#0D2B38_100%)]">
      <div className=" lg:px-12 flex items-center justify-between w-full mx-auto h-[110px]">
        {/* LOGO */}
        <div className="text-3xl font-poppins font-semibold">LOGO</div>

        {/* NAV LINKS */}
        <nav className="hidden md:flex items-center gap-8 text-lg">
          <Link href="/" className="hover:text-teal-300">
            Home
          </Link>
          <Link href="/Vehicles" className="hover:text-teal-300">
            Vehicles
          </Link>
          <Link href="/Categories" className="hover:text-teal-300">
            Categories
          </Link>
          <Link href="/dealers" className="hover:text-teal-300">
            Dealers
          </Link>
          <Link href="/about" className="hover:text-teal-300">
            About
          </Link>
          <Link href="/blog" className="hover:text-teal-300">
            Blog
          </Link>
          <Link href="/contact" className="hover:text-teal-300">
            Contact Us
          </Link>
        </nav>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button id="menu-toggle" className="focus:outline-none">
            {/* <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg> */}
            <a className="text-4xl" href="#">&#8801;</a>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className="hidden flex-col items-center gap-4 pb-4 text-lg bg-[#0D2B38] md:hidden"
      >
        <Link href="/" className="hover:text-teal-300">
          Home
        </Link>
        <Link href="/Vehicles" className="hover:text-teal-300">
          Vehicles
        </Link>
        <Link href="/Categories" className="hover:text-teal-300">
          Categories
        </Link>
        <Link href="/Dealers" className="hover:text-teal-300">
          Dealers
        </Link>
        <Link href="/ProductDetails" className="hover:text-teal-300">
          About
        </Link>
        <Link href="/Blog" className="hover:text-teal-300">
          Blog
        </Link>
        <Link href="/Contact" className="hover:text-teal-300">
          Contact Us
        </Link>
      </div>
    </header>
    </>
  );
};

export default Navigation;
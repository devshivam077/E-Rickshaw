
"use client";
import Image from "next/image";
import {  Zap } from "lucide-react";
import { useState } from "react";
import { ChevronDown, ChevronUp, Search, Star } from "lucide-react";
import Banner from "../components/Banner/page";
import Navigation from "../components/Navigation/page";
import Footer from "../components/Footer/page";

export default function Categories() {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);

  const [products] = useState([
    { name: "Transmission & Drive", rating: 4.5, price: "₹7500", offerPrice: "₹6500", img: "/Transmission & Drive.png" },
    { name: "Propeller Shaft", rating: 4.5, price: "₹7500", offerPrice: "₹6500", img: "/Propeller shaft.png" },
    { name: "Suspension & Steering", rating: 4.5, price: "₹7500", offerPrice: "₹6500", img: "/Suspension & Steering.png" },
    { name: "Gearbox", rating: 4.5, price: "₹7500", offerPrice: "₹6500", img: "/gearbox.png" },
    { name: "Propeller Shaft 2", rating: 4.5, price: "₹7500", offerPrice: "₹6500", img: "/Propeller shaft.png" },
    { name: "Suspension 2", rating: 4.5, price: "₹7500", offerPrice: "₹6500", img: "/Suspension & Steering.png" }, 
    { name: "Gearbox", rating: 4.5, price: "₹7500", offerPrice: "₹6500", img: "/gearbox.png" },
    { name: "Propeller Shaft 2", rating: 4.5, price: "₹7500", offerPrice: "₹6500", img: "/Propeller shaft.png" },
    { name: "Suspension 2", rating: 4.5, price: "₹7500", offerPrice: "₹6500", img: "/Suspension & Steering.png" },{ name: "Gearbox", rating: 4.5, price: "₹7500", offerPrice: "₹6500", img: "/gearbox.png" },
    { name: "Propeller Shaft 2", rating: 4.5, price: "₹7500", offerPrice: "₹6500", img: "/Propeller shaft.png" },
    { name: "Suspension 2", rating: 4.5, price: "₹7500", offerPrice: "₹6500", img: "/Suspension & Steering.png" },

{ name: "Gearbox", rating: 4.5, price: "₹7500", offerPrice: "₹6500", img: "/gearbox.png" },
    { name: "Propeller Shaft 2", rating: 4.5, price: "₹7500", offerPrice: "₹6500", img: "/Propeller shaft.png" },
    { name: "Suspension 2", rating: 4.5, price: "₹7500", offerPrice: "₹6500", img: "/Suspension & Steering.png" },

  ]);

  // show first 3 products
  const [visibleCount, setVisibleCount] = useState(6);

  const showMoreProducts = () => {
    setVisibleCount((prev) => prev + 6);
  };

  return (

<>
<Navigation/>
<Banner/>
    <div className="flex flex-col lg:flex-row gap-6 p-4 md:p-8 bg-gray-50 min-h-screen">



      {/* Sidebar */}
      


 <aside className="w-full lg:h-1/4  lg:w-1/4 bg-white shadow-sm rounded-2xl p-4 space-y-6">

                <div className="flex justify-between">
                    <h2 className="font-semibold text-[#242424] mb-3">All Filters</h2>
                    <p className="text-sm text-[#512B78]">Applied (2)</p>
                    <div className="absolute w-[328px] h-[2px]  mt-[48px] bg-[#F1F0F0]"></div>

                </div>
                {/* <div>

                    <h3 className="font-semibold text-gray-700 flex justify-between items-center cursor-pointer">
                        Categories <ChevronDown className=" h-4 text-[#000000]" />                                              
                    </h3>

                    <ul className="text-sm mt-2 space-y-2 text-gray-600">
                        <li><input type="checkbox" className="mr-2" />E-Rickshaw part</li>
                        <li><input type="checkbox" className="mr-2" />E-Scooter part</li>
                        <li><input type="checkbox" className="mr-2" />E-Motor bike part</li>
                    </ul>

                </div> */}


                <div className="mt-[30px]">
                    {/* Header */}
                    <h3
                        onClick={() => setIsOpen2(!isOpen2)}
                        className="font-semibold text-gray-700 flex justify-between items-center cursor-pointer"
                    >
                        Categories
                        {isOpen2 ? (
                            <ChevronUp className="w-5 h-5 text-black transition-transform duration-300" />
                        ) : (
                            <ChevronDown className="" />
                        )}
                    </h3>

                    {/* Accordion Content */}
                    {isOpen2 && (
                        <ul className="text-sm mt-2 space-y-2 text-gray-600">
                            <li>
                                <input type="checkbox" className="mr-2" /> E-Rickshaw part
                            </li>
                            <li>
                                <input type="checkbox" className="mr-2" /> E-Scooter part
                            </li>
                            <li>
                                <input type="checkbox" className="mr-2" /> E-Motor bike part
                            </li>
                        </ul>
                    )}
                </div>





                <div className="absolute w-[328px] h-[2px]   bg-[#F1F0F0]"></div>
                <div className="w-full max-w-sm mx-auto">
                    {/* Header */}
                    <h3
                        onClick={() => setIsOpen(!isOpen)}
                        className="font-semibold text-gray-700 flex justify-between items-center cursor-pointer mt-[50px]"
                    >
                        Price Range
                        {isOpen ? (
                            <ChevronUp className=" w-5 h-5 text-black transition-transform duration-300" />
                        ) : (
                            <ChevronDown className="w-5 h-5 text-black transition-transform duration-300" />
                        )}
                    </h3>

                    {/* Dropdown Content */}
                    {isOpen && (
                        <div className="mt-3 space-y-2 text-sm text-gray-600">
                            <div className="flex justify-between">
                                <span>Under ₹1000</span>
                                <input type="checkbox" />
                            </div>
                            <div className="flex justify-between">
                                <span>₹1000 - ₹5000</span>
                                <input type="checkbox" />
                            </div>
                            <div className="flex justify-between">
                                <span>₹5000 - ₹10000</span>
                                <input type="checkbox" />
                            </div>
                        </div>
                    )}
                </div>




                <div className="absolute w-[328px] h-[3px]   bg-[#F1F0F0]"></div>

                {/* <div className=" mt-[45px]">
                    <h3 className="font-semibold text-gray-700 flex justify-between  cursor-pointer ">
                        Accessories <ChevronDown className="w-10 h-4 text-[#000000]" />
                    </h3>
                    <ul className="text-sm mt-2 space-y-2 text-gray-600">
                        <li><input type="checkbox" className="mr-2" />Powertrain</li>
                        <li><input type="checkbox" className="mr-2" />Electric motor</li>
                        <li><input type="checkbox" className="mr-2" />Transmission & Drive</li>
                    </ul>
                </div> */}

                <div className="mt-[45px]">
                    {/* Header */}
                    <h3
                        onClick={() => setIsOpen3(!isOpen3)}
                        className="font-semibold text-gray-700 flex justify-between items-center cursor-pointer"
                    >
                        Accessories
                        {isOpen3 ? (
                            <ChevronUp className="w-5 h-5 text-black transition-transform duration-300" />
                        ) : (
                            <ChevronDown className="w-5 h-5 text-black transition-transform duration-300" />
                        )}
                    </h3>

                    {/* Toggle Content */}
                    {isOpen3 && (
                        <ul className="text-sm mt-2 space-y-2 text-gray-600">
                            <li>
                                <input type="checkbox" className="mr-2" /> Powertrain
                            </li>
                            <li>
                                <input type="checkbox" className="mr-2" /> Electric motor
                            </li>
                            <li>
                                <input type="checkbox" className="mr-2" /> Transmission & Drive
                            </li>
                        </ul>
                    )}
                </div>

{/* 
                <div className="bg-gray-100 rounded-xl p-4 text-center">
                    <div className="bg-green-600 text-white rounded-lg py-2 px-3 text-sm mb-3">
                        Digital meter
                    </div>
                    <p className="text-sm font-medium text-gray-700 mb-3">
                        Go of the accelerator.
                    </p>
                    <button className="bg-green-500 hover:bg-green-600 text-white text-sm px-4 py-2 rounded-lg">
                        Get a call back
                    </button>
                </div> */}


                    <div className="w-[330px] bg-[#F6F6F6] rounded-2xl shadow-md p-4 flex flex-col items-center text-center">
      {/* Icon and Title */}
      <div className="flex items-center gap-2 mb-2">
        <Zap className="text-[#00C853] w-5 h-5" />
        <p className="font-semibold text-gray-800 text-[15px]">Digital meter</p>
      </div>

      {/* Subtitle */}
      <p className="text-gray-700 font-medium text-[16px] mb-4">
        Go of the <br /> accelerator.
      </p>

      {/* Button */}
      <button className="bg-[#08FAC2] hover:bg-[#06d7a7] text-[#000000] text-[14px] font-semibold px-6 py-2 rounded-md transition">
        Get a call back
      </button>

      {/* Image */}
      <div className="mt-4">
        {/* <Image
          src="/ev-bike-features.png" // 👈 place your image in public folder
          alt="Digital Meter"
          width={250}
          height={140}
          className="object-contain"
        /> */}
      </div>
    </div>

            </aside>





      {/* Product Section */}
      <section className="flex-1 w-full bg-white shadow-sm rounded-2xl p-4 space-y-6">
        {/* Search & Sorting */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-3">
          <div className="flex items-center w-full md:w-1/2 border border-[#808080] rounded-lg overflow-hidden">
            <input
              type="text"
              placeholder="Search"
              className="flex-1 p-2 outline-none"
            />
            <button className="bg-teal-700 text-white px-4 py-2 rounded-r-md">
              <span>Search</span>
            </button>
          </div>

          <select className="border border-gray-300 rounded-lg p-2 text-gray-600">
            <option>Default Sorting</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>

        {/* ✅ Product Cards (3 per row) */}
        <div className="flex flex-wrap justify-center lg:justify-start gap-6">
          {products.slice(0, visibleCount).map((p, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-4 w-[327px] h-[378px]"
            >
              {/* Product Image */}
              <div className="flex justify-center">
                <img src={p.img} alt={p.name} className="h-44 object-contain" />
              </div>

              {/* Product Title & Rating */}
              <div className="flex justify-between items-center mt-10">
                <h3 className="font-semibold text-lg">{p.name}</h3>
                <div className="flex items-center text-sm text-gray-700">
                  <Star className="text-yellow-400 fill-yellow-400 w-4 h-4 mr-1" />
                  <span>{p.rating}</span>
                </div>
              </div>

              {/* Specs */}
              <div className="flex justify-between text-[12px] mt-2 text-[#000000] border-b border-gray-200 pb-2">
                <div>
                  <p>TOP SPEED</p>
                  <p className="font-semibold">50KPH</p>
                </div>
                <div>
                  <p>RECHARGING</p>
                  <p className="font-semibold">05HRS</p>
                </div>
                <div>
                  <p>WARRANTY</p>
                  <p className="font-semibold">02YR</p>
                </div>
              </div>

              {/* Price and Button */}
              <div className="flex justify-between items-center mt-3">
                <button className="bg-[#0F6D65] hover:bg-[#0C5C54] text-white text-[13px] font-medium px-4 py-2 rounded-md">
                  Enquiry Now
                </button>
                <div className="text-right text-sm text-gray-700">
                  <p className="text-[#605D5D] text-sm">Price</p>
                  <p>
                    <span className="line-through mr-1 text-gray-400">{p.price}</span>
                    <span className="font-semibold text-black">{p.offerPrice}</span>
                  </p>
                </div>
              </div>


              
            </div>
          ))}
        </div>

        {/* ✅ Load More Button */}
        {visibleCount < products.length && (
          <div className="flex justify-center items-center pt-[35px] pb-[35px]">
            <button
              onClick={showMoreProducts}
              className="bg-[#08FAC2] hover:bg-[#0C5C54] text-[#000000] text-[14px] font-medium px-4 py-2 rounded-sm cursor-pointer"
            >
              Load More
            </button>
          </div>
        )}
      </section>
    </div>
    <Footer/>
    </>
  );
}

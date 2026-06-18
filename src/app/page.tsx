import Home from "./components/Home/page";
import Vehicles  from "./components/Vehicles/page";
import Blog from "./components/Blog/page";
import Dealers from "./components/Dealers/page";
// import Categories  from "./components/Categories/page";
import { Navigation } from "lucide-react";
import { ApiError } from "next/dist/server/api-utils";
import Categories from "./Categories/page";

export default function page() {

  return (
    <>
<Home/>
    </>
  );
}






















































// "use client";

// import { useState } from "react";
// import { ChevronDown,ChevronUp, Search, Star } from "lucide-react";
// // import { ChevronDown, ChevronUp } from "lucide-react";

// export default function ProductList() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isOpen2, setIsOpen2] = useState(false);
//   const [isOpen3, setIsOpen3] = useState(false);





//   const [sortOption, setSortOption] = useState("Default Sorting");


//     const [products] = useState([
//         {
//             name: "Transmission & Drive",
//             rating: 4.5,
//             price: "₹7500",
//             offerPrice: "₹6500",
//             img: "/Transmission & Drive.png",
//         },
//         {
//             name: "Propeller Shaft",
//             rating: 4.5,
//             price: "₹7500",
//             offerPrice: "₹6500",
//             img: "/Propeller shaft.png",
//         },
//         {
//             name: "Suspension & Steering",
//             rating: 4.5,
//             price: "₹7500",
//             offerPrice: "₹6500",
//             img: "/Suspension & Steering.png",
//         },
//         {
//             name: "Suspension & Steering",
//             rating: 4.5,
//             price: "₹7500",
//             offerPrice: "₹6500",
//             img: "/gearbox.png",
//         },
//         {
//             name: "Suspension & Steering",
//             rating: 4.5,
//             price: "₹7500",
//             offerPrice: "₹6500",
//             img: "/Propeller shaft.png",
//         }, {
//             name: "Suspension & Steering",
//             rating: 4.5,
//             price: "₹7500",
//             offerPrice: "₹6500",
//             img: "/Suspension & Steering.png",
//         },
        


//     ]);

//     return (
//         <div className="flex flex-col lg:flex-row gap-6 p-4 md:p-8 bg-gray-50 min-h-screen">
//             {/* Sidebar */}
//             <aside className="w-full lg:w-1/4 bg-white shadow-sm rounded-2xl p-4 space-y-6">

//                 <div className="flex justify-between">
//                     <h2 className="font-semibold text-[#242424] mb-3">All Filters</h2>
//                     <p className="text-sm text-[#512B78]">Applied (2)</p>
//                     <div className="absolute w-[328px] h-[2px]  mt-[48px] bg-[#F1F0F0]"></div>

//                 </div>
//                 {/* <div>

//                     <h3 className="font-semibold text-gray-700 flex justify-between items-center cursor-pointer">
//                         Categories <ChevronDown className=" h-4 text-[#000000]" />                                              
//                     </h3>

//                     <ul className="text-sm mt-2 space-y-2 text-gray-600">
//                         <li><input type="checkbox" className="mr-2" />E-Rickshaw part</li>
//                         <li><input type="checkbox" className="mr-2" />E-Scooter part</li>
//                         <li><input type="checkbox" className="mr-2" />E-Motor bike part</li>
//                     </ul>

//                 </div> */}


//       <div className="mt-[30px]">
//       {/* Header */}
//       <h3
//         onClick={() => setIsOpen2(!isOpen2)}
//         className="font-semibold text-gray-700 flex justify-between items-center cursor-pointer"
//       >
//         Categories
//         {isOpen2 ? (
//           <ChevronUp className="w-5 h-5 text-black transition-transform duration-300" />
//         ) : (
//           <ChevronDown className="w-5 h-5 text-black transition-transform duration-300" />
//         )}
//       </h3>

//       {/* Accordion Content */}
//       {isOpen2 && (
//         <ul className="text-sm mt-2 space-y-2 text-gray-600">
//           <li>
//             <input type="checkbox" className="mr-2" /> E-Rickshaw part
//           </li>
//           <li>
//             <input type="checkbox" className="mr-2" /> E-Scooter part
//           </li>
//           <li>
//             <input type="checkbox" className="mr-2" /> E-Motor bike part
//           </li>
//         </ul>
//       )}
//     </div>





//                 <div className="absolute w-[328px] h-[2px]   bg-[#F1F0F0]"></div>
//                  <div className="w-full max-w-sm mx-auto">
//       {/* Header */}
//       <h3
//         onClick={() => setIsOpen(!isOpen)}
//         className="font-semibold text-gray-700 flex justify-between items-center cursor-pointer mt-[50px]"
//       >
//         Price Range
//         {isOpen ? (
//           <ChevronUp className=" w-5 h-5 text-black transition-transform duration-300" />
//         ) : (
//           <ChevronDown className="w-5 h-5 text-black transition-transform duration-300" />
//         )}
//       </h3>

//       {/* Dropdown Content */}
//       {isOpen && (
//         <div className="mt-3 space-y-2 text-sm text-gray-600">
//           <div className="flex justify-between">
//             <span>Under ₹1000</span>
//             <input type="checkbox" />
//           </div>
//           <div className="flex justify-between">
//             <span>₹1000 - ₹5000</span>
//             <input type="checkbox" />
//           </div>
//           <div className="flex justify-between">
//             <span>₹5000 - ₹10000</span>
//             <input type="checkbox" />
//           </div>
//         </div>
//       )}
//     </div>




//                 <div className="absolute w-[328px] h-[3px]   bg-[#F1F0F0]"></div>

//                 {/* <div className=" mt-[45px]">
//                     <h3 className="font-semibold text-gray-700 flex justify-between  cursor-pointer ">
//                         Accessories <ChevronDown className="w-10 h-4 text-[#000000]" />
//                     </h3>
//                     <ul className="text-sm mt-2 space-y-2 text-gray-600">
//                         <li><input type="checkbox" className="mr-2" />Powertrain</li>
//                         <li><input type="checkbox" className="mr-2" />Electric motor</li>
//                         <li><input type="checkbox" className="mr-2" />Transmission & Drive</li>
//                     </ul>
//                 </div> */}

//  <div className="mt-[45px]">
//       {/* Header */}
//       <h3
//         onClick={() => setIsOpen3(!isOpen3)}
//         className="font-semibold text-gray-700 flex justify-between items-center cursor-pointer"
//       >
//         Accessories
//         {isOpen3 ? (
//           <ChevronUp className="w-5 h-5 text-black transition-transform duration-300" />
//         ) : (
//           <ChevronDown className="w-5 h-5 text-black transition-transform duration-300" />
//         )}
//       </h3>

//       {/* Toggle Content */}
//       {isOpen3 && (
//         <ul className="text-sm mt-2 space-y-2 text-gray-600">
//           <li>
//             <input type="checkbox" className="mr-2" /> Powertrain
//           </li>
//           <li>
//             <input type="checkbox" className="mr-2" /> Electric motor
//           </li>
//           <li>
//             <input type="checkbox" className="mr-2" /> Transmission & Drive
//           </li>
//         </ul>
//       )}
//     </div>


//                 <div className="bg-gray-100 rounded-xl p-4 text-center">
//                     <div className="bg-green-600 text-white rounded-lg py-2 px-3 text-sm mb-3">
//                         Digital meter
//                     </div>
//                     <p className="text-sm font-medium text-gray-700 mb-3">
//                         Go of the accelerator.
//                     </p>
//                     <button className="bg-green-500 hover:bg-green-600 text-white text-sm px-4 py-2 rounded-lg">
//                         Get a call back
//                     </button>
//                 </div>
//             </aside>

//             {/* Product Section */}



//             <section className="flex-1 w-full lg:w-1/4 bg-white shadow-sm rounded-2xl p-4 space-y-6">
//                 {/* Search & Sorting */}
//                 <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-3">
//                     <div className="flex items-center w-full md:w-1/2 border border-[#808080] rounded-lg overflow-hidden">
//                         <input
//                             type="text"
//                             placeholder="Search"
//                             className="flex-1 p-2 outline-none"
//                         />
//                         <button className="bg-teal-700 text-white px-4 py-2  mr-0.5 mb-0.5 mt-0.5 rounded-r-md">
//                             <span className=" w-14 h-5 cursor-pointer">Search</span>
//                         </button>


//                     </div>
//                      <select className="border border-gray-300 rounded-lg p-2 text-gray-600 cursor-pointer">
//                         <option>Default Sorting</option>
//                         <option>Price: Low to High</option>
//                         <option>Price: High to Low</option>
//                     </select> 


//     {/* <div className="mt-[30px]">
//       <label className="block text-gray-700 font-semibold mb-2">
//         Sort Products
//       </label>
//       <select
//         value={sortOption}
//         onChange={handleSortChange}
//         className="border border-gray-300 rounded-lg p-2 text-gray-600 cursor-pointer focus:ring-2 focus:ring-[#0F303D] focus:outline-none"
//       >
//         <option>Default Sorting</option>
//         <option>Price: Low to High</option>
//         <option>Price: High to Low</option>
//       </select>
//     </div> */}



//                 </div>

//                 {/* ✅ Product Row — Only 3 Cards */}
//                 <div className="flex flex-wrap justify-center lg:justify-start gap-6 ">
//                     {products.map((p, i) => (
//                         <div
//                             key={i}
//                             className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-4 w-[327px] h-[450px]"
//                         >
//                             {/* Product Image */}
//                             <div className="flex justify-center">
//                                 <img src={p.img} alt={p.name} className=" h-44 object-contain" />
//                             </div>

//                             {/* Product Title & Rating */}
//                             <div className="flex justify-between items-center mt-10">
//                                 <h3 className="text-[] font-semibold text-lg">{p.name}</h3>
//                                 <div className="flex items-center text-sm text-gray-700">
//                                     <Star className="text-yellow-400 fill-yellow-400 w-4 h-4 mr-1" />
//                                     <span className="text-[#000000] text-sm"> {p.rating} </span>
//                                 </div>
//                             </div>

//                             {/* Specs */}
//                             <div className="flex justify-between text-[12px] mt-2 text-[#000000] border-b border-gray-200 pb-2">
//                                 <div>
//                                     <p>TOP SPEED</p>
//                                     <p className="font-semibold text-black">50KPH</p>
//                                 </div>
//                                 <div>
//                                     <p>RECHARGING</p>
//                                     <p className="font-semibold text-black">05HRS</p>
//                                 </div>
//                                 <div>
//                                     <p>WARRANTY</p>
//                                     <p className="font-semibold text-black">02YR</p>
//                                 </div>
//                             </div>

//                             {/* Price and Button */}
//                             <div className="flex justify-between items-center mt-3">
//                                 <button className="bg-[#0F6D65] hover:bg-[#0C5C54] text-white text-[13px] font-medium px-4 py-2 rounded-md">
//                                     Enquiry Now
//                                 </button>
//                                 <div className="text-right text-sm text-gray-700">
//                                     <p className="text-[#605D5D] text-sm text-justify">Price</p>
//                                     <p>
//                                         <span className="line-through mr-1 text-gray-400">{p.price}</span>
//                                         <span className="font-semibold text-black">{p.offerPrice}</span>
//                                     </p>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </section>
//             </div>
//     );
// }
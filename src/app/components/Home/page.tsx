import Link from "next/link";
import React from "react";
import HeroSection from "../HeroSection/page";
import RickshawsSlider from "../RickshawsSlider/page";

import Navigation from "../Navigation/page";
import Product from "../ProductList/HeroSection/page";
import Footer from "../Footer/page";
import ProductDetails from "../ProductDetails/page";
import Banner from "../Banner/page";
import Section from "../Section/page";
import ProductList from "../ProductList/HeroSection/page";
import UserForm from "../UserForm";
import UserButton from "../UserButton";

export default function Home() {
    return (
        <div>
        <Navigation/> 
{/* <Banner/> */}
<HeroSection/>

{/* <UserForm/> */}
{/* <UserButton/> */}
<Footer/>

</div>
    )
} 

















//  <div className="flex flex-col lg:flex-row lg:px-12 items-start gap-8 p-6 bg-white w-full mx-auto mt-10">
//         {/* ===== Left Side - Image Gallery ===== */}
//         <div className="relative bg-white border border-gray-200 rounded-xl w-full lg:w-1/2 flex flex-col items-center overflow-hidden">
//           {/* ===== Main Image ===== */}
//           <div
//             className="w-full h-[400px] flex justify-center items-center bg-white cursor-pointer relative"
//             onClick={() => setIsModalOpen(true)}
//           >
//             <Image
//               src={images2[selected]}
//               alt={`Main Image ${selected + 1}`}
//               width={500}
//               height={400}
//               className="object-contain h-full w-[500px] transition-all duration-300"
//             />
//             <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-md">
//               Click to full view
//             </div>
//           </div>

//           {/* ===== Slider Section (bottom) ===== */}
//           <div className="relative w-full border-gray-200 bg-white py-4 px-2">
//             <Carousel
//               opts={{
//                 align: "start",
//                 loop: true,
//               }}
//               className="w-full"
//             >
//               <CarouselContent className="flex items-center">
//                 {images2.map((img, i) => (
//                   <CarouselItem
//                     key={i}
//                     className="basis-1/2 sm:basis-1/3 lg:basis-1/4"
//                   >
//                     <div
//                       onClick={() => setSelected(i)}
//                       className={`cursor-pointer border rounded-xl flex items-center justify-center overflow-hidden transition-all duration-200 ${
//                         selected === i
//                           ? "border-2 border-teal-600"
//                           : "border border-gray-200"
//                       }`}
//                     >
//                       <Image
//                         src={img}
//                         alt={`Thumbnail ${i + 1}`}
//                         width={110}
//                         height={90}
//                         className="object-cover rounded-md"
//                       />
//                     </div>
//                   </CarouselItem>
//                 ))}
//               </CarouselContent>

//               {/* Navigation Buttons */}
//               <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 flex items-center justify-center h-[34px] w-[34px] rounded-full border bg-white shadow-sm hover:bg-gray-100 transition cursor-pointer" />
//               <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center h-[34px] w-[34px] rounded-full border bg-[#F8F6F6] shadow-sm hover:bg-gray-100 transition cursor-pointer" />
//             </Carousel>
//           </div>
//         </div>

//         {/* ===== Right Side - Product Info ===== */}
//         <div className="w-full lg:w-1/2 space-y-4">
//           <h2 className="text-2xl font-bold text-[#181818]">
//             48V 1200W Motor
//           </h2>

//           {/* Rating */}
//           <div className="flex items-center gap-2 text-sm">
//             <div className="flex text-yellow-400">
//               {[1, 2, 3, 4].map((_, i) => (
//                 <Star key={i} fill="currentColor" />
//               ))}
//               <Star className="text-gray-300" />
//             </div>
//             <span className="text-[#16414D] font-bold">
//               4.8 / 5 (23 Reviews)
//             </span>
//             <span className="text-[#006064] font-medium cursor-pointer hover:underline">
//               | Product Specification
//             </span>
//           </div>

//           {/* Price Section */}
//           <div className="border-t border-dashed border-gray-300 pt-10 mt-[40px]">
//             <p className="text-[19px] font-semibold text-[#000000]">
//               Sale Price: <span className="text-black font-bold">₹6,329</span>
//             </p>
//             <p className="text-sm text-gray-500 bg-[#FFECCF] border border-dashed border-[#F59D1B] rounded-md p-4 mt-4 h-[54px]">
//               <span className="line-through text-[#181818] font-medium mr-1">
//                 MRP ₹7,880
//               </span>
//               <span className="text-[#E40D0D] font-medium">
//                 Save ₹1551 (25% off)
//               </span>
//             </p>
//           </div>

//           {/* Short Description */}
//           <div>
//             <h3 className="font-semibold text-xl text-[#000000] mb-1">
//               Short Description
//             </h3>
//             <p className="text-[#000000] text-md leading-relaxed">
//               Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi
//               scelerisque euismod rutrum. Duis ac porta arcu. Nam sapien eros,
//               gravida sit amet tristique nec, faucibus a urna.
//             </p>
//           </div>

//           {/* Quantity & Button */}
//           <div className="flex items-center gap-3 pt-2">
//             <span className="text-[#141414] font-medium text-sm">
//               Enter quantity
//             </span>

//             <div className="flex items-center border rounded-md overflow-hidden">
//               <button
//                 onClick={() => setQuantity((q) => Math.max(1, q - 1))}
//                 className="px-3 py-1 h-[55px] text-[#000000] hover:bg-gray-100 cursor-pointer"
//               >
//                 <CiCircleMinus size={18} />
//               </button>
//               <span className="px-4 font-medium text-gray-800">{quantity}</span>
//               <button
//                 onClick={() => setQuantity((q) => q + 1)}
//                 className="px-3 py-1 h-[55px] text-[#000000] hover:bg-gray-100 cursor-pointer"
//               >
//                 <CiCirclePlus size={18} />
//               </button>
//             </div>

//             <button className="bg-[#16414D] hover:bg-[#00695C] cursor-pointer text-white px-6 py-2 rounded-md text-sm font-medium h-[55px] w-[155px]">
//               Send Enquiry
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* ===== Full Image Modal ===== */}
//       {isModalOpen && (
//         <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
//           <div className="relative">
//             <button
//               onClick={() => setIsModalOpen(false)}
//               className="absolute top-2 right-2 text-white bg-black/50 hover:bg-black/70 rounded-full p-1"
//             >
//               <X size={24} />
//             </button>
//             <Image
//               src={images2[selected]}
//               alt="Full view"
//               width={900}
//               height={700}
//               className="object-contain rounded-lg max-h-[80vh] max-w-[90vw]"
//             />
//           </div>
//         </div>)}
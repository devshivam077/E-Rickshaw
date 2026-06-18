
"use client";


import { useState,useRef } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight, Minus, Plus, ChevronDown, } from "lucide-react";
import { CiCircleMinus, CiCirclePlus } from "react-icons/ci";
import { GoDotFill } from "react-icons/go";
import { Search, User } from "lucide-react";
import { GoArrowDown } from "react-icons/go";
import { MdNavigateNext } from "react-icons/md";
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Navigation from "../Navigation/page";



export default function ProductDetails() {


  const [selected1, setSelected1] = useState(0);

  const images = [
    "/img1.png",
    "/img2.png",
    "/img3.png",
    "/img4.png",
    "/img5.png",
  ];







  const images2 = [
    "/motor1.png",
    "/motor1.png",
    "/motor1.png",
    "/motor1.png",
    "/motor1.png",
    "/motor1.png",
    "/motor1.png",
    "/motor1.png",
    "/motor1.png",
    "/motor1.png",

  ]; // 👈 your product images
  const [selected, setSelected] = useState(0);
  const [quantity, setQuantity] = useState(2);

const autoplay = useRef(
    Autoplay({
      delay: 3000, // 3 seconds per slide
      stopOnInteraction: false,
      stopOnMouseEnter: true, // pause on hover
    })
  );


  const [activeTab, setActiveTab] = useState("product");

  const tabs = [
    { id: "product", label: "Product Specification" },
    { id: "motor", label: "Motor Specification" },
    { id: "reviews", label: "Reviews (23)" },
    { id: "faq", label: "Faq(s)" },
  ];

  const specs = [
    { label: "Current", value: "55A" },
    { label: "Power", value: "1100W" },
    { label: "Power Source", value: "48V" },
    { label: "Weight", value: "5.4KG" },
    { label: "Application", value: "EV" },
    { label: "Voltage", value: "48V" },
    { label: "Commutation", value: "Brushless" },
    { label: "IP Rating", value: "IP54" },
    { label: "Speed", value: "3200RPM" },
    { label: "Torque", value: "25NM" },
    { label: "Phase", value: "3 or 1" },
    { label: "Insulation Type", value: "Class F" },
  ];

  const ratings = [
    { stars: 5, count: 200 },
    { stars: 4, count: 50 },
    { stars: 3, count: 25 },
    { stars: 2, count: 15 },
    { stars: 1, count: 10 },
  ];





  const [reviews] = useState([
    {
      id: 1,
      about: "Product",
      title: "Good Product",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce convallis nunc sodales sapien porttitor, sed aliquam enim luctus. Donec id maximus lacus, vel tincidunt leo.",
      name: "Shivam Singh",
      verified: true,
      date: "12/06/2025",
    },
    {
      id: 2,
      about: "Abloved",
      title: "Good Product",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce convallis nunc sodales sapien porttitor, sed aliquam enim luctus. Donec id maximus lacus, vel tincidunt leo. Duis in condimentum erat. Fusce sed tellus varius, semper erat sit amet, mollis mauris. Nullam dapibus fermentum sodales.",
      name: "Abhishek Mishra",
      verified: true,
      date: "10/06/2025",
    },
  ]);





  const products = [
    {
      name: "Gearbox",
      image: "/gearbox.png",
      topSpeed: "50 KPH",
      recharging: "05 HRS",
      warranty: "02 YR",
      oldPrice: "₹7500",
      newPrice: "₹6500",
      rating: 4.5,
    },
    {
      name: "Transmission & Drive",
      image: "/Transmission & Drive.png",
      topSpeed: "50 KPH",
      recharging: "05 HRS",
      warranty: "02 YR",
      oldPrice: "₹7500",
      newPrice: "₹6500",
      rating: 4.5,
    },
    {
      name: "Propeller Shaft",
      image: "/Propeller Shaft.png",
      topSpeed: "50 KPH",
      recharging: "05 HRS",
      warranty: "02 YR",
      oldPrice: "₹7500",
      newPrice: "₹6500",
      rating: 4.5,
    },
    {
      name: "Suspension & Steering",
      image: "/Suspension & Steering.png",
      topSpeed: "50 KPH",
      recharging: "05 HRS",
      warranty: "02 YR",
      oldPrice: "₹7500",
      newPrice: "₹6500",
      rating: 4.5,
    },
  ];



  return (
    <>


    <Navigation />
      <header>
        <div className="  h-[130px]   relative flex md:flex-col flex-row lg:flex-row justify-between items-center text-white  overflow-visible lg:px-12 md:px-20 bg-[#F1FFFB] ">
          <div className="w-full md:w-1/2 space-y-2 z-10 p-2 lg:p-0 text-black">
            <h1 className="font-bold text-2xl  lg:text-3xl md:text-4xl">Product List</h1>
            <p className="font-semibold text-sm lg:text-lg">
              <span className="opacity-50">Home ⟫⟫ </span>Product List
            </p>
          </div>

        </div>
      </header>


      <section>
        <div className="flex flex-col lg:flex-row  lg:px-12  items-start gap-8 p-6 bg-white   w-full  mx-auto mt-10 ">
          {/* ===== Left Side - Image Gallery ===== */}


          <div className="relative bg-white border border-gray-200 rounded-xl w-full lg:w-1/2 flex flex-col items-center overflow-hidden">
            {/* ===== Main Image ===== */}
            <div className="w-full h-[400px] flex justify-center items-center bg-white">
              <Image
                src={"/1200w-motor.png"}
                alt={`Main Image ${selected + 1}`}
                width={500}
                height={400}
                className="object-contain h-full w-[500px]"
              />
            </div>

            {/* ===== Slider Section (bottom) ===== */}
            <div className="relative w-[100%] border-gray-200 bg-white py-4 px-2">
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[autoplay.current]} // ✅ enable autoplay
        className="w-full"
      >
        <CarouselContent className="flex items-center">
          {images2.map((img, i) => (
            <CarouselItem
              key={i}
              className="basis-1/1 sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
            >
              <div
                onClick={() => setSelected(i)}
                className={`cursor-pointer border rounded-xl flex items-center justify-center overflow-hidden transition-all duration-200 ${
                  selected === i
                    ? "border-2 border-teal-600"
                    : "border border-gray-200"
                }`}
              >
                <Image
                  src={img}
                  alt={`Thumbnail ${i + 1}`}
                  width={110}
                  height={90}
                  className="object-cover rounded-md"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Navigation Buttons */}
        <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 flex items-center justify-center h-[34px] w-[34px] rounded-full border bg-white shadow-sm hover:bg-gray-100 transition cursor-pointer" />
        <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center h-[34px] w-[34px] rounded-full border bg-[#F8F6F6] shadow-sm hover:bg-gray-100 transition cursor-pointer" />
      </Carousel>
    </div>
            
          </div>

          {/* ===== Right Side - Product Info ===== */}
          <div className="w-full lg:w-1/2 space-y-4 ">
            {/* Title */}
            <h2 className="text-2xl font-bold text-[#181818] f">48V 1200W Motor</h2>

            {/* Rating */}
            <div className="flex items-center gap-2 text-sm">
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4].map((_, i) => (
                  <Star key={i} fill="currentColor" />
                ))}
                <Star className="text-gray-300" />
              </div>
              <span className="text-[#16414D] text-8 font-bold">
                <strong>4.8</strong> / 5 (23 Reviews)
              </span>
              <span className="text-[#006064] font-medium cursor-pointer hover:underline">
                | Product Specification
              </span>
            </div>

            {/* Price Section */}
            <div className="border-t border-dashed border-gray-300 pt-10 mt-[40px] ">
              <p className="text-[19px] font-semibold text-[#000000]">
                Sale Price: <span className="text-black font-bold">₹6,329</span>
              </p>
              <p className="text-sm text-gray-500 bg-[#FFECCF] border border-dashed border-[#F59D1B] rounded-md p-4 mt-4 h-[54px] ">
                <span className="line-through text-[#181818] text-4 font-medium mr-1">MRP ₹7,880</span>
                <span className="text-[#E40D0D] text-3 font-medium">Save ₹1551 (25% off)</span>
              </p>
            </div>

            {/* Short Description */}
            <div>
              <h3 className="font-semibold text-xl  text-[#000000] mb-1">
                Short Description
              </h3>
              <p className="text-[#000000] text-md leading-relaxed ">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi scelerisque euismod rutrum. Duis ac porta arcu. Nam sapien eros, gravida sit amet tristique nec, faucibus a urna. Integer vitae velit vulputate, rhoncus erat a, tincidunt metus. Curabitur tellus quam, viverra at leo vitae, bibendum iaculis sapien. Aliquam luctus velit lacus, et dapibus leo pulvinar in. Nulla euismod,
              </p>
            </div>

            {/* Quantity & Button */}
            <div className="flex items-center gap-3 pt-2">
              <span className="text-[#141414] font-medium text-sm">Enter quantity</span>

              <div className="flex items-center border rounded-md overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-1  h-[55px] text-[#000000] hover:bg-gray-100 cursor-pointer"
                >
                  <CiCircleMinus size={18} />

                </button>
                <span className="px-4 font-medium text-gray-800">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 py-1 h-[55px] text-[#000000] hover:bg-gray-100 cursor-pointer"
                >
                  <CiCirclePlus size={18} />
                </button>
              </div>

              <button className="bg-[#16414D] hover:bg-[#00695C] cursor-pointer text-white px-6 py-2 rounded-md text-sm font-medium h-[55px] w-[155px] ">
                Send Enquiry
              </button>
            </div>
          </div>
        </div>




        <section className="px-12 py-16 bg-gradient-to-b from-white to-[#F1FFFB] ">
          {/* Tabs */}
          <div className="border-b-2 border-gray-300 flex gap-45 text-gray-700 font-lg">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`pb-2 transition-colors  text-xl font-semibold cursor-pointer ${activeTab === tab.id
                  ? "border-b-2 border-teal-600 text-teal-600"
                  : "text-[#000000]  hover:text-teal-600"
                  }`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="mt-6 text-[#000000] text-4 leading-relaxed space-y-4 ">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi scelerisque euismod rutrum. Duis ac porta arcu. Nam sapien eros, gravida sit amet tristique nec, faucibus a urna. Integer vitae velit vulputate, rhoncus erat a, tincidunt metus. Curabitur tellus quam, viverra at leo vitae, bibendum iaculis sapien. Aliquam luctus velit lacus, et dapibus leo pulvinar in. Nulla euismod,   Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi scelerisque euismod rutrum. Duis ac porta arcu. Nam sapien eros, gravida sit amet tristique nec, faucibus a urna. Integer vitae velit vulputate, rhoncus erat a, tincidunt metus. Curabitur tellus quam, viverra at leo vitae, bibendum iaculis sapien. Aliquam luctus velit lacus, et dapibus leo pulvinar in.
            </p>
            <p>


              Nulla euismod,Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi scelerisque euismod rutrum. Duis ac porta arcu. Nam sapien eros, gravida sit amet tristique nec, faucibus a urna. Integer vitae velit vulputate, rhoncus erat a, tincidunt metus. Curabitur tellus quam, viverra at leo vitae, bibendum iaculis sapien. Aliquam luctus velit lacus, et dapibus leo pulvinar in. Nulla euismod
            </p>
          </div>


          {/* Motor Specification */}
          <div className="mt-8">
            <h3 className="text-xl cursor-pointer font-semibold text-[#000000] border-b-2 border-teal-600 inline-block pb-1 mb-4">
              Motor Specification
            </h3>

            <ul className="grid grid-cols-1 gap-y-4 text-[#000000]">
              {specs.map((item, i) => (
                <li
                  key={i}
                  className="grid grid-cols-[300px_1fr] items-center text-base"
                >
                  <span className="font-md">{item.label}:</span>
                  <span className="text-[#000000] text-lg">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>


          {/* Customer Review */}
          <div className="pt-12 flex gap-20">
            <div className="">
              <h3 className="text-xl font-semibold text-[#000000] mb-4">
                Customer Review
              </h3>
              <div className="flex items-center mt-4">
                <span className="text-yellow-500 text-2xl">★</span>
                <span className="text-yellow-500 text-2xl">★</span>
                <span className="text-yellow-500 text-2xl">★</span>
                <span className="text-yellow-500 text-2xl">★</span>
                <span className="text-[#D9D9D9] text-2xl">★</span>

                <span className="text-gray-800 font-medium ml-2">4 out of 5</span>
              </div>
              <p className="text-[#000000] text-lg mt-4">Based on 300 reviews</p>
            </div>
            <div className="w-[500px]">
              {ratings.map((rating) => (
                <div key={rating.stars} className="flex items-center mb-2 space-x-4">
                  <span className="w-4 text-sm text-gray-600">{rating.stars}<span className="text-yellow-500 ml-1">★</span></span>
                  <div className="w-2/3 bg-gray-200 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-yellow-400 h-2 rounded-full"
                      style={{ width: `${(rating.count / 200) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-gray-600 text-sm">{rating.count}</span>
                </div>
              ))}
            </div>
          </div>
        </section>


      </section>



      {/* Search Review */}


      <section className="bg-[#F1FFFB]     px-12  ">
        {/* Search + Filter + Button */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4    border-b-2 border-t-2  pt-7 pb-7 mb-5">
          <div className="flex items-center border-2 rounded-md bg-[#F1FFFBs] px-3 w-full md:w-[400px] lg:w-[550px] md:h-[45px] lg:h-[49px]">
            <input
              type="text"
              placeholder="Search reviews"
              className="outline-none  flex-1 text-[#000000] text-lg"
            />
            <Search className="text-gray-500 mr-2" size={22} />

          </div>


          <div className="flex items-center gap-3">
            <div className="relative">
              <select className="appearance-none border-2 rounded-sm px-3 py-2 text-sm text-[#7F7878] focus:outline-none h-[55px] w-[195px] pr-8">
                <option>Newest first</option>
                <option>Oldest first</option>
                <option>Highest rating</option>
                <option>Lowest rating</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-[#292D32] pointer-events-none" />
            </div>

            <button className="bg-[#16414D] text-white px-4 py-2 rounded-md hover:bg-[#174856] h-[55px] w-[190px] cursor-pointer">
              Write a review
            </button>
          </div>
        </div>

        {/* Reviews */}
        <div className="space-y-8 border-b-3">
          {reviews.map((review) => (
            <div key={review.id} className=" pb-6 ">
              <div className="flex justify-between text-lg text-gray-500 mb-2 ">
                <p>
                  About <span className="font-semibold text-gray-800">{review.about}</span>
                </p>
                <p>{review.date}</p>
              </div>

              <div className="flex items-center space-x-1 text-lg text-[#FF9E0D] mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>

              <h4 className="font-semibold text-gray-900">{review.title}</h4>
              <p className="text-gray-600 mt-1">{review.text}</p>

              <div className="flex items-center mt-2 text-sm text-gray-700 ">
                <User className="mr-2 text-gray-500" size={18} />
                <span className="font-semibold">{review.name}</span>
                {review.verified && (
                  <span className="ml-2 text-gray-500 ">Verified Customer</span>
                )}
              </div>


            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="flex justify-start mt-8 ">
          <button className="bg-[#08FAC2] text-[#16414D] px-6 py-2 font-medium rounded-md hover:bg-[#07c48a] h-10 cursor-pointer">
            Load More
          </button>
        </div>
      </section>



      {/* Frequently Asked Questions */}



      <section className="  lg:py-6 p-12  bg-[#F1FFFB]">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-gray-900 mb-10">
          Frequently Asked Questions
        </h2>
        {/* FAQ Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Row 1 */}
          <div className="flex justify-between items-center bg-[#FEFEFE] rounded-lg px-6 py-4 text-[#000000] hover:bg-green-100 cursor-pointer transition-all duration-300">
            <p className="text-base font-medium">
              Lorem Ipsum is simply dummy text of the printing
            </p>
            <span className="text-2xl font-semibold text-[#292D32]"><GoArrowDown />
            </span>
          </div>
          <div className="flex justify-between items-center bg-[#FEFEFE] rounded-lg px-6 py-4 text-[#000000] hover:bg-green-100 cursor-pointer transition-all duration-300">
            <p className="text-base font-medium">
              Lorem Ipsum is simply dummy text of the printing
            </p>
            <span className="text-2xl font-semibold text-[#292D32]"><GoArrowDown />
            </span>
          </div>
          {/* Row 2 */}
          <div className="flex justify-between items-center bg-[#FEFEFE] rounded-lg px-6 py-4 text-[#000000] hover:bg-green-100 cursor-pointer transition-all duration-300">
            <p className="text-base font-medium">
              Lorem Ipsum is simply dummy text of the printing
            </p>
            <span className="text-2xl font-semibold text-[#292D32]"><GoArrowDown />
            </span>
          </div>

          <div className="flex justify-between items-center bg-[#FEFEFE] rounded-lg px-6 py-4 text-[#000000] hover:bg-green-100 cursor-pointer transition-all duration-300">
            <p className="text-base font-medium">
              Lorem Ipsum is simply dummy text of the printing
            </p>
            <span className="text-2xl font-semibold text-[#292D32]"><GoArrowDown />
            </span>
          </div>

          {/* Row 3 */}
          <div className="flex justify-between items-center bg-[#FEFEFE] rounded-lg px-6 py-4 text-[#000000] hover:bg-green-100 cursor-pointer transition-all duration-300">
            <p className="text-base font-medium">
              Lorem Ipsum is simply dummy text of the printing
            </p>
            <span className="text-2xl font-semibold text-[#292D32]"><GoArrowDown />
            </span>
          </div>

          <div className="flex justify-between items-center bg-[#FEFEFE] rounded-lg px-6 py-4 text-[#000000] hover:bg-green-100 cursor-pointer transition-all duration-300">
            <p className="text-base font-medium">
              Lorem Ipsum is simply dummy text of the printing
            </p>
            <span className="text-2xl font-semibold text-[#292D32]"><GoArrowDown />
            </span>
          </div>
        </div>
      </section>



      {/* Related Product */}



      <section className="py-10 px-12 bg-white">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Related Product
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-200 shadow-md hover:shadow-md transition-shadow duration-300 p-4"
            >
              {/* Image */}
              <div className="flex justify-center w-[300px] h-[220px]">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={160}
                  height={160}
                  className="object-contain"
                />
              </div>


              {/* Title & Rating */}
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[20px] font-semibold text-[#141414]">
                  {product.name}
                </h3>
                <div className="flex items-center  font-semibold text-md text-[#000000]">
                  <span className="text-[#EE940F]"><Star className="w-4 h-4  mr-1" /></span>
                  {product.rating}
                </div>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-3  text-[#000000] mb-4 border-b-2 border-t-2 ">
                <div>
                  <p className=" ">TOP SPEED</p>
                  <p className="font-bold">{product.topSpeed}</p>
                </div>
                <div>
                  <p className="">RECHARGING</p>
                  <p className="font-bold">{product.recharging}</p>
                </div>
                <div className="ml-5">
                  <p className="">WARRANTY</p>
                  <p className="font-bold">{product.warranty}</p>
                </div>
              </div>

              {/* Button and Price */}
              <div className="flex items-end justify-between">
                <button className="w-[123px] bg-[#0F303D] hover:bg-[#1F5862] text-white py-2 rounded-md font-medium transition-colors">
                  Enquiry Now
                </button>

                <div className="text-right">
                  <p className="text-[#605D5D] text-sm mr-[63px]">Price</p>
                  <p className="font-semibold text-gray-900">
                    <span className="line-through text-[#A19E9E] mr-1">
                      {product.oldPrice}
                    </span>
                    {product.newPrice}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </section>


    </>
  )
}
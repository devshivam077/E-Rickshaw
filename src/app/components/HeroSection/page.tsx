"use client";

import Image from "next/image";
import React from "react";
import { SlArrowRight,SlArrowLeft } from "react-icons/sl";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"; 
import Section from "../Section/page";

const HeroSection = () => {
  const slides = [
    {
      title: "SIMPLIFY YOUR RIDE",
      subtitle: "Designed for the Urban Hustle",
      desc: "Ditch the stress of daily traffic. Glide through your commute with an electric scooter built for comfort, speed, and convenience.",
      image: "/auto_img.png",
      motor: "/motor_img.png",
      bg: "/background_img.png",
    },
    {
      title: "SIMPLIFY YOUR RIDE",
      subtitle: "Designed for the Urban Hustle",
      desc: "Ditch the stress of daily traffic. Glide through your commute with an electric scooter built for comfort, speed, and convenience.",
      image: "/scooter-img.png",
      motor: "/motor_img.jpg",
      bg: "/background_img.png",
    },
    {
      title: "SIMPLIFY YOUR RIDE",
      subtitle: "Designed for the Urban Hustle",
      desc: "Ditch the stress of daily traffic. Glide through your commute with an electric scooter built for comfort, speed, and convenience.",
      image: "/Bike-img.png",
      motor: "/charger-img.jpg",
      bg: "/background_img.png",
    }
  ];

  return (

    <>
    <div className="w-full bg-[radial-gradient(circle_at_56.74%49.19%,#246670_31.73%,_#0D2B38_100%)] py-10">
      <Carousel className="w-full">
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={index}>
              <div className="flex flex-col md:flex-row justify-between items-center w-full px-10 py-20 gap-6">
                {/* Left Div */}
                <div className="w-full md:w-1/3 text-white p-6 rounded-lg">
                  <h2 className="font-poppins font-medium text-[24px] leading-[100%]">
                    {slide.subtitle}
                  </h2>
                  <h1 className="font-poppins font-semibold text-[40px] leading-[70px] mt-2">
                    {slide.title}
                  </h1>
                  <p className="font-poppins font-normal text-[16px] leading-relaxed mt-2">
                    {slide.desc}
                  </p>
                  <button className="mt-6 bg-teal-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-teal-600 transition-colors">
                    Enquiry Now
                  </button>
                </div>

                {/* Center Div */}
                <div className="relative w-full md:w-1/3 h-96 flex items-center justify-center text-white rounded-lg overflow-hidden">
                  <Image
                    src={slide.bg}
                    alt="background_img"
                    fill
                    className="object-cover opacity-20 z-0 "
                    priority
                  />
                  <Image
                    src={slide.image}
                    alt="Hero Banner"
                    fill
                    className="object-cover z-20 scale-x-[-1] "
                    priority
                  />
                  <div className="absolute bottom-5 right-5 z-20">
                    <Image
                      src={slide.motor}
                      alt="motor_img"
                      width={179}
                      height={179}
                      className="rounded-full object-cover shadow-lg "
                      priority
                    />
                  </div>
                </div>

                {/* Right Div */}
                <div className="relative w-full md:w-1/3 flex items-center justify-center h-96 rounded-lg text-white overflow-hidden">
                  <div className="absolute h-[432px] w-[263px] bg-[#173640]/80 rounded-lg flex flex-col items-start justify-center px-10 py-6 space-y-4 shadow-lg ">
                    <div>
                      <h2 className="text-2xl font-semibold">50 KPH</h2>
                      <p className="text-sm text-gray-300">TOP SPEED</p>
                    </div>
                    <div>
                      <h2 className="text-2xl font-semibold">80 KG</h2>
                      <p className="text-sm text-gray-300">NET WEIGHT</p>
                    </div>
                    <div>
                      <h2 className="text-2xl font-semibold">05 HRS</h2>
                      <p className="text-sm text-gray-300">RECHARGING</p>
                    </div>
                    <div>
                      <h2 className="text-2xl font-semibold">02 YRS</h2>
                      <p className="text-sm text-gray-300">WARRANTY</p>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4 mt-6">
          <CarouselPrevious className="absolute left-0 -translate-y-1/2  h-[71px] w-[71px] cursor-pointer ">
             <SlArrowLeft className="" size={80}/> 
          </CarouselPrevious>
          <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2  h-[71px] w-[71px] cursor-pointer  transition-transform">
             <SlArrowRight size={80}/> 
          </CarouselNext>
        </div>
      </Carousel>

    </div>
<Section/>

    </>
  );
};

export default HeroSection;

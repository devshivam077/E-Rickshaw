import HeroSection from "../HeroSection/page"
import { Star, ChevronLeft, ChevronRight, Minus, Plus, ChevronDown, } from "lucide-react";
import Image from "next/image";



import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import RickshawsSlider from "../RickshawsSlider/page";
export default function Section() {





  const customers = [
    {
      name: "Bernadette Smith",
      role: "Assistant Manager",
      image: "/slide1.jpg",
      text: "Sunt dolor aliquip consectetur laborum incididunt tempor irure veniam amet et nostrud.",
      rating: 5,
    },
    {
      name: "Bernadette Smith",
      role: "Assistant Manager",
      image: "/slide1.jpg",
      text: "Sunt dolor aliquip consectetur laborum incididunt tempor irure veniam amet et nostrud.",
      rating: 5,
    },
    {
      name: "Bernadette Smith",
      role: "Assistant Manager",
      image: "/slide1.jpg",
      text: "Sunt dolor aliquip consectetur laborum incididunt tempor irure veniam amet et nostrud.",
      rating: 5,
    },
    {
      name: "Bernadette Smith",
      role: "Assistant Manager",
      image: "/slide1.jpg",
      text: "Sunt dolor aliquip consectetur laborum incididunt tempor irure veniam amet et nostrud.",
      rating: 5,
    },
  ];











  const articles = [
    { id: 1, img: "/auto1_img.jpg", title: "The future of...", date: "18 May 2025" },
    { id: 2, img: "/scooty1_img.jpg", title: "The future of...", date: "18 May 2025" },
    { id: 3, img: "/auto1_img.jpg", title: "The future of...", date: "18 May 2025" },
    { id: 4, img: "/scooty_img.jpg", title: "The future of...", date: "18 May 2025" },
  ]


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



  const images = [
    "/img1.png",
    "/img2.png",
    "/img3.png",
    "/img4.png",
    "/img5.png",
  ];

  const images2 = [
    "/img1.png",
    "/img2.png",
    "/img3.png",
    "/img4.png",
    "/img5.png",
  ];


  const slideProduct = [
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
    {
      name: "Suspension & Steering",
      image: "/Suspension & Steering.png",
      topSpeed: "50 KPH",
      recharging: "05 HRS",
      warranty: "02 YR",
      oldPrice: "₹7500",
      newPrice: "₹6500",
      rating: 4.5,
    }, {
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
      <div>

        {/* Our Top Selling Product */}

        <section className="py-10 px-12 bg-white">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Our Top selling Product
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



        <RickshawsSlider />


        <section className="bg-gradient-to-b from-white to-green-50 py-12 p-12  ">

          <button
            className="bg-emerald-400 hover:bg-emerald-500 text-black font-semibold px-7 py-3 rounded-full shadow-md transition duration-300 mb-4 ">
            Spark Change
          </button>
          <div className="   mx-auto  md:gap-8 sm:gap-8    ">
            {/* <!-- Title --> */}
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">Advanced Features</h2>

            {/* <!-- Features Grid --> */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 text-4xl font-bolds items-center  relative text-center  ">

              {/* <!-- Left Features --> */}
              <div className="space-y-10 text-left">
                {/* <!-- Feature 1 --> */}
                <div className="flex items-start space-x-4">
                  <div className="bg-cyan-900 text-white p-3 rounded-lg">
                    ⚡
                  </div>
                  <div>
                    <h3 className="font-bold text-lg  font-large text-[#181818]">Electric Drive</h3>
                    <p className="text-gray-600 text-sm">
                      Sunt dolor aliquip consectetur laborum incididunt tempor irure veniam amet et nostrud.
                    </p>
                  </div>
                  <span className="ml-auto text-gray-400 font-semibold text-lg">01</span>
                </div>

                {/* <!-- Feature 2 --> */}
                <div className="flex items-start space-x-4">
                  <div className="bg-cyan-900 text-white p-3 rounded-lg">
                    🔇
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-[#181818]">Silent Power</h3>
                    <p className="text-gray-600 text-sm">
                      Sunt dolor aliquip consectetur laborum incididunt tempor irure veniam amet et nostrud.
                    </p>
                  </div>
                  <span className="ml-auto text-gray-400 font-semibold text-lg">02</span>
                </div>
              </div>

              {/* <!-- Center Logo --> */}

              <div className="flex justify-center items-center">
                <div className="relative  ">
                  <div className="absolute inset-0 rounded-full bg-green-400 blur-3xl opacity-30 "></div>
                  <img src="/background_img.png" alt="EV Logo" className="relative   object-cover "></img>
                </div>
              </div>

              {/* <!-- Right Features --> */}
              <div className="space-y-10 text-right">
                {/* <!-- Feature 3 --> */}
                <div className="flex items-start justify-end space-x-4">
                  <span className="text-gray-400 font-semibold text-lg">03</span>
                  <div>
                    <h3 className="font-bold text-lg"><a href="#" className="text-[#181818] size-2">Zero Emissions</a></h3>
                    <p className="text-gray-600 text-sm">
                      Sunt dolor aliquip consectetur laborum incididunt tempor irure veniam amet et nostrud.
                    </p>
                  </div>
                  <div className="bg-cyan-900 text-white p-3 rounded-lg">
                    🌿
                  </div>
                </div>

                {/* <!-- Feature 4 --> */}
                <div className="flex items-start justify-end space-x-4">
                  <span className="text-gray-400 font-semibold text-lg">04</span>
                  <div>
                    <h3 className="font-bold text-lg text-[#181818]">Longer Range</h3>
                    <p className="text-gray-600 text-sm">
                      Sunt dolor aliquip consectetur laborum incididunt tempor irure veniam amet et nostrud.
                    </p>
                  </div>
                  <div className="bg-cyan-900 text-white p-3 rounded-lg">
                    🛣️
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>




        <section className=" bg-[#F1FFFB] text-gray-800 py-12 p-12">
          <div className=" mx-auto  grid grid-cols-1 md:grid-cols-3 gap-8  rounded-lg">

            {/* <!-- Left Section: Call to Action --> */}
            <div className="flex flex-col justify-center items-start space-y-4">
              <button
                className="bg-[#CDCDCD] hover:bg-emerald-500 text-black font-semibold px-6 py-2 rounded-full shadow-md transition duration-300 cursor-pointer">
                Use Electric
              </button>
              <h1 className="text-4xl text-[#000000]  font-bold">
                For a Cleaner,<br></br><span className="6">and Brighter</span>  <br></br> <span className="mt-3">Future</span></h1>
            </div>

            {/* <!-- Middle Section: Why Choose Us --> */}
            <div>
              <h2 className="text-xl font-semibold mb-4 text-blue-500">Why Choose Us</h2>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-8 h-8 flex items-center justify-center bg-blue-100 text-blue-600 font-bold rounded-full mr-3">1</div>
                  <p>Sunt dolor aliquip consectetur laborum incididunt tempor.</p>
                </li>
                <li className="flex items-start">
                  <div className="w-8 h-8 flex items-center justify-center bg-blue-100 text-blue-600 font-bold rounded-full mr-3">2</div>
                  <p>Sunt dolor aliquip consectetur laborum incididunt tempor.</p>
                </li>
                <li className="flex items-start">
                  <div className="w-8 h-8 flex items-center justify-center bg-blue-100 text-blue-600 font-bold rounded-full mr-3">3</div>
                  <p>Sunt dolor aliquip consectetur laborum incididunt tempor.</p>
                </li>
              </ul>
            </div>

            {/* <!-- Right Section: Our Advantages --> */}
            <div>
              <h2 className="text-xl font-semibold mb-4 text-green-500">Our Advantages</h2>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-8 h-8 flex items-center justify-center bg-green-100 text-green-600 font-bold rounded-full mr-3">1</div>
                  <p>Fugiat amet dolore elit irure in ad ad voluptate nostrud.</p>
                </li>
                <li className="flex items-start">
                  <div className="w-8 h-8 flex items-center justify-center bg-green-100 text-green-600 font-bold rounded-full mr-3">2</div>
                  <p>Fugiat amet dolore elit irure in ad ad voluptate nostrud.</p>
                </li>
                <li className="flex items-start">
                  <div className="w-8 h-8 flex items-center justify-center bg-green-100 text-green-600 font-bold rounded-full mr-3">3</div>
                  <p>Fugiat amet dolore elit irure in ad ad voluptate nostrud.</p>
                </li>
              </ul>
            </div>
          </div>
        </section>




        <section className="py-10 px-12 bg-white">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Move Over CNG Auto To <br /> E-Rickshaw
          </h2>
          <div>
            <Carousel className="w-full">
              <CarouselContent className="py-4">
                {slideProduct.map((product, index) => (
                  <CarouselItem
                    key={index}
                    className="sm:basis-1/2 md:basis-1/4 lg:basis-1/4"
                  >
                    <div className="bg-white rounded-xl border border-gray-200 shadow-md hover:shadow-md transition-shadow duration-300 p-4">

                      {/* Image */}
                      <div className="flex justify-center w-full h-[220px]">
                        <Image
                          src={product.image}
                          alt={product.name}
                          width={160}
                          height={160}
                          className="object-contain"
                        />
                      </div>

                      {/* Title & Rating */}
                      <div className="flex items-center justify-between mb-2 mt-2">
                        <h3 className="text-[20px] font-semibold text-[#141414]">
                          {product.name}
                        </h3>
                        <div className="flex items-center font-semibold text-md text-[#000000]">
                          <span className="text-[#EE940F]">
                            <Star className="w-4 h-4 mr-1" />
                          </span>
                          {product.rating}
                        </div>
                      </div>

                      {/* Info Grid */}
                      <div className="grid grid-cols-3 text-[#000000] mb-4 border-b-2 border-t-2 py-2">
                        <div>
                          <p>TOP SPEED</p>
                          <p className="font-bold">{product.topSpeed}</p>
                        </div>
                        <div>
                          <p>RECHARGING</p>
                          <p className="font-bold">{product.recharging}</p>
                        </div>
                        <div className="ml-5">
                          <p>WARRANTY</p>
                          <p className="font-bold">{product.warranty}</p>
                        </div>
                      </div>

                      {/* Button & Price */}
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
                  </CarouselItem>
                ))}
              </CarouselContent>

              {/* Buttons */}
              <CarouselPrevious />
              <CarouselNext />
            </Carousel></div>
        </section>



        {/* Discover Products */}


        <section className="bg-green-50 text-gray-800 font-sans p-12 py-12">
          <div className=" mx-auto ">
            {/* Welcome Badge */}
            <span className="inline-block bg-teal-400 text-white text-sm font-semibold px-4 py-2 rounded-full mb-4">
              Welcome
            </span>

            {/* <!-- Heading --> */}
            <h2 className="text-3xl font-bold mb-10">Discover Products</h2>

            {/* <!-- Cards Grid --> */}
            <div className="grid  sm:grid-cols-1 *:grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8">
              {/* <!-- Card 1 --> */}
              <div className="">
                <div className=" mb-4 w-12 h-12 flex items-center justify-center bg-teal-900 text-white rounded-md">
                  {/* <!-- Book Icon --> */}
                  📘
                </div>
                <h3 className="font-semibold text-lg">Vehicles Catalog</h3>
                <p className="text-sm text-gray-600 mt-2">
                  Sunt dolor aliquip consectetur laborum incididunt tempor irure veniam amet et nostrud.
                                    Sunt dolor aliquip consectetur laborum incididunt tempor irure veniam amet et nostrud.

                </p>
              </div>

              {/* <!-- Card 2 --> */}
              <div className="">
                <div className=" mb-4 w-12 h-12 flex items-center justify-center bg-teal-900 text-white rounded-md">
                  {/* <!-- Phone Icon --> */}
                  📞
                </div>
                <h3 className="font-semibold text-lg">Schedule a Testdrive</h3>
                <p className="text-sm text-gray-600 mt-2">
                  Sunt dolor aliquip consectetur laborum incididunt tempor irure veniam amet et nostrud.                  Sunt dolor aliquip consectetur laborum incididunt tempor irure veniam amet et nostrud.

                </p>
              </div>

              {/* <!-- Card 3 --> */}
              <div className="">
                <div className=" mb-4 w-12 h-12 flex items-center justify-center bg-teal-900 text-white rounded-md"> 🏢


                  {/* <!-- Building Icon --> */}
                </div>
                <h3 className="font-semibold text-lg">Find Store Near You</h3>
                <p className="text-sm text-gray-600 mt-2">
                  Sunt dolor aliquip consectetur laborum incididunt tempor irure veniam amet et nostrud.
                                    Sunt dolor aliquip consectetur laborum incididunt tempor irure veniam amet et nostrud.

                </p>
              </div>
            </div>
          </div>
        </section>





     <section className="py-12 px-6 md:px-16 bg-white">
      <h2 className="text-3xl font-bold text-gray-900 mb-10">
        Our Happy Customers
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {customers.map((c, i) => (
          <div
            key={i}
            className="bg-white border rounded-2xl shadow-sm p-6 flex flex-col gap-4"
          >
            <div className="flex items-center gap-3">
              <img
                src={c.image}
                alt="profile"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h4 className="text-lg font-semibold text-[#000000]">{c.name}</h4>
                <p className="text-sm text-[#000000]">{c.role}</p>
              </div>
            </div>

            <div className="flex text-yellow-500">
              {"★".repeat(c.rating)}
            </div>

            <p className="text-gray-600 text-sm leading-relaxed">{c.text}</p>
          </div>
        ))}
      </div>
    </section> 











        <section className="py-12 p-12 ">
          {/* Heading */}
          <h2 className="text-3xl font-bold text-[#181818] mb-8 text-left">
            Most Recent Article
          </h2>

          {/* Responsive grid layout */}
          <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {articles.map((article) => (
              <div
                key={article.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden"
              >
                {/* Image */}
                <img
                  src={article.img}
                  alt={article.title}
                  className="w-full h-56 object-cover"
                />

                {/* Card content */}
                <div className="p-4">
                  <p className="text-sm text-gray-500 mb-1">{article.date}</p>
                  <h3 className="font-semibold text-lg text-gray-800 mb-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Sunt dolor aliquip consectetur laborum incididunt tempor irure veniam amet et nostrud.
                  </p>
                  <button className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
                    Read More →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex   justify-between">
            <div className=" flex items-center bg-gradient-to-r from-[#246670] to-[#0D2B38] text-white pl-12  lg:w-[1020px] lg:h-[223px]   ">
              {/* Left Text Section */}
              <div className="md:w-1/2 space-y-4  rounded-tl-[40px] ">
                <h2 className="text-3xl font-bold">Designed for our roads</h2>
                <p className="text-lg">
                  Ditch the stress of daily traffic. Glide through your commute with an electric scooter.
                </p>
                <button className="bg-[#08FAC2] hover:bg-green-600 cursor-pointer text-white font-semibold py-2 px-4 rounded">
                  Enquiry Now
                </button>
              </div>
            </div>



            <div className="lg:h-[223px] lg:w-[400px] ">
              <img
                src="/img6_n.jpg"
                alt="Electric Scooter"
                className="w-full h-full object-cover rounded-tl-[40px]"
              />
            </div>
          </div>
        </section>
        <section className="py-12 p-12  bg-white">
          {/* Heading */}
          <h2 className="text-3xl font-bold text-gray-900 mb-10">
            Frequently Asked Questions
          </h2>
          {/* FAQ Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Row 1 */}
            <div className="flex justify-between items-center bg-green-50 rounded-lg px-6 py-4 text-gray-700 hover:bg-green-100 cursor-pointer transition-all duration-300">
              <p className="text-base font-medium">
                Lorem Ipsum is simply dummy text of the printing
              </p>
              <span className="text-2xl font-semibold text-gray-400">▼</span>
            </div>
            <div className="flex justify-between items-center bg-green-50 rounded-lg px-6 py-4 text-gray-700 hover:bg-green-100 cursor-pointer transition-all duration-300">
              <p className="text-base font-medium">
                Lorem Ipsum is simply dummy text of the printing
              </p>
              <span className="text-2xl font-semibold text-gray-400">▼</span>
            </div>
            {/* Row 2 */}
            <div className="flex justify-between items-center bg-green-50 rounded-lg px-6 py-4 text-gray-700 hover:bg-green-100 cursor-pointer transition-all duration-300">
              <p className="text-base font-medium">
                Lorem Ipsum is simply dummy text of the printing
              </p>
              <span className="text-2xl font-semibold text-gray-400">▼</span>
            </div>

            <div className="flex justify-between items-center bg-green-50 rounded-lg px-6 py-4 text-gray-700 hover:bg-green-100 cursor-pointer transition-all duration-300">
              <p className="text-base font-medium">
                Lorem Ipsum is simply dummy text of the printing
              </p>
              <span className="text-2xl font-semibold text-gray-400">▼</span>
            </div>

            {/* Row 3 */}
            <div className="flex justify-between items-center bg-green-50 rounded-lg px-6 py-4 text-gray-700 hover:bg-green-100 cursor-pointer transition-all duration-300">
              <p className="text-base font-medium">
                Lorem Ipsum is simply dummy text of the printing
              </p>
              <span className="text-2xl font-semibold text-gray-400">▼</span>
            </div>

            <div className="flex justify-between items-center bg-green-50 rounded-lg px-6 py-4 text-gray-700 hover:bg-green-100 cursor-pointer transition-all duration-300">
              <p className="text-base font-medium">
                Lorem Ipsum is simply dummy text of the printing
              </p>
              <span className="text-2xl font-semibold text-gray-400">▼</span>
            </div>
          </div>
        </section>


        {/* <!-- Footer Section --> */}

      </div>
    </>
  );
}



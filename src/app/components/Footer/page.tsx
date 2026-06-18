// export default function Footer() {
//     return(
//         <section className="bg-gray-100 text-[#FFFFFF] w">
//         <footer className="bg-[#2B2B2B] mt-10 border-t border-gray-300 ">
//           <div className="max-w-7xl mx-auto px-6 py-10 ml-[350px] mr-[50px] items-center">

//             {/* Subscription Box  */}
//             {/* 
//             <div className="bg-teal-600 text-white p-6 rounded-lg mb-10">
//               <h2 className="text-xl font-semibold mb-2">Sign up for Electric vehicle, news & insights</h2>
//               <form className="flex flex-col sm:flex-row  gap-4">
//                 <input
//                   type="email"
//                   placeholder="Email Address"
//                   className="px-4 py-2 rounded w-full sm:w-1/2 text-gray-800"
//                 />
//                 <button
//                   type="submit"
//                   className="bg-white text-teal-600 px-6 py-2 rounded hover:bg-gray-100 font-semibold"
//                 >
//                   Subscribe
//                 </button>
//               </form>
//             </div> */}

//             {/* Contact Options */}
//             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 text-sm">
//               <div>📱 Chat on WhatsApp: <span className="font-medium">+91 854789654</span></div>
//               <div>📞 Customer Support: <span className="font-medium">+91 9999077311</span></div>
//               <div>✉️ Write Us: <span className="font-medium">info@itsolutions.co.in</span></div>
//             </div>

//             {/* Footer Columns */}
//             <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
//               {/* About Us */}
//               <div>
//                 <h3 className="font-semibold mb-2 ">About Us</h3>
//                 <p className="opacity-85">Sunt dolor aliqua consectetur laborum incididunt tempor iure veniam amet et nostrud.</p>
//                 <p className="mt-2 opacity-85">Sunt dolor aliqua consectetur laborum incididunt tempor iure veniam amet et nostrud.</p>
//                 <p className="mt-2 opacity-85">Sunt dolor aliqua consectetur laborum incididunt tempor iure veniam amet et nostrud.</p>
//               </div>

//               {/* Useful Links */}
//               <div>
//                 <h3 className="font-semibold mb-2">Useful Links</h3>
//                 <ul className="space-y-1">
//                   <li><a href="#" className="hover:underline opacity-70">Link 1</a></li>
//                   <li><a href="#" className="hover:underline opacity-70">Link 2</a></li>
//                   <li><a href="#" className="hover:underline opacity-70">Link 3</a></li>
//                   <li><a href="#" className="hover:underline opacity-70">Link 4</a></li>
//                 </ul>
//               </div>

//               {/* Quick Links */}
//               <div>
//                 <h3 className=" font-semibold mb-2">Quick Links</h3>
//                 <ul className="space-y-1 opacity-70">
//                   <li><a href="#" className="hover:underline"></a>About Us</li>
//                   <li><a href="#" className="hover:underline">Contact Us</a></li>
//                   <li><a href="#" className="hover:underline">Customer Review</a></li>
//                   <li><a href="#" className="hover:underline">Blog</a></li>
//                 </ul>
//               </div>

//               {/* Address */}
//               <div>
//                 <h3 className="font-semibold mb-2 ">Address</h3>
//                 <p className="opacity-70">📍 1747 Iacad bogh Road, New Delhi, Delhi</p>
//                 <p className="opacity-70">📧 info@itsolutions.co.in</p>
//                 <p className="opacity-70">🏢 Offices: New Delhi, London, Boston</p>
//               </div>
//             </div>
//           </div>

//           {/* Bottom Bar */}
//           <div className="bg-black text-white text-sm py-4 px-6  flex-col sm:flex-col  grid justify-between items-center rounded-t-2xl h-[117px] ml-[180px] mr-[145px] ">
//             <div className="flex gap-4 mb-2 sm:mb-0 opacity-40">
//               <a href="#" className="hover:underline">Terms & Conditions</a>
//               <a href="#" className="hover:underline ">Privacy Policy</a>
//             </div>
//             <div className="opacity-40">© Copyright 2025 All Right Reserved.</div>
//           </div>
//         </footer>
//       </section>
//     )
// }




import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaTwitter,
  FaWhatsapp,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const Footer: React.FC = () => {
  return (
    <>
      <section className="absoulte   pt-[50px]">
        <div className="flex justify-end gap-50 pr-[50px] pb-[30px]">
          <div className="flex gap-2">
            <p>
              <FaWhatsapp size={40} />
            </p>
            <div className="gap-5">
              <h1>Chat on What's App</h1>
              <p>‪+91 8574859654‬</p>
            </div>
          </div>
          <div className="flex gap-2">
            <p>
              <FaPhoneAlt size={40} />
            </p>
            <div>
              <h1>Chat on What's App</h1>
              <p>‪+91 8574859654‬</p>
            </div>
          </div>
          <div className="flex gap-2">
            <p>
              <MdEmail size={40} />
            </p>
            <div>
              <h1>Chat on What's App</h1>
              <p>‪+91 8574859654‬</p>
            </div>
          </div>
        </div>
        {/* About section */}
        <div className="bg-[#2B2B2B] text-white mb-5 relative pr-[42px] ">
          {/* Subsribe form  */}
          <div className="flex absolute -top-24 w-8 h-[330px] px-15">
            <div className="text-black bg-[#08FAC2] rounded-sm p-5 border-[1px]-white">
              <p>
                <MdEmail size={45} className="mb-4" />
              </p>
              <h1 className="mb-4 font-semibold">
                Sign up for Electric vehicle, news & insights
              </h1>
              <label htmlFor="email" className="font-semibold">
                Email Address
              </label>
              <input
                type="text"
                id="email"
                placeholder="Email Address"
                className="bg-white rounded-lg p-2 mb-4"
              />
              <button className="text-white p-2 px-6 bg-[#16414D] rounded-sm">
                Subscribe
              </button>
            </div>
          </div>
          <div className="flex justify-end gap-5 p-5 mb-15">
            <div className="w-90">
              <h1 className="font-bold mb-5">About Us</h1>
              <p className="mb-8">
                Sunt dolor aliquip consectetur<br></br> laborum incididunt temporirure <br></br>
                veniam amet et nostrud.
              </p>
              <p className="mb-8">
                Sunt dolor aliquip consectetur<br></br> laborum incididunt temporirure <br></br>
                veniam amet et nostrud.
              </p>
            </div>
            <div>
              <h1 className="font-bold mb-5">Useful Links</h1>
              <div className="opacity-70 mb-2">
               <p><a href="/">Link 1</a></p>
               <p className="pt-3"><a href="/">Link 2</a></p>
               <p className="pt-3"><a href="/">Link 3</a></p>
               <p className="pt-3"><a href="/">Link 4</a></p>
               <p className="pt-3"><a href="/">Link 5</a></p>


              </div>
            </div>
            <div>
              <h1 className="font-bold mb-5">Quick Links</h1>
              <div className="opacity-70">


             
              <p><a href="/">About Us</a></p>
               <p className="pt-3"><a href="/">Contact Us</a></p>
               <p className="pt-3"><a href="/">customer Review</a></p>
               <p className="pt-3"><a href="/">Blog</a></p>

              </div>
            </div>
            <div className="w-80">
              <h1 className="font-bold mb-5">Contact with Us</h1>

              <p className="opacity-70"><span className="text-lg">Address :</span> 71/4 karol bagh Road, New Delhi, Delhi - 110055</p>
              <p className="opacity-70 mt-5">
               <span className="text-lg"> Support Mail :</span> info@infosolutions.co.in head offices: New Delhi,
                London, Boston{" "}
              </p>
            </div>
          </div>
          <div className="flex justify-center h-[100px]">
            <div className="flex justify-between w-[80%] text-[#FFFFFF] opacity-70  rounded-t-2xl bg-[#000000] p-4">
              <p >
                Terms & Conditions <span className="ml-[45px]">Privacy Policy</span>
                <br></br>
                 <p className="mt-2">
                &copy; {new Date().getFullYear()} My Website. All rights
                reserved.
              </p>
              </p>
             
              <div className="flex flex-wrap items-center justify-center gap-3">
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/shivam-yadav-927173256/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 text-[#FFFFFF] rounded-full border-1 border-white hover:scale-110 transition-transform duration-200"
                >
                  <FaLinkedinIn size={22} />
                </a>

                {/* Facebook */}
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 border-1 border-white text-[#FFFFFF] rounded-full hover:scale-110 transition-transform duration-200"
                >
                  <FaFacebook size={22} />
                </a>

                {/* Twitter */}
                <a
                  href="https://www.twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 border-1 border-white text-[#FFFFFF] rounded-full hover:scale-110 transition-transform duration-200"
                >
                  <FaTwitter size={22} />
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 border-1 border-white text-[#FFFFFF] rounded-full hover:scale-110 transition-transform duration-200"
                >
                  <FaInstagram size={22} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Footer;

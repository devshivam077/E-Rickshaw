

import Image from "next/image";
// import AllProduct from "../AllProduct/page";

export default function Banner() {
  return (

    <>
    <section className="relative h-[100%] w-[100%]">
      <Image
        src="/Background-11.jpg"
        alt="Banner image"
        // fill
        className=" object-contain "
        priority
        width={1600}
        height={514}
      />
    </section>
{/* <AllProduct/> */}
    </>
  );
}








{/* <div className="relative w-[1513px] h-[400px] overflow-hidden rounded-2xl shadow-lg">
        <Image
          src="/Background-1.png"
          alt="Banner image"
          fill
          className="object-cover"
          priority
        />
      </div> */}

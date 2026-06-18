export default function ProductList() {
    return (
        <header>
            <div className=" h-[264px] pr-[0] lg:pr-[0] relative flex md:flex-col flex-row lg:flex-row justify-between items-center text-white  overflow-visible lg:px-20 md:px-20 bg-[linear-gradient(91.43deg,#0F303D_1.52%,#1F5862_32.85%,rgba(36,102,111,0.99)_41.18%,rgba(255,255,255,0)_91.78%)]">
                <div className="w-full md:w-1/2 space-y-2 z-10 p-2 lg:p-0">
                    <h1 className="font-bold text-2xl  lg:text-3xl md:text-4xl">Product List</h1>
                    <p className="font-semibold text-sm lg:text-lg">
                        <span className="opacity-50">Home ⟫⟫ </span>Product List
                    </p>
                </div>
                <div className="relative md:w-1/2 flex justify-end items-center mt-8 md:mt-0 z-[-1]">
                    <img
                        alt="EV Tyer Features"
                        width={500}
                        height={300}
                        decoding="async"
                        data-nimg="1"
                        className="object-contain"
                        src="background-2.png"
                        style={{ color: 'transparent' }}
                    />
                </div>
            </div>
        </header>

    )

}   
































// <section className="relative w-full h-[250px] flex items-center justify-between bg-gradient-to-r from-[#0C3E46] to-[#E5EEF2] px-12 overflow-hidden">
        //     {/* Left Text Section */}
        //     <div className="text-white z-10">
        //         <h1 className="text-3xl font-semibold">Product List</h1>
        //         <p className="text-sm text-gray-300 mt-2">
        //             Home <span className="text-[#bfcdd3]"> &gt;&gt; </span> <span className="text-white">Product List</span>
        //         </p>
        //     </div>

        //     {/* Right Image Section */}
        //     <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px]">
        //         <img
        //             src="bike-feature-img.png"
        //             alt="Bike"
        //             className="w-[500] h-[150px] object-center"
        //         />
        //     </div>
        // </section>
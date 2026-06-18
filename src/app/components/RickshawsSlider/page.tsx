export default function RickshawsSlider() {
    return(
        <section className="bg-white py-12 p-12 ">
                <div className=" mx-auto">
                    {/* <!-- Header --> */}
                    {/* <div className="mb-8">
                        <div className="flex items-center space-x-2 text-green-600 font-semibold uppercase tracking-wide">
                            <span>About Our EV</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">
                            Future Solutions for Smart <br /> E-Rickshaws
                        </h2>
                    </div> */}


                    {/* <!-- Content Grid --> */}
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        {/* <!-- Left Side Image --> */}
                        <div className="relative">
                          

                        <div className="mb-8">
                        <div className="flex items-center space-x-2 text-green-600 font-semibold uppercase tracking-wide">
                            <span>About Our EV</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2">
                            Future Solutions for Smart <br /> E-Rickshaws
                        </h2>
                    </div>


                            <img src="/auto2_img.jpg" alt="Blue E-Rickshaw"
                                className="relative rounded-lg shadow-lg object-cover md:w-[554px] lg:w-full h-[400px] "></img>
                           
                        </div>
                        {/* <!-- Right Side Image + Text --> */}
                        <div className="space-y-6">
                            <div className="relative">
                                <img src="/auto3_img.jpg" alt="Red E-Rickshaw"
                                    className="relative rounded-lg shadow-lg  md:w-[554px] lg:w-full h-[400px] object-cover "></img>
                            </div>
                            <p className="text-gray-700 leading-relaxed">
                                Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Morbi Scelerisque Euismod Rutrum. Duis Ac Porta
                                Arcu. Nam Sapien Eros, Gravida Sit Amet Tristique Nec, Faucibus A Urna. Integer Vitae Velit Vulputate,
                                Rhoncus Erat A, Tincidunt Metus. Curabitur Tellus Quam, Viverra At Leo Vitae, Bibendum Iaculis Sapien.
                            </p> 
                        </div>
                    </div>
                </div>
            </section>

    )}
  
import React from "react";
import { ArrowUpRight } from "lucide-react";
import Navbar from "./Navbar";

const HomePage = () => {
  return (
    <div className="h-screen w-full">
     <Navbar/>
      <div className="content flex-1 flex">
        <div className="left-cont h-[80vh] w-[35%] p-8 flex flex-col justify-between">
          <div className="">
            <h1 className="text-5xl max-w-2xl font-bold">
              Hola This is the <span className="text-gray-400">Website</span>{" "}
              for displaying cards
            </h1>
            <p className="w-80 text-2xl font-semibold text-gray-600 mt-5">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Consectetur ab id quidem labore aliquam maxime ipsa, aperiam
              ratione beatae officiis?
            </p>
          </div>
          <div className="arrow">
            <ArrowUpRight size={60} />
          </div>
        </div>

        <div id="crd" className="right-cont h-[80vh] w-[65%] p-5 overflow-x-auto flex gap-10">
                            {/* card 1 */}
                            <div className="cards w-72 relative shrink-0 overflow-hidden">
                            <img className="w-full h-full object-cover rounded-xl"
                                src="https://images.unsplash.com/photo-1768590238659-b401ffa9571e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8"
                                alt=""/>

                                <div className="absolute inset-0 p-3 w-full">
                                <h2 className='text-2xl font-bold text-white'>Nature's Under Sky</h2>
                                <p className='font-semibold text-sm mt-2 text-gray-200'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Asperiores, dolorum.</p>
                            </div>
                                
                            </div>

                            {/* card2 */}

                            <div className="cards w-72 relative shrink-0 overflow-hidden">
                            <img className="w-full  h-full object-cover rounded-xl"
                                src="https://plus.unsplash.com/premium_photo-1669842336799-36d654504274?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2fHx8ZW58MHx8fHx8"
                                alt=""/>

                                <div className="absolute inset-0 p-3 w-full">
                                <h2 className='text-2xl font-bold'>Nature's Image</h2>
                                <p className='font-semibold text-sm mt-2'>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p>
                            </div>
                            </div>

                            {/* card 3 */}

                            <div className="cards w-72 relative shrink-0 overflow-hidden">
                            <img className="w-full h-full object-cover rounded-xl"
                                src="https://images.unsplash.com/photo-1768637831592-0f167a7771f8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzOHx8fGVufDB8fHx8fA%3D%3D"
                                alt=""/>

                                <div className="absolute inset-0 p-3 w-full flex flex-col justify-end">
                                <h2 className='text-2xl font-bold text-amber-100'>Sky Scrappers</h2>
                                <p className='font-semibold text-sm mt-2 text-amber-200'>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</p>
                            </div>
                            </div>

                            {/* card 4 */}

                           <div className="relative w-72  rounded-xl shrink-0 overflow-hidden shadow-lg">
                           
                                <img
                                    className="w-full h-full object-cover"
                                    src="https://images.unsplash.com/photo-1768591189220-5d6df21da38a?w=600&auto=format&fit=crop&q=60"
                                    alt=""
                                />

                                <div className="absolute inset-0 bg-black/40"></div>

                                
                                <div className="absolute bottom-0 p-4 text-white">
                                    <h2 className="text-lg font-semibold mb-1">
                                    Card Heading
                                    </h2>
                                    <p className="text-sm text-gray-200">
                                    This is a short paragraph describing the image content in a simple way.
                                    </p>
                                </div>
                            </div>


                    </div>
      </div>
    </div>
  );
};

export default HomePage;

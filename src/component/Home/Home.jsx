import React from "react";
import WebsitePic from "../../assets/website-main-pic.jpeg";
import washingMachine from "../../assets/laundry-machine.png";


const Home = () => {
  return (
    <>
      <div
        className="bg-fit  bg-center   w-full "
        style={{ backgroundImage: `url(${WebsitePic})` }}
      >
        <div className="bg-black/40 py-4 ">
          <div className=" flex flex-row justify-center gap-28 w-full mb-6  ">
            <div className="flex flex-col justify-center gap-4   w-2/5">
              <div>
                <h1 className="text-6xl text-gray-800 font-sans font-bold tracking-wide">
                  Revitalize Your Clothes with Expert
                </h1>
              </div>
              <div>
                <h1 className="text-6xl text-blue-700 font-sans font-bold tracking-wide ">
                  Laundry Services!
                </h1>
              </div>
              <div>
                <p className="text-2xl text-gray-900 font-sans tracking-wide">
                  From premium dry cleaning to swift wash and fold, we deliver
                  care and convenience. Schedule a pickup and rediscover the
                  freshness of your clothes today!
                </p>
              </div>
              <button
                className="bg-gray-800 w-fit py-2 px-10 rounded-xl text-2xl text-white text-shadow-2xs
             hover:bg-orange-900 hover:-translate-0.5 self-center"
              >
                Book a service today
              </button>
            </div>

            <div>
              <img
                className="w-110 shadow-lg rounded-2xl shadow-gray-800"
                src={washingMachine}
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
      
    </>
  );
};

export default Home;

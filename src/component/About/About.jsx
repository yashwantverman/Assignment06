import React from "react";
import shopPhoto from "../../assets/shopPhoto.png";
import ownerPic from "../../assets/owner-pic.png";

const About = () => {
  return (
    <>
      <div className="flex flex-col gap-3 bg-gray-400 py-4">
        <div className="flex flex-row py-4 justify-center">
          <div className="flex flex-col justify-center items-center w-2/5 gap-3 px-8">
            <img
              src={ownerPic}
              alt=""
              className="w-38 rounded-2xl shadow-gray-900 shadow-[10px_10px_30Px_rgba(0,0,0,0.2)]"
            />
            <p className="text-2xl font-bold text-gray-800">
              Name: Mukesh Kumar Singh
            </p>
            <p className="text-xl font-bold text-gray-800 text-center">
              Experienced dry cleaner delivers spotless garments, handles
              delicate fabrics carefully, ensures quality, timely service
              always.
            </p>
            <p className="text-xl font-bold text-gray-800">
              Address: Kholuaa , Bairiya ,Muzaffarpur, Bihar ,843113
            </p>
          </div>
          <img
            src={shopPhoto}
            alt=""
            className="w-2/5 rounded-2xl shadow-gray-900 shadow-[0_15px_30px_rgba(0,0,0,0.2)]"
          />
        </div>
       
      </div>
       <div className="bg-gray-500 flex justify-center py-4 flex-col items-center gap-3">
          <h1 className="text-4xl font-bold text-gray-900 tracking-wide">
            Our Dry Cleaning Services In City{" "}
          </h1>
          <p className="text-2xl text-gray-800 font-bold">Muzaffarpur</p>
        </div>
    </>
  );
};

export default About;

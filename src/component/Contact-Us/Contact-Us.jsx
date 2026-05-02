import React from "react";

const ContactUs = () => {
  return (
    <>
      <div className="flex flex-row bg-gray-400 py-5 justify-center gap-4">
        <div className="flex flex-col w-2/5 bg-gray-300">
          <h1 className="text-4xl font-bold bg-gray-500 text-gray-900 py-3 text-center">
            Get In Touch With Us Now!
          </h1>
          <div class="grid grid-cols-2 gap-4 px-3 py-2 text-gray-900 justify-center items-center">
            <div class="p-6 text-center hover:translate-0.5  cursor-pointer shadow-gray-800 shadow-[5px_5px_10px_rgba(0,0,0,0.2)] rounded-2xl">
              <div class="text-5xl mb-3  ">📞</div>
              <h3 class="font-semibold text-2xl">Phone Number</h3>
              <p class="text-gray-600 mt-2 text-lg">+91 80004 36640 <br /> +91 9535162864</p>
            </div>

            <div class="p-6 text-center hover:translate-0.5 cursor-pointer shadow-gray-800 shadow-[5px_5px_10px_rgba(0,0,0,0.2)] rounded-2xl">
              <div class="text-5xl mb-3">✉️</div>
              <h3 class="font-semibold text-2xl">Email</h3>
              <p class="text-gray-600 mt-2 text-lg">
                info@expertwebdesigning.com
                <br />
                sales@expertwebdesigning.com
              </p>
            </div>

            <div class="p-6 text-center hover:translate-0.5 cursor-pointer shadow-gray-800 shadow-[5px_5px_10px_rgba(0,0,0,0.2)] rounded-2xl">
              <div class="text-5xl mb-3">📍</div>
              <h3 class="font-semibold text-2xl">Location</h3>
              <p class="text-gray-600 mt-2 text-lg">
                Kholuaa chowk , Bairiya ,
                <br />
                Muzaffarpur,Bihar, 843113
              </p>
            </div>

            <div class="p-6 text-center hover:translate-0.5 cursor-pointer shadow-gray-800 shadow-[5px_5px_10px_rgba(0,0,0,0.2)] rounded-2xl">
              <div class="text-5xl mb-3">🕒</div>
              <h3 class="font-semibold text-2xl">Working Hours</h3>
              <p class="text-gray-600 mt-2 text-lg">
                Monday To Saturday
                <br />
                09:00 AM To 06:00 PM
              </p>
            </div>
          </div>
        </div>
        <div className="flex bg-gray-300 flex-col w-2/5">
          <h1 className="text-4xl font-bold bg-gray-500 text-gray-900 py-3 text-center">
            Contact Us
          </h1>
          <form class="p-6 space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name *"
                class="bg-white text-gray-900 placeholder:text-gray-800 border rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="text"
                placeholder="Last Name"
                class=" bg-white text-gray-900 placeholder:text-gray-800 border rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div class="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Mobile No *"
                class=" bg-white text-gray-900 placeholder:text-gray-800 border rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="email"
                placeholder="Email ID *"
                class=" bg-white text-gray-900 placeholder:text-gray-800 border rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <textarea
              rows="4"
              placeholder="Message"
              class=" bg-white text-gray-900 placeholder:text-gray-800 border rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>

            <div>
              <label class="text-sm font-medium">
                Please type the characters *
              </label>
              <input
                type="text"
                class=" bg-white text-gray-900 placeholder:text-gray-800 border rounded-md p-2 w-full mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div class="mt-2 bg-gray-200 w-24 text-center py-2 rounded text-sm tracking-widest">
                pst5s
              </div>
              <p class="text-xs text-gray-500 mt-1">
                This helps us prevent spam, thank you.
              </p>
            </div>

            <div class="text-center">
              <button
                type="submit"
                class="bg-blue-900 cursor-pointer text-white px-6 py-2 rounded-md hover:bg-blue-800 transition"
              >
                Submit ✈️
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default ContactUs;

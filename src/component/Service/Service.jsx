import React from "react";



const Service = () => {
  return (
    <>
      <div className="flex flex-row bg-gray-200 py-6 justify-around">
        <div className="flex flex-col  bg-gray-300 py-2 px-4 rounded-xl">
          <div className="flex flex-col border-b border-b-gray-900 py-2 mb-2 px-auto w-full ">
            <h1 className="text-4xl">Our Service</h1>
            <p>
              Click On The Add To Cart Button To Add The Services To Your Cart
            </p>
          </div>
          <div className="flex flex-col  gap-3 shadow-gray-800  ">
            <div class="flex justify-between items-center">
              <div>👕 Dry Cleaning</div>
              <div class="text-blue-600">₹200.00</div>
              <button class="bg-gray-400 px-4 py-1 rounded">Add item +</button>
            </div>

            <div class="flex justify-between items-center">
              <div>🧺 Wash & Fold</div>
              <div class="text-blue-600">₹100.00</div>
              <button class="bg-gray-400 px-4 py-1 rounded">Add item +</button>
            </div>

            <div class="flex justify-between items-center">
              <div>🧼 Ironing</div>
              <div class="text-blue-600">₹30.00</div>
              <button class="bg-gray-400 px-4 py-1 rounded">Add item +</button>
            </div>

            <div class="flex justify-between items-center">
              <div>✨ Stain Removal</div>
              <div class="text-blue-600">₹500.00</div>
              <button class="bg-gray-400 px-4 py-1 rounded">Add item +</button>
            </div>

            <div class="flex justify-between items-center">
              <div>🧥 Leather & Suede Cleaning</div>
              <div class="text-blue-600">₹999.00</div>
              <button class="bg-gray-400 px-4 py-1 rounded">Add item +</button>
            </div>

            <div class="flex justify-between items-center">
              <div>👗 Wedding Dress Cleaning</div>
              <div class="text-blue-600">₹2800.00</div>
              <button class="bg-gray-400 px-4 py-1 rounded">Add item +</button>
            </div>
            <div className="border-t border-t-gray-900 py-2 mt-2">
              <p> Add the items to the cart and book now</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 justify-center items-center">
          <div class="bg-gray-300 rounded-xl shadow p-6 w-full">
            <h2 class="text-xl font-bold mb-4 text-center">Added Items</h2>

            <div class="flex flex-row justify-between font-semibold border-b pb-2">
              <div>S.No</div>
              <div>Service Name</div>
              <div>Price</div>
            </div>

            <div class="text-center py-10 ">
              <div class="text-3xl">⚠️</div>
              <p class="font-semibold text-gray-800">No Items Added</p>
              <p class="text-sm text-gray-500">
                Add items to the cart from the services bar
              </p>
            </div>

            <div class="flex justify-between font-semibold border-t pt-2">
              <span>Total</span>
              <span>₹0.00</span>
            </div>
          </div>

          <div class="bg-gray-300 rounded-xl shadow p-6 w-full">
            <h2 class="text-xl font-bold mb-4">Book Now</h2>

            <div class="space-y-3 flex flex-col">
              <input
                type="text"
                placeholder="Enter name"
                class=" border rounded px-3 py-2"
              />

              <input
                type="email"
                placeholder="@gmail.com"
                class=" border rounded px-3 py-2"
              />

              <input
                type="text"
                placeholder="Phone Number"
                class=" border rounded px-3 py-2"
              />
            </div>

            <button class="mt-5 w-full bg-cyan-500 text-white py-2 rounded-lg text-lg">
              Book now
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Service;

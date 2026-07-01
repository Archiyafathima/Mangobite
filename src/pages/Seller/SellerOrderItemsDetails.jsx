import React from "react";
const laptop = "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=800";

const SellerOrderItemsDetails = () => {
  return (
    <div className="flex flex-col">
      <div className="flex flex-wrap md:flex-nowrap gap-2 bg-white rounded-xl">
        <div className="flex-1 flex flex-col">
          <img src={laptop} alt="large laptop" />
        </div>
        <div className="flex flex-1 flex-col p-3 min-h-100 gap-2">
          {/* product and user id  */}
          <div className="flex gap-3 items-center">
            <h2 className="text-xs font-medium bg-green-100 text-green-600 p-1.5 rounded-lg">
              userID: <span>#12345</span>
            </h2>
            <h3 className="text-xs font-medium bg-orange-100 text-orange-600 p-1.5 rounded-lg">
              Product ID:<span>#01234</span>
            </h3>
          </div>
          <h2 className="text-balck/80 font-semibold capitalize text-lg">
            KAMAL Sink Spray Dixy - Wall Mounted | Heavy Brass Body & Knob |
            SS304 Rust Resistant Flexible Spout | Dual Flow Sink Tap Faucet
            (Wall Mount Installation Type)
          </h2>
          <div className="flex gap-2  items-center">
            <div className="text-xl font-semibold capitalize text-black">
              &#8377;<span className="ml-1">19,000</span>
            </div>
            <div className="text-xs bg-green-300 font-semibold capitalize p-1.5 rounded-lg text-black min-w-[60px] text-center">
              paid
            </div>
          </div>

          <div className="text-black mb-1">
            <h3 className="text-sm capitalize text-black font-medium">
              Description
            </h3>
            <p className="text-xs capitalize leading-normal text-black/60">
              In Spring Boot, the connection flows from your configuration to
              the EntityManager, which allows your Repositories to talk to the
              database tables. In Spring Boot, the connection flows from your
              configuration to the EntityManager, which allows your Repositories
              to talk to the database tables.
            </p>
          </div>
          <hr className="border-t border-gray-200" />
          <div>
            <h3 className="text-xs font-medium mb-1">Product Details:</h3>
            <ul className="space-y-1">
              <li className="text-xs font-medium">
                Category: <span className="font-normal">Electronics</span>
              </li>
              <li className="text-xs font-medium">
                Quantity: <span className="font-normal">1</span>
              </li>
              <li className="text-xs font-medium">
                Status:{" "}
                <span className="font-base bg-green-300 text-black p-0.5 rounded-sm">
                  Dispatched
                </span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-black capitalize font-medium text-sm mb-1">
              Delivery To:
            </h3>
            <ul>
              <li className="text-black text-xs font-medium mb-1">
                Name:<span className="ml-0.5 font-normal">John David</span>
              </li>
              <li className="text-black text-xs font-medium mb-1">
                E-mail Address:{" "}
                <span className="font-normal">davidjohn@gmail.com</span>
              </li>
              <li className="text-black text-xs font-medium mb-1">
                Phone: <span className="font-normal">9677909199</span>
              </li>
              <li className="text-black text-xs font-medium mb-1">
                Address:
                <address className="text-xs text-black font-normal">
                  No:4, 5th cross street, Chennai, Tamilnadu 600 041.
                </address>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerOrderItemsDetails;

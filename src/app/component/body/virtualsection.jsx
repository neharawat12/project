"use client";

import Image from "next/image";
import Link from "next/link";

const VirtualCard = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6 flex items-center justify-between gap-16">

        <div
          data-aos="fade-right"
          className="relative w-1/2 flex justify-center"
        >
          <Image
            src="/images/card-bg.webp"
            alt="background"
            width={600}
            height={600}
          />

          <div className="absolute top-15 left-15">
            <Image
              src="/images/card-one.webp"
              alt="card1"
              width={260}
              height={200}
            />
          </div>

          <div className="absolute bottom-15 right-15">
            <Image
              src="/images/card-two.webp"
              alt="card2"
              width={260}
              height={200}
            />
          </div>
        </div>

        <div className="w-1/2">
          <p
            data-aos="fade-up"
            className="text-[rgb(0,107,255)] text-[20px] font-semibold"
          >
            Get Your Card
          </p>

          <h2
            data-aos="fade-up"
            className="text-[rgb(39,52,109)] text-[50px] font-bold mt-3"
          >
            One card for all your online payments
          </h2>

          <p
            data-aos="fade-up"
            className="text-[rgb(84,90,121)] text-[16px] mt-4"
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit
          </p>

          <ul className="mt-6 space-y-3">
            <li
              data-aos="fade-up"
              className="text-[rgb(39,52,109)] text-[20px]"
            >
              Lowest fees in market
            </li>

            <li
              data-aos="fade-up"
              className="text-[rgb(39,52,109)] text-[20px]"
            >
               Fast and secure transactions
            </li>

            <li
              data-aos="fade-up"
              className="text-[rgb(39,52,109)] text-[20px]"
            >
               Fast and secure transactions
            </li>
          </ul>

          <div className="mt-6">
           <button className="bg-blue-500 text-white px-5 py-2 rounded-full  hover:bg-white hover:text-blue-500 hover:shadow-lg transition duration-300">
             Get Virtual Card
           </button>  
          </div>
        </div>

      </div>
    </section>
  );
};

export default VirtualCard;
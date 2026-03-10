"use client";

import Image from "next/image";

const WhyMosto = () => {
  return (
    <section className="py-28 bg-purple-100 overflow-hidden">
      <div className="mx-auto px-6 text-center">

        <p
          data-aos="fade-up"
          className="text-[rgb(0,107,255)] text-[20px] font-semibold"
        >
          Why Mosto
        </p>

        <h2
          data-aos="fade-up"
          className="text-[rgb(39,52,109)] text-[50px] font-bold mt-3"
        >
          Learn Why Mosto is the Right Choice for you
        </h2>

        <p
          data-aos="fade-up"
          className="text-[rgb(84,90,121)] text-[16px] mt-4"
        >
          Join millions of people who trust us
        </p>

      </div>

      <div className="mt-16 overflow-hidden">
        <div className="flex gap-16 slider-track">

          <div className="min-w-[200px] text-center">
            <Image
              src="/images/withdrawal.webp"
              alt="icon"
              width={60}
              height={60}
              className="mx-auto"
            />

            <p className="mt-4 text-[rgb(39,52,109)] text-[20px] font-semibold">
              Free cash withdrawals
            </p>

            <p className="text-[rgb(84,90,121)] text-[16px] mt-2">
              Lorem ipsum dolor sit amet,consectetur adipiscing elit
            </p>
          </div>


          <div className="min-w-[200px] text-center">
            <Image
              src="/images/investing.webp"
              alt="icon"
              width={60}
              height={60}
              className="mx-auto"
            />

            <p className="mt-4 text-[rgb(39,52,109)] text-[20px] font-semibold">
              Investing features
            </p>

            <p className="text-[rgb(84,90,121)] text-[16px] mt-2">
             Lorem ipsum dolor sit amet,consectetur adipiscing elit
            </p>
          </div>


          <div className="min-w-[200px] text-center">
            <Image
              src="/images/crypto.webp"
              alt="icon"
              width={60}
              height={60}
              className="mx-auto"
            />

            <p className="mt-4 text-[rgb(39,52,109)] text-[20px] font-semibold">
              Crypto support
            </p>

            <p className="text-[rgb(84,90,121)] text-[16px] mt-2">
              Lorem ipsum dolor sit amet,consectetur adipiscing elit
            </p>
          </div>


          <div className="min-w-[200px] text-center">
            <Image
              src="/images/hidden.webp"
              alt="icon"
              width={60}
              height={60}
              className="mx-auto"
            />

            <p className="mt-4 text-[rgb(39,52,109)] text-[20px] font-semibold">
              No hidden fees
            </p>

            <p className="text-[rgb(84,90,121)] text-[16px] mt-2">
              Lorem ipsum dolor sit amet,consectetur adipiscing elit
            </p>
          </div>


          <div className="min-w-[200px] text-center">
            <Image
              src="/images/support.webp"
              alt="icon"
              width={60}
              height={60}
              className="mx-auto"
            />

            <p className="mt-4 text-[rgb(39,52,109)] text-[20px] font-semibold">
              World class support
            </p>

            <p className="text-[rgb(84,90,121)] text-[16px] mt-2">
              Lorem ipsum dolor sit amet,consectetur adipiscing elit
            </p>
          </div>


          <div className="min-w-[200px] text-center">
            <Image
              src="/images/support-payments.webp"
              alt="icon"
              width={60}
              height={60}
              className="mx-auto"
            />

            <p className="mt-4 text-[rgb(39,52,109)] text-[20px] font-semibold">
              Secure Payments
            </p>

            <p className="text-[rgb(84,90,121)] text-[16px] mt-2">
              Lorem ipsum dolor sit amet,consectetur adipiscing elit
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyMosto;
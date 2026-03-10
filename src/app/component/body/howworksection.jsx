"use client";

import Image from "next/image";

const HowWorks = () => {
  return (
    <section className="py-28 bg-purple-100">
      <div className="container mx-auto px-6 text-center">
        <p
          data-aos="fade-up"
          className="text-[rgb(0,107,255)] text-[20px] font-semibold"
        >
          How Does It Works
        </p>

        <h2
          data-aos="fade-up"
          className="text-[rgb(39,52,109)] text-[50px] font-bold mt-3"
        >
          Follow Some Simple Steps For Using Mosto
        </h2>
      </div>

      <div className="container  px-20 grid grid-cols-3 gap-12 text-center">
        
        <div data-aos="fade-up">
          <Image
            src="/images/card-withdrawal.webp"
            alt="step"
            width={70}
            height={70}
            className="mx-auto"
          />

          <p className="mt-4 text-[rgb(39,52,109)] text-[20px] font-semibold">
            Install Our App
          </p>

          <p className="text-[rgb(39,52,109)] text-[16px] mt-2">
            It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
          </p>
        </div>

        <div data-aos="fade-up">
          <Image
            src="/images/account.webp"
            alt="step"
            width={70}
            height={70}
            className="mx-auto"
          />

          <p className="mt-4 text-[rgb(39,52,109)] text-[20px] font-semibold">
            Set Up Your Account
          </p>

          <p className="text-[rgb(39,52,109)] text-[16px] mt-2">
            It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
          </p>
        </div>

        <div data-aos="fade-up">
          <Image
            src="/images/secure.webp"
            alt="step"
            width={70}
            height={70}
            className="mx-auto"
          />

          <p className="mt-4 text-[rgb(39,52,109)] text-[20px] font-semibold">
            Secure Payments
          </p>

          <p className="text-[rgb(39,52,109)] text-[16px] mt-2">
            It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
          </p>
        </div>

      </div>
    </section>
  );
};

export default HowWorks;
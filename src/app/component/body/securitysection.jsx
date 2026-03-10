"use client";

import Image from "next/image";
import Link from "next/link";

const SecuritySection = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6 flex items-center justify-between gap-16">
        
        <div data-aos="fade-right" className="w-1/2">
          <Image
            src="/images/design-illustration.webp"
            alt="security"
            width={600}
            height={600}
          />
        </div>

        <div className="w-1/2">
          <p
            data-aos="fade-up"
            className="text-[rgb(0,107,255)] text-[20px] font-semibold"
          >
            Security that's strong as oak
          </p>

          <h2
            data-aos="fade-up"
            className="text-[rgb(39,52,109)] text-[50px] font-bold mt-3"
          >
            Bulletproof security by design
          </h2>

          <p
            data-aos="fade-up"
            className="text-[rgb(84,90,121)] text-[16px] mt-4"
          >
            We use bank-level security, 256-bit encryption and two-factor authentication
          </p>

          <div className="grid grid-cols-2 gap-4 mt-8 max-w-md">
            
            <div
              data-aos="fade-up"
              className="p-5 rounded-xl bg-purple-100 shadow-lg text-center w-full"
            >
              <h3 className="font-bold text-[rgb(39,52,109)] text-[20px]">0</h3>
              <p className="text-[rgb(84,90,121)] text-[16px]">
                Security incidents
              </p>
            </div>

            <div
              data-aos="fade-up"
              className="p-5 rounded-xl bg-blue-100 shadow-lg text-center w-full"
            >
              <h3 className="font-bold text-[rgb(39,52,109)] text-[20px]">
                256 bits
              </h3>
              <p className="text-[rgb(84,90,121)] text-[16px]">
                AES encryption
              </p>
            </div>

            <div
              data-aos="fade-up"
              className="p-5 rounded-xl bg-green-100 shadow-lg text-center w-full"
            >
              <h3 className="font-bold text-[rgb(39,52,109)] text-[20px]">
                CISA+
              </h3>
              <p className="text-[rgb(84,90,121)] text-[16px]">
                Security certification
              </p>
            </div>

            <div
              data-aos="fade-up"
              className="p-5 rounded-xl bg-pink-100 shadow-lg text-center w-full"
            >
              <h3 className="font-bold text-[rgb(39,52,109)] text-[20px]">
                100%
              </h3>
              <p className="text-[rgb(84,90,121)] text-[16px]">
                Encrypted data
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;
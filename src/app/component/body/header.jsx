"use client";
import Image from "next/image";

const Header = () => {
  return (
    <section className="bg-purple-100 pb-32">
      <div className="container flex items-center justify-between px-16 pt-20">

        {/* LEFT CONTENT */}
        <div className="max-w-xl">

          <p
            data-aos="fade-up"
            className="text-[rgb(0,107,255)] text-[22px] font-semibold mb-3"
          >
            Security · Privacy · User friendly
          </p>

          <h1
            data-aos="fade-up"
            className="text-[60px] font-bold text-[rgb(39,52,109)]"
          >
            One App, All Things Money
          </h1>

          <p
            data-aos="fade-up"
            className="text-[22px] text-[rgb(39,52,109)] mt-4"
          >
            From easy money management, crypto investments and trade.
            Open your mosto account.
          </p>

          {/* APP STORE BUTTONS */}
          <div
            data-aos="fade-up"
            className="flex items-center gap-[15px] mt-6"
          >
            <Image
              src="/images/app-store.png"
              alt="app store"
              width={160}
              height={50}
            />

            <Image
              src="/images/play-store.webp"
              alt="google play"
              width={160}
              height={50}
            />
          </div>

          {/* RATINGS */}
          <div
            data-aos="fade-up"
            className="flex gap-12 mt-10"
          >
            <div>
              <h3 className="text-[48px] text-[rgb(39,52,109)] font-bold">
                4.5/5
              </h3>
              <p className="text-[18px] text-[rgb(39,52,109)]">
                On the iOS App Store
              </p>
            </div>

            <div>
              <h3 className="text-[48px] text-[rgb(39,52,109)] font-bold">
                4.5/5
              </h3>
              <p className="text-[18px] text-[rgb(39,52,109)]">
                On the iOS App Store
              </p>
            </div>
          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div
          data-aos="fade-left"
          data-aos-delay="300"
          className="relative"
        >
          <Image
            src="/images/circle.webp"
            alt="header background"
            width={600}
            height={600}
          />

          <div className="absolute top-22 left-10">
            <Image
              src="/images/mockup.webp"
              alt="card1"
              width={500}
              height={400}
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Header;
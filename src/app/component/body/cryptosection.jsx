import Image from "next/image";
import Link from "next/link";

const CryptoSection = () => {
  return (
    <section className="py-24 bg-purple-100">
      <div className="container mx-auto px-6 flex items-center justify-between gap-16">
        
        <div className="w-1/2">
          <p
            data-aos="fade-up"
            className="text-[rgb(0,107,255)] text-[20px] font-semibold"
          >
            Buy growing crypto right from your phone
          </p>

          <h2
            data-aos="fade-up"
            className="text-[rgb(39,52,109)] text-[50px] font-bold mt-3"
          >
            A crypto wallet from the future
          </h2>

          <p
            data-aos="fade-up"
            className="text-[rgb(84,90,121)] text-[16px] mt-4"
          >
            Dictum fusce ut placerat orci nulla pellentesque malesuada fames ac
            turpis egestas
          </p>

          <ul className="mt-6 space-y-3">
            <li
              data-aos="fade-up"
              className="flex items-center gap-2 text-[rgb(39,52,109)] text-[20px]"
            >
              Lowest fees in market
            </li>

            <li
              data-aos="fade-up"
              className="flex items-center gap-2 text-[rgb(39,52,109)] text-[20px]"
            >
              Fast and secure transactions
            </li>

            <li
              data-aos="fade-up"
              className="flex items-center gap-2 text-[rgb(39,52,109)] text-[20px]"
            >
              Instant crypto transfers
            </li>
          </ul>

        
        </div>

        <div className="w-1/2">
          <Image
            src="/images/wallet.webp"
            alt="crypto"
            width={600}
            height={600}
          />
        </div>

      </div>
    </section>
  );
};

export default CryptoSection;
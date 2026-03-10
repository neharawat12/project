import Image from "next/image";

const PaymentSection = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6 flex items-center justify-between gap-16">

       
        <div data-aos="fade-right" className="w-1/2">
          <Image
            src="/images/invest-illustration.webp"
            alt="payment"
            width={600}
            height={600}
          />
        </div>

        
        <div className="w-1/2">

          <p
            data-aos="fade-up"
            className="text-[rgb(0,107,255)] text-[20px] font-semibold"
          >
            Payments apps for Everyday essentials
          </p>

          <h2
            data-aos="fade-up"
            className="text-[rgb(39,52,109)] text-[50px] font-bold mt-3"
          >
            Send, receive and invest money right from your phone
          </h2>

          <p
            data-aos="fade-up"
            className="text-[rgb(84,90,121)] text-[18px] mt-4"
          >
            Make day-to-day spending a breeze with all things money in one place
          </p>

         
          <div className="mt-8 space-y-6">

           
            <div data-aos="fade-up" className="flex items-center gap-4">
              <Image
                src="/images/built.webp"
                alt="wallet"
                width={40}
                height={40}
              />
              <div>
                <h4 className="font-semibold text-[rgb(39,52,109)] text-[20px]">
                  Built-in digital wallet
                </h4>
                <p className="text-[rgb(84,90,121)] text-[16px]">
                  Lorem ipsum dolor sit amet
                </p>
              </div>
            </div>

            
            <div data-aos="fade-up" className="flex items-center gap-4">
              <Image
                src="/images/payments.webp"
                alt="send"
                width={40}
                height={40}
              />
              <div>
                <h4 className="font-semibold text-[rgb(39,52,109)] text-[20px]">
                  Send & Receive payments
                </h4>
                <p className="text-[rgb(84,90,121)] text-[16px]">
                  Lorem ipsum dolor sit amet
                </p>
              </div>
            </div>

            
            <div data-aos="fade-up" className="flex items-center gap-4">
              <Image
                src="/images/reports.webp"
                alt="report"
                width={40}
                height={40}
              />
              <div>
                <h4 className="font-semibold text-[rgb(39,52,109)] text-[20px]">
                  Monthly & weekly reports
                </h4>
                <p className="text-[rgb(84,90,121)] text-[16px]">
                  Lorem ipsum dolor sit amet
                </p>
              </div>
            </div>

           
            <div data-aos="fade-up" className="flex items-center gap-4">
              <Image
                src="/images/cards.webp"
                alt="card"
                width={40}
                height={40}
              />
              <div>
                <h4 className="font-semibold text-[rgb(39,52,109)] text-[20px]">
                  Virtual credit cards
                </h4>
                <p className="text-[rgb(84,90,121)] text-[16px]">
                  Lorem ipsum dolor sit amet
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default PaymentSection;
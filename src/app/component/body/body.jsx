import CryptoSection from "./cryptosection"
import Header from "./header"
import HowWorks from "./howworksection"
import WhyMosto from "./mostosection"
import PaymentSection from "./paymentsection"
import SecuritySection from "./securitysection"
import VirtualCard from "./virtualsection"

const Body = () => {
  return (
    <div>
      <Header/>
      <PaymentSection />
      <CryptoSection />
      <SecuritySection/>
      <WhyMosto/>
      <VirtualCard/>
      <HowWorks/>
    </div>
  )
}

export default Body
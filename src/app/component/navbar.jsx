"use client"
import Image from "next/image"
import Link from "next/link"

const Navbar = () => {
  return (
    <nav className="  container flex justify-between items-center px-12 py-6">

      <div>
        <Image
         src="/images/logo.webp"
         alt="logo"
         width={120}
         height={40}
        />
      </div>

      <div className="flex gap-8 text-[rgba(0,0,0,0.8)]">
        <Link href="#">Features</Link>
        <Link href="#">Why Mosto</Link>
        <Link href="#">Virtual Card</Link>
        <Link href="#">Plan</Link>
        <Link href="#">Testimonials</Link>
      </div>
    

      <div className="flex items-center gap-4">

        <select className="bg-transparent outline-none text-[rgb(39, 52, 109)]">
          <option>En</option>
          <option>Aus</option>
          <option>Bra</option>
          <option>Arg</option>
          
        </select>

        <button className="bg-blue-500 text-white px-5 py-2 rounded-full  hover:bg-white hover:text-blue-500 hover:shadow-lg transition duration-300">
          Download Now
       </button>

      </div>

    </nav>
  )
}

export default Navbar
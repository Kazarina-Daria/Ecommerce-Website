import React from 'react'
import { Title } from './text'
import Link from "next/link";
import Image from "next/image";

const HomeBanner = () => {
  return (
    <div className="py-16 md:py-0 bg-gradient-to-r from-shop-banner-light to-shop-banner-green rounded-lg px-10 lg:px-24 flex items-center justify-between ">
     <div className="space-y-5">
      <Title>Grab Upto 50% off on <br /> Selected Headphone</Title>
     <Link href={"/shop"} className="bg-shop-dark/80 text-white/90 px-5 py-2 rounded-md text-sm hover:text-white hover:bg-shop-dark hoverEffect">Buy now
     </Link>
     </div>
     <div>
      <Image src="/images/Banner.png"  width={500}
          height={500} alt="Banner" className="hidden md:inline-flex w-80 "/>
     </div>
    </div>
  )
}

export default HomeBanner;

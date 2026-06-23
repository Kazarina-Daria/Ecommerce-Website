import React from "react"
import Container from "./ui/Container"
import FooterTop from "./FooterTop"
import SocialMedia from "./SocialMedia"
import Logo from "./Logo"
import { SubText, SubTitle } from "./text"
import { categoriesData, quickLinksData } from "@/constants/data"
import Link from "next/link"
import { Button } from "./ui/button"
import { Input } from "./ui/input"

const Footer = () => {
  return (
    <footer className="border-t bg-white">
      <Container>
        <FooterTop />
        <div className="grid grid-cols-1 border-b gap-8 py-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <SubText>
              Discover curated furniture collections at Shopcart, blending style
              and comfort to elevate your living spaces.
            </SubText>
            <SocialMedia
              className="text-black/60"
              iconClassName="bg-black/15 hover:bg-shop-primary"
              tooltipClassName="bg-black text-white"
            />
          </div>
          <div>
            <SubTitle>Quick Links</SubTitle>
            <ul className="mt-4 space-y-3">
              {quickLinksData?.map((item) => (
                <li key={item?.title}>
                  <Link
                    href={item?.href}
                    className="hoverEffect hover:text-primary"
                  >
                    {item?.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SubTitle>Categories</SubTitle>
            <ul className="mt-4 space-y-3">
              {categoriesData?.map((item) => (
                <li key={item?.title}>
                  <Link
                    href={`/category/${item?.href}`}
                    className="hoverEffect hover:text-primary"
                  >
                    {item?.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <SubTitle>Newsletter</SubTitle>
            <SubText>
              Subscribe to our newsletter to receive updates and exclusive
              offers
            </SubText>
            <form className="space-y-3">
              <Input placeholder="Enter your Email" type="email" required />
              <Button className="w-full">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-8 py-12 md:grid-cols-2 lg:grid-cols-4">
          <p>
            {" "}
            {new Date().getFullYear()}{" "}
            <span className="tracking-wider text-black uppercase hover:text-shop-primary hoverEffect group ">
              Shopcar
              <span className="text-shop-primary transition-colors group-hover:text-black">
                t
              </span>
            </span>
            . All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer

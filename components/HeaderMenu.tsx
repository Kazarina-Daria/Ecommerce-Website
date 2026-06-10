"use client";
import { headerData } from "@/constants/data"
import Link from "next/link"
import { usePathname } from "next/navigation";

const HeaderMenu = () => {
    const pathname= usePathname();
  return (
    <div className="hidden w-1/3 items-center gap-7 text-sm font-semibold text-shop-main capitalize md:inline-flex">
      {headerData?.map((item) => (
        <Link
          key={item?.title}
          href={item?.href}
          className={`hoverEffect group relative hover:text-shop-primary ${pathname === item?.href && 'text-shop-primary'}`}
        >
          {item?.title}
          <span
            className={`hoverEffect absolute -bottom-0.5 left-1/2 h-0.5 w-0 bg-shop-main group-hover:left-0 group-hover:w-1/2 bg-shop-primary`}
          />
          <span
            className={`hoverEffect absolute -bottom-0.5 right-1/2 h-0.5 w-0 bg-shop-main group-hover:right-0 group-hover:w-1/2 bg-shop-primary`}
          />
        </Link>
      ))}
    </div>
  )
}

export default HeaderMenu

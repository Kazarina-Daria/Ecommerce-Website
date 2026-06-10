import { cn } from "@/lib/utils"
import Link from "next/link"

const Logo = ({ className, spanDesign }: { className?: string, spanDesign?:string }) => {
  return (
    <Link href={"/"}>
      <h2
        className={cn(
          "hoverEffect group font-sans text-2xl font-black tracking-normal text-shop-dark uppercase hover:text-shop-primary",
          className
        )}
      >
        Shopcar
        <span className={cn("hoverEffect text-shop-primary group-hover:text-shop-dark", spanDesign)}>
          t
        </span>
      </h2>
    </Link>
  )
}

export default Logo

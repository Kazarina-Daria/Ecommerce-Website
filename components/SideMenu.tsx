import { FC } from "react";
import Logo from "./Logo";
import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { headerData } from "@/constants/data";
import SocialMedia from "./SocialMedia";
import { useOutsideClick } from "@/hooks";

interface SidebarProps{
    isOpen : boolean;
    onClose: ()=> void;
}

const SideMenu:FC<SidebarProps> = ({ isOpen, onClose }) => {
 const pathname = usePathname();
 const sidebarRef = useOutsideClick<HTMLDivElement>(onClose)
  return (
    <div className={`fixed text-white/80 inset-y-0 left-0 z-9999 w-full bg-black/50 shadow-xl ${isOpen ? "translate-x-0" : "-translate-x-full"} hoverEffect`}>
      <div  ref={sidebarRef} className="min-w-72 max-w-96 bg-black h-screen p-10 border-r border-r-shop-primary flex  flex-col gap-6">
        <div className="flex items-center justify-between gap-5">
            <Logo className="text-white" spanDesign="group-hover:text-white"/>
            <button className="hover:text-primary hoverEffect" onClick={onClose}>
                <X/>
                </button>
        </div>
        <div className="flex flex-col space-y-3.5 font-semibold tracking-wide">
          {headerData?.map((item : {title: string, href: string}) =>(
            <Link key ={item?.title} href={item.href} className={`hover:text-primary hoverEffect ${pathname === item.href && "text-white/80" }`}>
              {item.title}
            </Link>
          ))}
        </div>
        <SocialMedia/>
      </div>
    </div>
  )
}

export default SideMenu

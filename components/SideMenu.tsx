import { FC } from "react";
import Logo from "./Logo";
import { X } from "lucide-react";

interface SidebarProps{
    isOpen : boolean;
    onClose: ()=> void;
}

const SideMenu:FC<SidebarProps> = ({ isOpen, onClose }) => {
  return (
    <div className={`fixed text-white/80 inset-y-0 left-0 z-9999 w-full bg-black/50 shadow-xl ${isOpen ? "translate-x-0" : "-translate-x-full"} hoverEffect`}>
      <div className="min-w-72 max-w-96 bf-black h-screen p-10 border-r border-r-shop-primary flex  flex-col gap-6">
        <div className="flex items-center justify-between gap-5">
            <Logo className="text-white" spanDesign="group-hover:text-white"/>
            <button className="hover:text-primary hoverEffect" onClick={onClose}>
                <X/>
                </button>
        </div>
        <div></div>
      </div>
    </div>
  )
}

export default SideMenu

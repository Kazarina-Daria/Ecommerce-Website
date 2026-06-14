import { FaInstagram, FaGithub, FaLinkedin, FaSlack } from "react-icons/fa";
import { cn } from "@/lib/utils";
import Link from "next/link";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

interface Props{
    className?: string;
    iconClassName?:string;
    tooltipClassName?:string;
}

const socialLinks = [
  {
    title: "Github",
    href: "https://github.com/Kazarina-Daria", 
    icon: <FaGithub className="w-5 h-5" />,
  },
  {
    title: "Linkedin",
    href: "https://www.linkedin.com/in/daria-kazarina-/?locale=de", 
    icon: <FaLinkedin className="w-5 h-5" />,
  },
  {
    title: "Instagram",
    href: "https://www.instagram.com/darddya/", 
    icon: <FaInstagram className="w-5 h-5" />,
  },
  {
    title: "Slack",
    href: "https://slack.com", 
    icon: <FaSlack className="w-5 h-5" />,
  },
];

const SocialMedia = ({ className, iconClassName, tooltipClassName }: Props) => {
  return (
     <TooltipProvider>
<div className={cn("flex items-center gap-3.5", className)}>
    {socialLinks?.map((item)=> (
      <Tooltip  key={item?.title}>
        <TooltipTrigger asChild>
            <Link href={item?.href} target="_blank" rel="noopener noreferrer" className={cn("p-2 border rounded-full hover:text-white hover:border-shop-primary hoverEffect transition-colors", iconClassName)}>
              {item?.icon}
            </Link>
        </TooltipTrigger>

        <TooltipContent className={cn("bg-white text-black font-semibold", tooltipClassName )}>
            <p>{item.title}</p>
        </TooltipContent>
      </Tooltip>  
    ))}
</div>
 </TooltipProvider>
  );
};

export default SocialMedia

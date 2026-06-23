import { Clock, MapPin, Phone } from "lucide-react"
import { title } from "process";

interface ContactItemData{
    title:string;
    subtitle : string;
    icon: React.ReactNode;
}

const data: ContactItemData[] = [
  {
    title: "Visit Us",
    subtitle: "New Orlean, USA",
    icon: (
      <MapPin className="h-6 w-6 text-gray-600 group-hover:text-primary transition-colors" />
    ),
  },
    {
    title: "Call Us",
    subtitle: "+12 958 648 597",
    icon: (
      <Phone className="h-6 w-6 text-gray-600 group-hover:text-primary transition-colors" />
    ),
  },
  {
    title: "Working Hours",
    subtitle: "Mon - Sat: 10:00 AM - 7:00 PM",
    icon: (
      <Clock className="h-6 w-6 text-gray-600 group-hover:text-primary transition-colors" />
    ),
  },
  {
    title: "Email Us",
    subtitle: "Shopcart@gmail.com",
   icon: (
      <Clock className="h-6 w-6 text-gray-600 group-hover:text-primary transition-colors" />
    ),
  },

];

const FooterTop = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 border-b">
      {data?.map((item, index)=> (
        <div key={index} className="flex center gap-3 group hover:bg-gray-50 p-4 transition-colors">
         { item?.icon }
         <div>
                 <h3 className="font-bold font-sans text-grey-800 group-hover:text-black">
                    {item?.title}
                    <p className="text-grey-600 text-sm mt-1 group-hover:text-gray-900 hoverEffect">{item?.subtitle}</p>
                 </h3>
         </div>

        </div> 
      ))}
    </div>
  )
}

export default FooterTop

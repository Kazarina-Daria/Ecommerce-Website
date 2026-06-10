import { Heart } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const FavoriteButton = () => {
  return (
    <>
   <Link href="/cart" className="group relative">
   <Heart className="h-5 w-5 hover:text-shop-primary hoverEffect"/>
    <span className="absolute -top-1 -right-1 bg-shop-dark text-white h-3.5 w-3.5 rounded-full flex items-center justify-center text-xs"></span>
    </Link>
    </>
  )
}

export default FavoriteButton

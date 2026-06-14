import { SignInButton } from '@clerk/nextjs'
import React from 'react'

const SignIn = () => {
  return (
    <div>
      <SignInButton mode="modal">
        <button className="text-sm font-semibold font:text-darkColor text-lightColor hover:cursor-pointer  hover:text-darkColor hoverEffect">
          Login
        </button>
      </SignInButton>
    </div>
  )
}

export default SignIn

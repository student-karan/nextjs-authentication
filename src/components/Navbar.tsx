import { SignedIn, SignedOut, SignInButton, SignOutButton, SignUpButton, UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className='w-full flex justify-between p-2 md:p-4 border-b-2 border-white items-center'>

      <h1 className='lg:text-2xl mx-2 md:mx-0 md:text-xl'>Next.js Auth</h1>
      {/* the Sign in button goes here*/}
      <div className='flex gap-3'>
        <SignedOut>

          {/* these SignInButton and SignUpButton are components hosted on clerk domain  */}
          <SignInButton>
            <button className='bg-black px-3 py-2 border border-neutral-500'>Sign In</button>
          </SignInButton>

          <SignUpButton>
            <button className='bg-black px-3 py-2 border border-neutral-500'>Sign Up</button>
          </SignUpButton>

        </SignedOut>

        <SignedIn>
          {/* <UserButton /> */}
          <Link href="/user-profile">Profile</Link>
          <SignOutButton />
        </SignedIn>
      </div>

    </div>
  )
}

export default Navbar
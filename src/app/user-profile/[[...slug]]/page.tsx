import { UserProfile } from '@clerk/nextjs'
import React from 'react'

const Userprofile = () => {
  return (
    <div className='flex justify-center items-center'>
        <UserProfile path='/user-profile'/>
    </div>
  )
}

export default Userprofile
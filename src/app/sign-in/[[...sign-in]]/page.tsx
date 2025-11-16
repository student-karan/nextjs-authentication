import { SignIn } from '@clerk/nextjs'
import React from 'react'

const Signup = () => {
    return (
        <div className='flex justify-center items-center mt-5'>
            <SignIn />
        </div>
    )
}

export default Signup
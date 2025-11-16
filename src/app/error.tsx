"use client"
import React from 'react'

const Error = ({ error }: { error: Error }) => {
    return (
        <div className='flex justify-center items-center'>
            {error.message}
        </div>
    )
}

export default Error
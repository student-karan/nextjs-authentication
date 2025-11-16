"use client";
import { useAuth, useUser } from '@clerk/nextjs';
import React, { useState } from 'react'

const Counter = () => {
    const [count,setCount] = useState<number>(0);
    
    // cleark povides these method for client components to cutsomize our UI based on user is signed in or not
    // const {userId,sessionId,isLoaded,getToken} = useAuth();
    const {user,isLoaded,isSignedIn} = useUser();
    
    if(!isLoaded || !isSignedIn){
        return null;
    }

  return (
    <div className='flex gap-5 items-center'>
        <button disabled={count === 0} onClick={()=>setCount(count-1)} className={`counter_btn ${count === 0 && "text-gray-600 border-gray-600"}`}>-</button>

        <h1>Count : {count}</h1>
        <button onClick={()=>setCount(count+1)} className='counter_btn'>+</button>
    </div>
  )
}

export default Counter
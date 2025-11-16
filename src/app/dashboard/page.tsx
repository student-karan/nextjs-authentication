import { auth, currentUser } from '@clerk/nextjs/server'
import React from 'react'

const Dashboard = async() => {
    const authObj = await auth();
    const userObj = await currentUser();

    console.log([authObj,userObj]);
  return (
    <div className='m-5'>
        <h1>This is the dashboard page</h1>
    </div>
  )
}

export default Dashboard
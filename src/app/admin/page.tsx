import { clerkClient, User } from '@clerk/nextjs/server'
import React from 'react'
import Form from "next/form";
import { removeRole, setRole } from './actions';

const AdminPage = async () => {
  const client = await clerkClient();

  const users = (await client.users.getUserList()).data;

  return (
    <div className='w-full bg-neutral-800 text-neutral-300 mt-5'>
      {users.map((user: User, idx: number) => {
        return (
          <div key={idx} className="w-full flex justify-between items-center border-b border-white px-4 p-2">
            <div className='flex items-center gap-4 text-xl'>
              <p>
                {user.emailAddresses.find(email => email.id === user.primaryEmailAddressId)?.emailAddress}
              </p>
              <p>{user.publicMetadata.role as string}</p>
            </div>
            <div className='flex items-center gap-4'>

              <Form action={setRole}>
                <input type="text" value={user.id} name='id' hidden readOnly/>
                <input type="text" value="admin" name='role' hidden readOnly/>

                <button type='submit' className='bg-transparent border-neutral-600 border p-2 '>
                  Make Admin
                </button>
              </Form>
             <Form action={setRole}>
                <input type="text" value={user.id} name='id' hidden readOnly/>
                <input type="text" value="moderator" name='role' hidden readOnly/>

                <button type='submit' className='bg-transparent border-neutral-600 border p-2 '>
                  Make Moderator
                </button>
              </Form>
              <Form action={removeRole}>
                <input type="text" value={user.id} name='id' hidden readOnly/>
                <button type='submit' className='bg-transparent border-neutral-600 border p-2 '>
                  Remove Role
                </button>
              </Form>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default AdminPage
import Counter from '@/components/counter'
import React from 'react'

const Page = () => {
  return (
    <div className='w-full m-5 flex flex-col gap-10'>
      <p>This is the root page.</p>
      <Counter />
    </div>
  )
}

export default Page
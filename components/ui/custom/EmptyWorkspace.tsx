import React from 'react'
import Image from 'next/image'
import { Button } from '../button'

function EmptyWorkspace() {
  return (
    <div className='flex flex-col mt-10 items-center justify-center gap-5 py-10'>
      
      <Image
        src='/folder.png'
        alt='folder'
        width={60}
        height={60}
      />

      <h2 className='font-medium text-2xl mt-5 mb-4'>
        No Repository Connected
      </h2>

      <p className='text-center mx-10'>
        Connect your GitHub account and add a repository to generate and run test cases
      </p>

      <Button className='mt-5'>
        Connect Repo
      </Button>

    </div>
  )
}

export default EmptyWorkspace
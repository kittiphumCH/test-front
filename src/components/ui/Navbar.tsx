import Link from 'next/link'
import React from 'react'

const Navbar = () => {
    return (
        <div className='flex justify-between items-center gap-5 w-full bg-neutral-content p-5'>
            <Link href="/" className='text-2xl font-bold text-primary'>
                Todo System
            </Link>
        </div>
    )
}

export default Navbar

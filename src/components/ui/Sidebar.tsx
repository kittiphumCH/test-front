import Link from 'next/link'
import React from 'react'

const Sidebar = () => {
    return (
        <div className='flex flex-col p-5 gap-4 bg-gray-800 h-screen w-1/5'>
            <h3 className='text-2xl font-bold text-accent'>Menu</h3>
            <ul>
                <li className='text-2xl font-bold text-white hover:bg-accent p-2 rounded-md hover:text-accent-content'>
                    <Link href='/todos'>Add Todos</Link>
                </li>
            </ul>
        </div>
    )
}

export default Sidebar

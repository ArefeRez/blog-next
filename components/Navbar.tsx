import Link from 'next/link';
import React from 'react';

const Navbar = () => {
    return (
        <div className=' shadow p-5'>
            <Link className='mr-4' href={"/"}>Home</Link>
            <Link href={"/blog"}>Blog</Link>
        </div>
    );
}

export default Navbar;
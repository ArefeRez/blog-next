import Link from 'next/link';
import React from 'react';

const Navbar = () => {
    return (
        <div className=' shadow p-5'>
            <Link className='mr-4' href={"/"}>Home</Link>
            <Link className='mr-4' href={"/blog"}>Blog</Link>
            <Link href={"/createBlog"}>Create</Link>
        </div>
    );
}

export default Navbar;
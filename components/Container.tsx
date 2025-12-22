import React, { Children } from 'react';

const Container = ({children}:{children: React.ReactNode}) => {
    return (
        <div className='container mx-auto mt-[30px]'>
            {children}
        </div>
    );
}

export default Container;

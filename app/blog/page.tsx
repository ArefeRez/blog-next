import Article from '@/components/Article';
import Container from '@/components/Container';
import Link from 'next/link';
import React from 'react';

export interface IGetArticles {
    
            id?: string ;
            title?: string;
           description?: string;
        
}
async function blog ()  {
     const result = await fetch("http://localhost:3001/articles")
     const data = await result.json() as IGetArticles[];
    //  console.log(data);
    return (
        <Container>
            <div className='grid grid-cols-4 gap-4 mt-4'>
                {data.map((item) => (
                    <Link key={item.id} href={`/blog/${item.id}`}>
                    <Article  {...item}/>
                    </Link>
                    
                ))}
            </div>
        </Container>
    );
}

export default blog;

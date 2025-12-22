import Container from '@/components/Container';
import React from 'react';
import { IGetArticles } from '../page';

interface IArticleProps {
    params: Promise< {id: string}>,
    searchParams: Promise <{}>
}

async function ArticleBlog (props : IArticleProps)  {
    const {id} = await props.params;
    const result = await fetch(`http://localhost:3001/articles/${id}`);
    const data = await result.json() as IGetArticles;
    return (
        <Container>
            <div>
                <h1 className='font-bold text-2xl'>{data.title}</h1>
                <p>{data.description}
                </p>
            </div>
            
        </Container>
    );
}

export default ArticleBlog;

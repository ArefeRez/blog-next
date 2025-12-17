import { IGetArticles } from '@/app/blog/page';
import React from 'react';

const Article = ({title , description}: IGetArticles ) => {
    return (
        <div>
            <ul >
                    <li className='shadow p-4'>
                        <h2>{title}</h2>
                        <p>{description}</p>
                    </li>
                </ul>
        </div>
    );
}

export default Article;

"use client"
import React, { useState } from 'react';

const CreatetArticle = () => {
    const [title, setTitle] = useState<string>("");
    const [description, setDescription] = useState<string>("");

    const handleCreatedArticle = () => {
        fetch ("http://localhost:3001/articles" ,{
            method:"post",
            body: JSON.stringify(
                {
            "id": Math.floor(Math.random() * 1000).toString(),
            "title": title,
            "description": description
        }
            )
        })
        

    }
    return (
        <div className='flex flex-col justify-center'>
              
                <label className='font-bold text-2xl'>Title</label>
            <input placeholder='schreiben sie bitte...' className='p-1 border border-r-gray-500 rounded' value={title} onChange= {(e) =>setTitle(e.target.value)} type="text" />

            <label className='font-bold text-2xl'>description</label>
            <textarea className='p-1 border border-r-gray-500 rounded' value={description} onChange={ (e) =>setDescription(e.target.value)}></textarea>
            <button className='bg-blue-600 p-2 rounded mt-3' onClick={handleCreatedArticle}>submit</button>
            
        </div>
    );
} 

export default CreatetArticle;

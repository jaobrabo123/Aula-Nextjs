// 'use client'

interface ResponseData {
    posts: {
        id: number;
        title: string;
        body: string;
        userId: number;
    }[]
}

export default async function Posts(){

    const response = await fetch('https://dummyjson.com/posts', {
        cache: 'force-cache',
        next: {
            revalidate: 60
        }
    })
    const data: ResponseData = await response.json();

    return (
        <div>
            {data.posts.map(post=>(
                <div key={post.id}>
                    <h2>{post.title}</h2>
                    <p>{post.body}</p>
                </div>
            ))}
        </div>
    )
}
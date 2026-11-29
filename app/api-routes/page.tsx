//GET API Component
// export default async function ApiPage() {

//     const res=await fetch('/api/posts')    
//     const posts=await res.json()


//     return (
//         <div>
//             <h1>ApiPage</h1>
//             <ul>
//                 {posts.map(post=>(<li key={post.id}>{post.title}</li>))}
//             </ul>
//         </div>
//     );
// }

//POST API Component
"use client"

import { useState, useEffect } from "react";

type Post = {
    id: number;
    title: string;
    content: string;
}

export default function ApiPage() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [id, setId] = useState("");
    const [error, setError] = useState("");


    //GET API Function
    async function getPosts() {
        const res = await fetch('/api/posts');
        const data = await res.json();
        setPosts(data);
    }

    //POST API Function
    async function createPost() {
        const res = await fetch('/api/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, content })
        });

        setTitle("");
        setContent("");
        getPosts();
    }

    //PATCH API Function
    async function patchPost() {
        const res = await fetch(`/api/posts/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title })
        });
    }

    //PUT API Function
    async function putPost() {
        try {
            setError("");

            const res = await fetch(`/api/posts/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ title, content })
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message);
            }
        }
        catch (error) {
            if (error instanceof Error) {
                setError(error.message);
            }
        }
    }

    //DELETE API Function
    async function deletePost() {

        const res = await fetch(`/api/posts/${id}`, {
            method: 'DELETE'
        });
        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.message);
        }

    getPosts();
    }

    useEffect(() => {
        getPosts();
    }, []);

    return (
        <div style={{ padding: "20px" }}>
            <h1>GET, PATCH, PUT And DELETE API</h1>

            <button onClick={getPosts}>GET Posts</button>

            <div style={{ marginTop: 20 }}>

                <input
                    type="text"
                    placeholder="ID(for PATCH/PUT/DELETE)"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                    style={{ marginRight: "10px" }} />

                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={{ marginRight: "10px" }}
                />
                <input
                    type="text"
                    placeholder="Content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    style={{ marginRight: "10px" }}
                />
                <div style={{ marginTop: 10, display: "flex", gap: "10px" }}>
                    <button onClick={createPost}>
                        POST
                    </button>

                    <button onClick={patchPost}>
                        PATCH
                    </button>

                    <button onClick={putPost}>
                        PUT
                    </button>

                    <button onClick={deletePost}>
                        DELETE
                    </button>

                </div>
                {error && (
                    <p className="text-red-500 text-sm mt-2">
                        {error}
                    </p>
                )}
            </div>

            <pre>
                {JSON.stringify(posts, null, 2)}
            </pre>
        </div>
    )
}
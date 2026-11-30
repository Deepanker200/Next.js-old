"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();


    async function handleLogin() {
        const res = await fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        if (res.ok) {
            router.push('/auth-dashboard');
        } else {
            alert('Invalid credentials');
        }
    }

    return (
        <div style={{ padding: 20 }}>
            <h1>Login Page</h1>
            <input type="email"
                placeholder='Email'
                value={email}
                onChange={(e) => setEmail(e.target.value)} />
            <br></br>
            <br></br>
            <input type="password"
                placeholder='Password'
                value={password}
                onChange={(e) => setPassword(e.target.value)} />
            <br></br>
            <br></br>
            <button onClick={handleLogin}>Login</button>
        </div>
    )
}
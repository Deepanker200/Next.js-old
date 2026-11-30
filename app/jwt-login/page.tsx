"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const login = async () => {
        const res = await fetch('/api/jwt-login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data=await res.json()

        if (data.token) {
            localStorage.setItem("token",data.token)
            router.push('/jwt-dashboard');
        } else {
            alert('Login Failed');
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
            <button onClick={login}>Login</button>
        </div>
    )
}
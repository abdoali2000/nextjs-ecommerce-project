'use client';
import { getSession, signIn } from 'next-auth/react';
import React, { useEffect, useState } from 'react';

const UsersComponent = () => {
    const [users, setUsers] = useState([]);
    const [isLoading, setLoading] = useState(true);

    // 1. Modified securePage to return the session
    async function securePage() {
        const session = await getSession();
        if (!session) {
            signIn();
            return null;
        }
        return session;
    }

    async function fetchUsers() {
        try {
            const res = await fetch("http://localhost:3000/api/users");
            const data = await res.json();
            setUsers(data.users || data || []);
        } catch (error) {
            console.error("Fetch error:", error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        const init = async () => {
            // 2. Wait for securePage to finish and get the result
            const session = await securePage();
            
            // 3. Only fetch users if session exists
            if (session) {
                await fetchUsers();
            }
        };

        init();
    }, []);

    if (isLoading) return "Loading....";

    return (
        <div>
            <h1>Users</h1>
            {users?.map((u) => (
                <h1 key={u.id || u._id}>{u.firstName}</h1>
            ))}
        </div>
    );
};

export default UsersComponent;
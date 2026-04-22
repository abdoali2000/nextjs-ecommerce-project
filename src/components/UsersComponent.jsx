import React, { useEffect, useState } from 'react';

const UsersComponent = () => {
    const [users, setUsers] = useState([]);
    const [isLoading, setLoading] = useState(true);

    async function fetchUsers() {
        try {
            const res = await fetch("http://localhost:3000/api/users");
            const data = await res.json();
            
            setUsers(data.users || data || []);
            setLoading(false);
        } catch (error) {
            console.error("Fetch error:", error);
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchUsers();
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
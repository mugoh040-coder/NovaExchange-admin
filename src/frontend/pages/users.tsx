import React, { useEffect, useState } from 'react';
import '../styles/globals.css';

interface User {
    _id: string;
    username: string;
    email: string;
    balance: number;
    totalSpent: number;
    referralEarnings: number;
    level: number;
    createdAt: string;
}

const UsersPage: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch('/api/admin/users');
                if (!response.ok) throw new Error('Failed to fetch users');
                const data = await response.json();
                setUsers(data);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    const filteredUsers = users.filter(
        (user) =>
            user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) return <div className="loading">Yuklanmoqda...</div>;
    if (error) return <div className="error">Xato: {error}</div>;

    return (
        <div className="users-container">
            <h1>Foydalanuvchilar Ro'yhati</h1>
            <p className="user-count">Jami: {filteredUsers.length} / {users.length} foydalanuvchi</p>

            <div className="search-box">
                <input
                    type="text"
                    placeholder="Qidirish (foydalanuvchi yoki email)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            <div className="users-table-wrapper">
                <table className="users-table">
                    <thead>
                        <tr>
                            <th>Foydalanuvchi</th>
                            <th>Email</th>
                            <th>Balans (USDT)</th>
                            <th>Sarflangan</th>
                            <th>Referral Daromad</th>
                            <th>Daraja</th>
                            <th>Qaydnoma</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredUsers.length > 0 ? (
                            filteredUsers.map((user) => (
                                <tr key={user._id}>
                                    <td>{user.username}</td>
                                    <td>{user.email}</td>
                                    <td className="balance">${user.balance.toFixed(2)}</td>
                                    <td className="spent">${user.totalSpent.toFixed(2)}</td>
                                    <td className="earnings">${user.referralEarnings.toFixed(2)}</td>
                                    <td className="level">{user.level}</td>
                                    <td className="date">{new Date(user.createdAt).toLocaleDateString('uz-UZ')}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={7} className="no-data">
                                    Foydalanuvchi topilmadi
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UsersPage;

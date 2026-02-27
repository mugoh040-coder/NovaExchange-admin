import React, { useState } from 'react';

const Header: React.FC = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        setIsLoggedIn(false);
        window.location.href = '/';
    };

    return (
        <header className="header">
            <div className="header-container">
                <h1>💰 Crypto Referral Platform</h1>
                <nav className="navbar">
                    <ul>
                        <li><a href="/">🏠 Bosh Sahifa</a></li>
                        <li><a href="/about">ℹ️ Haqida</a></li>
                        <li><a href="/tasks">📋 Vazifalar</a></li>
                        <li><a href="/packages">📦 Paketlar</a></li>
                        <li><a href="/wallet">💼 Hisob</a></li>
                        <li><a href="/users">👥 Foydalanuvchilar</a></li>
                        <li><a href="/referral">🤝 Referral</a></li>
                        {isLoggedIn && <li><a href="/admin">⚙️ Admin</a></li>}
                        {isLoggedIn && (
                            <li>
                                <button onClick={handleLogout} className="logout-btn">
                                    🚪 Chiqish
                                </button>
                            </li>
                        )}
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
import React from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../features/auth/hooks/useAuth'
import './Navbar.scss'

const Navbar = ({ showBack = false }) => {
    const { user, handleLogout, loading } = useAuth()
    const navigate = useNavigate()

    const onLogout = async () => {
        await handleLogout()
        navigate('/login')
    }

    const initial = user?.username ? user.username.charAt(0).toUpperCase() : 'U'

    return (
        <header className="app-navbar">
            <div className="app-navbar__inner">
                <div className="app-navbar__left">
                    {showBack && (
                        <button
                            type="button"
                            className="app-navbar__back"
                            onClick={() => navigate('/')}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="15 18 9 12 15 6" />
                            </svg>
                            Dashboard
                        </button>
                    )}
                    <button
                        type="button"
                        className="app-navbar__brand"
                        onClick={() => navigate('/')}
                    >
                        <span className="app-navbar__logo">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
                            </svg>
                        </span>
                        <span className="app-navbar__title">
                            GapWise <span className="highlight">AI</span>
                        </span>
                    </button>
                </div>

                <div className="app-navbar__right">
                    {user && (
                        <div className="app-navbar__user" title={user.email}>
                            <span className="app-navbar__avatar">{initial}</span>
                            <span className="app-navbar__username">{user.username}</span>
                        </div>
                    )}
                    <button
                        type="button"
                        className="app-navbar__logout"
                        onClick={onLogout}
                        disabled={loading}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                            <polyline points="16 17 21 12 16 7" />
                            <line x1="21" y1="12" x2="9" y2="12" />
                        </svg>
                        Logout
                    </button>
                </div>
            </div>
        </header>
    )
}

export default Navbar

import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const Layout = ({ children, role = 'student' }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { getCurrentStudent, ngoInfo } = useApp();
    const student = getCurrentStudent();

    const isActive = (path) => location.pathname === path;

    const handleLogout = () => {
        navigate('/');
    };

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="flex h-screen overflow-hidden bg-background text-white font-sans selection:bg-primary-500/30">
            {/* Sidebar */}
            <aside className="w-64 hidden md:flex flex-col border-r border-white/5 bg-surface/30 backdrop-blur-xl">
                <div className="p-6">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-xl shadow-lg shadow-primary-500/20">
                            💎
                        </div>
                        <h1 className="text-2xl font-display font-bold tracking-tight">ArthVaan</h1>
                    </div>

                    <nav className="space-y-1">
                        {role === 'student' ? (
                            <>
                                <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className={`nav-item w-full ${isActive('/student') ? 'active' : ''}`}>
                                    <span className="text-xl">🚀</span>
                                    <span>Dashboard</span>
                                </button>
                                <button onClick={() => scrollToSection('bank-section')} className="nav-item w-full">
                                    <span className="text-xl">🏦</span>
                                    <span>My Bank</span>
                                </button>
                                <button onClick={() => scrollToSection('quests-section')} className="nav-item w-full">
                                    <span className="text-xl">📜</span>
                                    <span>Quests</span>
                                </button>
                                <button onClick={() => scrollToSection('market-section')} className="nav-item w-full">
                                    <span className="text-xl">🛍️</span>
                                    <span>Marketplace</span>
                                </button>
                            </>
                        ) : (
                            <>
                                <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className={`nav-item w-full ${isActive('/ngo') ? 'active' : ''}`}>
                                    <span className="text-xl">📊</span>
                                    <span>Overview</span>
                                </button>
                                <button onClick={() => scrollToSection('students-section')} className="nav-item w-full">
                                    <span className="text-xl">🎓</span>
                                    <span>Students</span>
                                </button>
                                <button onClick={() => scrollToSection('leaderboard-section')} className="nav-item w-full">
                                    <span className="text-xl">🏆</span>
                                    <span>Leaderboard</span>
                                </button>
                                <button onClick={() => scrollToSection('rewards-section')} className="nav-item w-full">
                                    <span className="text-xl">🎁</span>
                                    <span>Rewards</span>
                                </button>
                            </>
                        )}
                    </nav>
                </div>

                <div className="mt-auto p-6 border-t border-white/5">
                    {role === 'student' ? (
                        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 mb-4">
                            <div className="text-2xl">{student?.avatar || '👤'}</div>
                            <div className="overflow-hidden">
                                <p className="font-bold truncate">{student?.name || 'Guest'}</p>
                                <p className="text-xs text-primary-400 font-mono">Lvl {student?.level || 1}</p>
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 mb-4">
                            <div className="text-2xl">{ngoInfo?.logo || '🏢'}</div>
                            <div className="overflow-hidden">
                                <p className="font-bold truncate">{ngoInfo?.name || 'Admin'}</p>
                                <p className="text-xs text-secondary-400 font-mono">Admin Console</p>
                            </div>
                        </div>
                    )}

                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center justify-center gap-2 p-2 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors text-sm font-bold"
                    >
                        <span>🚪</span> Log Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto relative scroll-smooth">
                {/* Mobile Header */}
                <div className="md:hidden flex items-center justify-between p-4 border-b border-white/5 bg-surface/50 backdrop-blur-xl sticky top-0 z-50">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-lg">
                            💎
                        </div>
                        <span className="font-display font-bold text-lg">ArthVaan</span>
                    </div>
                    <button onClick={handleLogout} className="text-red-400 font-bold text-sm">
                        Log Out
                    </button>
                </div>

                <div className="p-4 md:p-8 max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;

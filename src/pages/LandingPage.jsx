import { Link } from 'react-router-dom';

const LandingPage = () => {
    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-background">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary-500/10 via-transparent to-secondary-500/10"></div>

                {/* Floating Orbs */}
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl animate-float-slow"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl animate-float-medium"></div>
            </div>

            <div className="relative z-10 max-w-4xl w-full mx-4 text-center">
                <div className="mb-12 animate-fade-in">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary-500 to-accent-500 rounded-3xl flex items-center justify-center text-5xl shadow-2xl shadow-primary-500/30 mb-6 animate-bounce-subtle">
                        💎
                    </div>
                    <h1 className="text-6xl md:text-7xl font-display font-black text-white mb-4 tracking-tight">
                        ArthVaan
                    </h1>
                    <p className="text-xl text-gray-400 font-mono tracking-wide">
                        NEXT-GEN FINANCIAL LITERACY SYSTEM
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                    {/* Student Card */}
                    <Link to="/student" className="group">
                        <div className="glass-panel p-8 h-full hover:bg-surface/60 hover:border-primary-500/50 transition-all duration-300 transform hover:-translate-y-2">
                            <div className="w-16 h-16 mx-auto bg-primary-500/20 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                                🚀
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-2">Student Portal</h2>
                            <p className="text-gray-400 text-sm mb-6">
                                Access your wallet, complete quests, and manage your savings goals.
                            </p>
                            <span className="btn-primary w-full block">
                                Enter Dashboard
                            </span>
                        </div>
                    </Link>

                    {/* NGO Card */}
                    <Link to="/ngo" className="group">
                        <div className="glass-panel p-8 h-full hover:bg-surface/60 hover:border-secondary-500/50 transition-all duration-300 transform hover:-translate-y-2">
                            <div className="w-16 h-16 mx-auto bg-secondary-500/20 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
                                🏢
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-2">NGO Admin</h2>
                            <p className="text-gray-400 text-sm mb-6">
                                Manage students, issue rewards, and track financial literacy metrics.
                            </p>
                            <span className="btn-secondary w-full block">
                                Access Console
                            </span>
                        </div>
                    </Link>
                </div>

                <p className="mt-12 text-gray-500 text-sm font-mono">
                    Prototype Version 1.0
                </p>
            </div>
        </div>
    );
};

export default LandingPage;

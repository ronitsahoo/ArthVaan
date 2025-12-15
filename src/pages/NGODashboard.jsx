import { useState } from 'react';
import { useApp } from '../context/AppContext';
import Layout from '../components/Layout';
import { formatPoints, sortStudents, filterStudents } from '../utils/helpers';
import Modal from '../components/Modal';
import Toast from '../components/Toast';
import AnimatedCounter from '../components/AnimatedCounter';

const NGODashboard = () => {
    const { students, ngoInfo, rewards, redeemReward } = useApp();
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('points');
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [selectedReward, setSelectedReward] = useState(null);
    const [showRedeemModal, setShowRedeemModal] = useState(false);
    const [toast, setToast] = useState(null);

    const totalStudents = students.length;
    const totalPointsIssued = students.reduce((sum, s) => sum + s.totalEarned, 0);
    const activeStreaks = students.reduce((sum, s) => sum + s.streak, 0);
    const averagePoints = Math.round(totalPointsIssued / totalStudents);

    const filteredStudents = filterStudents(students, searchQuery);
    const sortedStudents = sortStudents(filteredStudents, sortBy);
    const leaderboard = sortStudents(students, 'points').slice(0, 5);

    const handleRedeemClick = (student, reward) => {
        setSelectedStudent(student);
        setSelectedReward(reward);
        setShowRedeemModal(true);
    };

    const handleConfirmRedeem = () => {
        if (selectedStudent && selectedReward) {
            const success = redeemReward(selectedStudent.id, selectedReward.id);
            setToast({
                message: success
                    ? `Redemption Successful: ${selectedReward.name}`
                    : 'Redemption Failed: Insufficient Points or Stock',
                type: success ? 'success' : 'error',
            });
        }
        setShowRedeemModal(false);
        setSelectedStudent(null);
        setSelectedReward(null);
    };

    return (
        <Layout role="ngo">
            {/* Header */}
            <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6 animate-fade-in">
                <div>
                    <p className="text-secondary-400 font-mono text-sm mb-1 tracking-wider uppercase">Admin Console</p>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-white">
                        {ngoInfo.name}
                    </h1>
                </div>
                <div className="glass-panel px-4 py-2 flex items-center gap-3">
                    <span className="text-2xl">{ngoInfo.logo}</span>
                    <span className="text-sm text-gray-400">{ngoInfo.description}</span>
                </div>
            </header>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="glass-card bg-gradient-to-br from-primary-500/10 to-primary-500/5 border-primary-500/20 animate-slide-up">
                    <div className="flex justify-between items-start mb-2">
                        <div className="text-3xl">👥</div>
                        <span className="text-xs font-mono text-primary-400 uppercase">Total Students</span>
                    </div>
                    <div className="text-3xl font-mono font-bold text-white">
                        <AnimatedCounter value={totalStudents} />
                    </div>
                </div>

                <div className="glass-card bg-gradient-to-br from-secondary-500/10 to-secondary-500/5 border-secondary-500/20 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                    <div className="flex justify-between items-start mb-2">
                        <div className="text-3xl">💎</div>
                        <span className="text-xs font-mono text-secondary-400 uppercase">Points Issued</span>
                    </div>
                    <div className="text-3xl font-mono font-bold text-white">
                        <AnimatedCounter value={totalPointsIssued} />
                    </div>
                </div>

                <div className="glass-card bg-gradient-to-br from-accent-500/10 to-accent-500/5 border-accent-500/20 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                    <div className="flex justify-between items-start mb-2">
                        <div className="text-3xl">🔥</div>
                        <span className="text-xs font-mono text-accent-400 uppercase">Active Streaks</span>
                    </div>
                    <div className="text-3xl font-mono font-bold text-white">
                        <AnimatedCounter value={activeStreaks} />
                    </div>
                </div>

                <div className="glass-card bg-gradient-to-br from-warning-500/10 to-warning-500/5 border-warning-500/20 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                    <div className="flex justify-between items-start mb-2">
                        <div className="text-3xl">📊</div>
                        <span className="text-xs font-mono text-warning-400 uppercase">Avg Points</span>
                    </div>
                    <div className="text-3xl font-mono font-bold text-white">
                        <AnimatedCounter value={averagePoints} />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Student List (8 cols) */}
                <div className="lg:col-span-8 space-y-6">
                    <div id="students-section" className="glass-panel p-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <span className="text-primary-400">🎓</span> Student Roster
                            </h2>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="input-tech text-sm py-2"
                                />
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="input-tech text-sm py-2 w-auto"
                                >
                                    <option value="points">Points</option>
                                    <option value="streak">Streak</option>
                                    <option value="name">Name</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-3">
                            {sortedStudents.map((student) => (
                                <div
                                    key={student.id}
                                    className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-primary-500/30 transition-all group"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform">
                                            {student.avatar}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <h3 className="font-bold text-white truncate">{student.name}</h3>
                                                <span className="badge-tech bg-white/10 text-gray-400 border-white/10">Lvl {student.level}</span>
                                            </div>
                                            <div className="flex items-center gap-4 text-sm text-gray-400">
                                                <span className="text-primary-400 font-mono font-bold">{formatPoints(student.points)} PTS</span>
                                                <span>🔥 {student.streak} Day Streak</span>
                                            </div>
                                        </div>
                                        <div className="text-right hidden sm:block">
                                            <p className="text-xs text-gray-500 mb-1">Savings Goal</p>
                                            <div className="w-32 h-2 bg-gray-700 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-primary-500"
                                                    style={{ width: `${Math.min((student.savingsGoal.currentAmount / student.savingsGoal.targetAmount) * 100, 100)}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar (4 cols) */}
                <div className="lg:col-span-4 space-y-6">

                    {/* Leaderboard */}
                    <div id="leaderboard-section" className="glass-panel p-6 animate-slide-right">
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <span className="text-warning-400">🏆</span> Top Performers
                        </h2>
                        <div className="space-y-3">
                            {leaderboard.map((student, index) => (
                                <div key={student.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${index === 0 ? 'bg-yellow-500 text-black' :
                                            index === 1 ? 'bg-gray-400 text-black' :
                                                index === 2 ? 'bg-orange-700 text-white' :
                                                    'bg-gray-800 text-gray-400'
                                        }`}>
                                        {index + 1}
                                    </div>
                                    <span className="text-xl">{student.avatar}</span>
                                    <div className="flex-1 truncate font-medium">{student.name}</div>
                                    <div className="font-mono text-primary-400">{formatPoints(student.points)}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Rewards Management */}
                    <div id="rewards-section" className="glass-panel p-6 animate-slide-right" style={{ animationDelay: '0.1s' }}>
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <span className="text-secondary-400">🎁</span> Reward Store
                        </h2>
                        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                            {rewards.map((reward) => (
                                <div key={reward.id} className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-secondary-500/30 transition-all">
                                    <div className="flex items-start gap-3 mb-3">
                                        <span className="text-3xl">{reward.icon}</span>
                                        <div>
                                            <h3 className="font-bold text-sm">{reward.name}</h3>
                                            <div className="flex gap-2 mt-1">
                                                <span className="text-xs font-mono text-secondary-400">{reward.cost} PTS</span>
                                                <span className="text-xs text-gray-500">Stock: {reward.stock}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <select
                                        className="input-tech text-xs py-2"
                                        onChange={(e) => {
                                            const student = students.find(s => s.id === parseInt(e.target.value));
                                            if (student) handleRedeemClick(student, reward);
                                            e.target.value = "";
                                        }}
                                        defaultValue=""
                                    >
                                        <option value="" disabled>Redeem for...</option>
                                        {students.map(s => (
                                            <option
                                                key={s.id}
                                                value={s.id}
                                                disabled={s.points < reward.cost || reward.stock === 0}
                                            >
                                                {s.name} {s.points < reward.cost ? '(Insufficient Pts)' : ''}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Redeem Modal */}
            <Modal
                isOpen={showRedeemModal}
                onClose={() => setShowRedeemModal(false)}
                title="Confirm Redemption"
            >
                {selectedStudent && selectedReward && (
                    <div className="space-y-6">
                        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                            <p className="text-xs text-gray-400 uppercase mb-2">Student</p>
                            <div className="flex items-center gap-3">
                                <span className="text-2xl">{selectedStudent.avatar}</span>
                                <div>
                                    <p className="font-bold">{selectedStudent.name}</p>
                                    <p className="text-sm text-primary-400 font-mono">{selectedStudent.points} PTS Available</p>
                                </div>
                            </div>
                        </div>

                        <div className="text-center text-2xl text-gray-500">⬇️</div>

                        <div className="p-4 rounded-xl bg-secondary-500/10 border border-secondary-500/20">
                            <p className="text-xs text-secondary-400 uppercase mb-2">Reward</p>
                            <div className="flex items-center gap-3">
                                <span className="text-2xl">{selectedReward.icon}</span>
                                <div>
                                    <p className="font-bold text-white">{selectedReward.name}</p>
                                    <p className="text-sm text-secondary-400 font-mono">-{selectedReward.cost} PTS</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button onClick={() => setShowRedeemModal(false)} className="flex-1 btn-outline">Cancel</button>
                            <button onClick={handleConfirmRedeem} className="flex-1 btn-secondary">Confirm Redeem</button>
                        </div>
                    </div>
                )}
            </Modal>

            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        </Layout>
    );
};

export default NGODashboard;

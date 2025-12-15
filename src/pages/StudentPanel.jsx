import { useState } from 'react';
import { useApp } from '../context/AppContext';
import Layout from '../components/Layout';
import { formatPoints, formatDate, daysUntilTarget } from '../utils/helpers';
import Modal from '../components/Modal';
import Toast from '../components/Toast';
import AnimatedCounter from '../components/AnimatedCounter';
import CoinRain from '../components/CoinRain';
import { expenseCategories } from '../data/mockData';

const StudentPanel = () => {
    const {
        getCurrentStudent,
        chores,
        shopItems,
        transactions,
        virtualBank,
        completeChore,
        purchaseItem,
        updateGoal,
        depositToBank,
        withdrawFromBank,
        toggleInterest,
        addTransaction,
    } = useApp();

    const student = getCurrentStudent();
    const [showChoreModal, setShowChoreModal] = useState(false);
    const [selectedChore, setSelectedChore] = useState(null);
    const [showShopModal, setShowShopModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [showGoalModal, setShowGoalModal] = useState(false);
    const [showExpenseModal, setShowExpenseModal] = useState(false);
    const [showBankModal, setShowBankModal] = useState(false);
    const [bankAction, setBankAction] = useState('deposit');
    const [bankAmount, setBankAmount] = useState('');
    const [toast, setToast] = useState(null);
    const [showCoinRain, setShowCoinRain] = useState(false);

    // Form states
    const [goalForm, setGoalForm] = useState({
        name: student.savingsGoal.name,
        targetAmount: student.savingsGoal.targetAmount,
        targetDate: student.savingsGoal.targetDate,
    });

    const [expenseForm, setExpenseForm] = useState({
        amount: '',
        category: 'Snacks',
        description: '',
    });

    // Handlers
    const handleCompleteChore = () => {
        if (selectedChore) {
            const success = completeChore(selectedChore.id);
            if (success) {
                setShowCoinRain(true);
                setToast({ message: `Quest Complete! +${selectedChore.points} XP`, type: 'success' });
            } else {
                setToast({ message: 'Quest already completed!', type: 'error' });
            }
        }
        setShowChoreModal(false);
    };

    const handlePurchase = () => {
        if (selectedItem) {
            const success = purchaseItem(selectedItem.id);
            setToast({
                message: success ? `Acquired: ${selectedItem.name}!` : 'Insufficient Funds!',
                type: success ? 'success' : 'error'
            });
        }
        setShowShopModal(false);
    };

    const handleBankOperation = () => {
        const amount = parseInt(bankAmount);
        if (!amount) return;

        let success = false;
        if (bankAction === 'deposit') {
            success = depositToBank(amount);
            setToast({ message: success ? 'Deposit Successful' : 'Insufficient Funds', type: success ? 'success' : 'error' });
        } else {
            success = withdrawFromBank(amount);
            setToast({ message: success ? 'Withdrawal Successful' : 'Insufficient Bank Balance', type: success ? 'success' : 'error' });
        }
        if (success) {
            setShowBankModal(false);
            setBankAmount('');
        }
    };

    const handleUpdateGoal = () => {
        if (!goalForm.name || !goalForm.targetAmount || !goalForm.targetDate) {
            setToast({ message: 'Please fill all fields', type: 'error' });
            return;
        }
        updateGoal(student.id, {
            ...student.savingsGoal,
            name: goalForm.name,
            targetAmount: parseInt(goalForm.targetAmount),
            targetDate: goalForm.targetDate
        });
        setToast({ message: 'Target Updated Successfully', type: 'success' });
        setShowGoalModal(false);
    };

    const handleAddExpense = () => {
        if (!expenseForm.amount) {
            setToast({ message: 'Please enter an amount', type: 'error' });
            return;
        }
        addTransaction({
            type: 'expense',
            amount: parseInt(expenseForm.amount),
            category: expenseForm.category,
            description: expenseForm.description || expenseForm.category,
            date: new Date().toISOString()
        });
        setToast({ message: 'Expense Logged', type: 'success' });
        setShowExpenseModal(false);
        setExpenseForm({ amount: '', category: 'Snacks', description: '' });
    };

    const daysLeft = daysUntilTarget(student.savingsGoal.targetDate);
    const goalProgress = Math.min((student.savingsGoal.currentAmount / student.savingsGoal.targetAmount) * 100, 100);

    return (
        <Layout role="student">
            <CoinRain show={showCoinRain} onComplete={() => setShowCoinRain(false)} />

            {/* Header Section */}
            <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6 animate-fade-in">
                <div>
                    <p className="text-primary-400 font-mono text-sm mb-1 tracking-wider uppercase">Welcome back, Commander</p>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-white">
                        {student.name}
                    </h1>
                </div>

                <div className="flex items-center gap-4">
                    <div className="glass-panel px-6 py-3 flex items-center gap-4">
                        <div className="text-right">
                            <p className="text-xs text-gray-400 uppercase tracking-wider font-bold">Wallet Balance</p>
                            <p className="text-3xl font-mono font-bold text-primary-400">
                                <AnimatedCounter value={student.points} />
                            </p>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-primary-500/20 flex items-center justify-center text-2xl border border-primary-500/50">
                            💰
                        </div>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* Left Column (8 cols) */}
                <div className="lg:col-span-8 space-y-8">

                    {/* Bank Card Section */}
                    <section id="bank-section" className="animate-slide-up">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <span className="text-accent-400">🏦</span> Virtual Bank
                            </h2>
                            <button onClick={toggleInterest} className="text-xs font-mono text-accent-400 hover:text-white transition-colors">
                                {virtualBank.interestEnabled ? '● SAVINGS GROWTH: ON' : '○ SAVINGS GROWTH: OFF'}
                            </button>
                        </div>

                        <div className="relative h-64 w-full max-w-md mx-auto md:mx-0 rounded-3xl overflow-hidden shadow-2xl transition-transform hover:scale-[1.02] duration-500 group">
                            {/* Card Background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600"></div>
                            <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                            {/* Card Content */}
                            <div className="relative h-full p-8 flex flex-col justify-between text-white">
                                <div className="flex justify-between items-start">
                                    <div className="w-12 h-8 rounded bg-yellow-400/80 flex items-center justify-center">
                                        <div className="w-8 h-5 border-2 border-yellow-600/50 rounded-sm grid grid-cols-2 gap-0.5 p-0.5">
                                            <div className="bg-yellow-600/50 rounded-sm"></div>
                                            <div className="bg-yellow-600/50 rounded-sm"></div>
                                        </div>
                                    </div>
                                    <span className="font-mono text-lg tracking-widest opacity-80">FINMAN BANK</span>
                                </div>

                                <div className="space-y-1">
                                    <p className="text-xs opacity-70 uppercase tracking-wider">Total Balance</p>
                                    <p className="text-4xl font-mono font-bold tracking-tight">
                                        <AnimatedCounter value={virtualBank.balance} />
                                    </p>
                                </div>

                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="text-xs opacity-70 uppercase">Card Holder</p>
                                        <p className="font-display font-bold tracking-wide uppercase">{student.name}</p>
                                    </div>
                                    <div className="text-2xl">💎</div>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4 mt-6 max-w-md">
                            <button
                                onClick={() => { setBankAction('deposit'); setShowBankModal(true); }}
                                className="flex-1 btn-primary"
                            >
                                Deposit
                            </button>
                            <button
                                onClick={() => { setBankAction('withdraw'); setShowBankModal(true); }}
                                className="flex-1 btn-secondary"
                            >
                                Withdraw
                            </button>
                        </div>
                    </section>

                    {/* Quests (Chores) */}
                    <section id="quests-section" className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <span className="text-warning-400">📜</span> Active Quests
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {chores.map((chore) => (
                                <div
                                    key={chore.id}
                                    onClick={() => !chore.completed && (setSelectedChore(chore), setShowChoreModal(true))}
                                    className={`glass-card relative overflow-hidden ${chore.completed ? 'opacity-50 grayscale' : ''}`}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="text-4xl p-3 bg-white/5 rounded-2xl">{chore.icon}</div>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-lg mb-1">{chore.title}</h3>
                                            <p className="text-sm text-gray-400 mb-3">{chore.description}</p>
                                            <div className="flex items-center gap-2">
                                                <span className="badge-warning text-xs">+{chore.points} XP</span>
                                                {chore.completed && <span className="badge-success text-xs">COMPLETED</span>}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Marketplace */}
                    <section id="market-section" className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <span className="text-secondary-400">🛍️</span> Marketplace
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {shopItems.map((item) => (
                                <div
                                    key={item.id}
                                    onClick={() => !item.owned && (setSelectedItem(item), setShowShopModal(true))}
                                    className={`glass-card text-center group ${item.owned ? 'opacity-60' : ''}`}
                                >
                                    <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                                    <h3 className="font-bold text-sm mb-1 truncate">{item.name}</h3>
                                    <div className="flex justify-center">
                                        {item.owned ? (
                                            <span className="text-xs font-bold text-success-400">OWNED</span>
                                        ) : (
                                            <span className="text-xs font-mono font-bold text-secondary-400">{item.cost} PTS</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Right Column (4 cols) */}
                <div className="lg:col-span-4 space-y-8">

                    {/* Savings Goal Widget */}
                    <div className="glass-panel p-6 animate-slide-right">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-lg">Target Goal</h3>
                            <button onClick={() => setShowGoalModal(true)} className="text-gray-400 hover:text-white">✏️</button>
                        </div>

                        <div className="text-center mb-6">
                            <div className="w-24 h-24 mx-auto rounded-full border-4 border-surface flex items-center justify-center relative mb-3">
                                <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                                    <circle cx="50" cy="50" r="45" fill="none" stroke="#1e293b" strokeWidth="8" />
                                    <circle
                                        cx="50" cy="50" r="45"
                                        fill="none"
                                        stroke="#2dd4bf"
                                        strokeWidth="8"
                                        strokeDasharray="283"
                                        strokeDashoffset={283 - (283 * goalProgress / 100)}
                                        className="transition-all duration-1000 ease-out"
                                    />
                                </svg>
                                <span className="text-2xl font-bold font-mono">{Math.round(goalProgress)}%</span>
                            </div>
                            <h4 className="font-bold text-xl">{student.savingsGoal.name}</h4>
                            <p className="text-sm text-gray-400">{daysLeft} days remaining</p>
                        </div>

                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-400">Current</span>
                                <span className="font-mono text-primary-400">{student.savingsGoal.currentAmount}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Target</span>
                                <span className="font-mono text-white">{student.savingsGoal.targetAmount}</span>
                            </div>
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="glass-panel p-6 animate-slide-right" style={{ animationDelay: '0.1s' }}>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-lg">Data Log</h3>
                            <button onClick={() => setShowExpenseModal(true)} className="text-xs bg-white/10 px-2 py-1 rounded hover:bg-white/20">+ ADD</button>
                        </div>
                        <div className="space-y-3">
                            {transactions.slice(0, 5).map((t) => (
                                <div key={t.id} className="flex items-center justify-between text-sm p-2 rounded hover:bg-white/5 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <span className="text-lg">{t.type === 'income' ? '↗️' : '↘️'}</span>
                                        <div>
                                            <p className="font-medium">{t.description}</p>
                                            <p className="text-xs text-gray-500">{formatDate(t.date)}</p>
                                        </div>
                                    </div>
                                    <span className={`font-mono font-bold ${t.type === 'income' ? 'text-success-400' : 'text-secondary-400'}`}>
                                        {t.type === 'income' ? '+' : '-'}{t.amount}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            {/* Modals */}
            <Modal isOpen={showChoreModal} onClose={() => setShowChoreModal(false)} title="Quest Details">
                {selectedChore && (
                    <div className="text-center space-y-6">
                        <div className="text-6xl animate-bounce-subtle">{selectedChore.icon}</div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{selectedChore.title}</h3>
                            <p className="text-gray-500">{selectedChore.description}</p>
                        </div>
                        <div className="bg-warning-500/10 p-4 rounded-xl border border-warning-500/20">
                            <p className="text-sm text-warning-600 font-bold uppercase">Reward</p>
                            <p className="text-4xl font-mono font-bold text-warning-500">+{selectedChore.points} XP</p>
                        </div>
                        <button onClick={handleCompleteChore} className="w-full btn-primary">Complete Quest</button>
                    </div>
                )}
            </Modal>

            <Modal isOpen={showBankModal} onClose={() => setShowBankModal(false)} title={bankAction === 'deposit' ? 'Deposit' : 'Withdraw'}>
                <div className="space-y-4">
                    <input
                        type="number"
                        value={bankAmount}
                        onChange={(e) => setBankAmount(e.target.value)}
                        className="input-tech"
                        placeholder="Enter Amount"
                    />
                    <button onClick={handleBankOperation} className="w-full btn-primary">Confirm Transaction</button>
                </div>
            </Modal>

            <Modal isOpen={showShopModal} onClose={() => setShowShopModal(false)} title="Confirm Purchase">
                {selectedItem && (
                    <div className="text-center space-y-4">
                        <div className="text-6xl">{selectedItem.icon}</div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{selectedItem.name}</h3>
                        <p className="text-2xl font-mono font-bold text-secondary-500">{selectedItem.cost} PTS</p>
                        <button onClick={handlePurchase} className="w-full btn-secondary">Buy Now</button>
                    </div>
                )}
            </Modal>

            <Modal isOpen={showGoalModal} onClose={() => setShowGoalModal(false)} title="Update Target">
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Goal Name</label>
                        <input
                            type="text"
                            value={goalForm.name}
                            onChange={(e) => setGoalForm({ ...goalForm, name: e.target.value })}
                            className="input-tech"
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Target Amount</label>
                        <input
                            type="number"
                            value={goalForm.targetAmount}
                            onChange={(e) => setGoalForm({ ...goalForm, targetAmount: e.target.value })}
                            className="input-tech"
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Target Date</label>
                        <input
                            type="date"
                            value={goalForm.targetDate}
                            onChange={(e) => setGoalForm({ ...goalForm, targetDate: e.target.value })}
                            className="input-tech"
                        />
                    </div>
                    <button onClick={handleUpdateGoal} className="w-full btn-primary">Update Target</button>
                </div>
            </Modal>

            <Modal isOpen={showExpenseModal} onClose={() => setShowExpenseModal(false)} title="Log Expense">
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Amount</label>
                        <input
                            type="number"
                            value={expenseForm.amount}
                            onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                            className="input-tech"
                            placeholder="0"
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Category</label>
                        <div className="grid grid-cols-3 gap-2">
                            {expenseCategories.map(cat => (
                                <button
                                    key={cat.id}
                                    onClick={() => setExpenseForm({ ...expenseForm, category: cat.name })}
                                    className={`p-2 rounded-lg border text-xs ${expenseForm.category === cat.name ? 'border-primary-500 bg-primary-500/20 text-primary-400' : 'border-white/10 hover:bg-white/5'}`}
                                >
                                    {cat.icon} {cat.name}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm text-gray-400 mb-1">Description</label>
                        <input
                            type="text"
                            value={expenseForm.description}
                            onChange={(e) => setExpenseForm({ ...expenseForm, description: e.target.value })}
                            className="input-tech"
                            placeholder="Optional"
                        />
                    </div>
                    <button onClick={handleAddExpense} className="w-full btn-secondary">Log Expense</button>
                </div>
            </Modal>

            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        </Layout>
    );
};

export default StudentPanel;

import { createContext, useContext, useState, useEffect } from 'react';
import {
    mockStudents,
    mockChores,
    mockShopItems,
    mockBadges,
    mockTransactions,
    mockRewards,
    ngoInfo,
} from '../data/mockData';
import { saveToLocalStorage, loadFromLocalStorage } from '../utils/helpers';

const AppContext = createContext();

export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useApp must be used within AppProvider');
    }
    return context;
};

export const AppProvider = ({ children }) => {
    // Initialize state from localStorage or use mock data
    const [students, setStudents] = useState(() =>
        loadFromLocalStorage('students', mockStudents)
    );
    const [chores, setChores] = useState(() =>
        loadFromLocalStorage('chores', mockChores)
    );
    const [shopItems, setShopItems] = useState(() =>
        loadFromLocalStorage('shopItems', mockShopItems)
    );
    const [badges, setBadges] = useState(() =>
        loadFromLocalStorage('badges', mockBadges)
    );
    const [transactions, setTransactions] = useState(() =>
        loadFromLocalStorage('transactions', mockTransactions)
    );
    const [rewards, setRewards] = useState(() =>
        loadFromLocalStorage('rewards', mockRewards)
    );
    const [currentStudentId, setCurrentStudentId] = useState(() =>
        loadFromLocalStorage('currentStudentId', 1)
    );
    const [virtualBank, setVirtualBank] = useState(() =>
        loadFromLocalStorage('virtualBank', { balance: 0, interestEnabled: false })
    );

    // Save to localStorage whenever state changes
    useEffect(() => {
        saveToLocalStorage('students', students);
    }, [students]);

    useEffect(() => {
        saveToLocalStorage('chores', chores);
    }, [chores]);

    useEffect(() => {
        saveToLocalStorage('shopItems', shopItems);
    }, [shopItems]);

    useEffect(() => {
        saveToLocalStorage('badges', badges);
    }, [badges]);

    useEffect(() => {
        saveToLocalStorage('transactions', transactions);
    }, [transactions]);

    useEffect(() => {
        saveToLocalStorage('rewards', rewards);
    }, [rewards]);

    useEffect(() => {
        saveToLocalStorage('currentStudentId', currentStudentId);
    }, [currentStudentId]);

    useEffect(() => {
        saveToLocalStorage('virtualBank', virtualBank);
    }, [virtualBank]);

    // Get current student
    const getCurrentStudent = () => {
        return students.find((s) => s.id === currentStudentId) || students[0];
    };

    // Update student
    const updateStudent = (studentId, updates) => {
        setStudents((prev) =>
            prev.map((student) =>
                student.id === studentId ? { ...student, ...updates } : student
            )
        );
    };

    // Add points to student
    const addPoints = (studentId, points, description = '') => {
        const student = students.find((s) => s.id === studentId);
        if (student) {
            updateStudent(studentId, {
                points: student.points + points,
                totalEarned: student.totalEarned + points,
            });

            // Add transaction
            addTransaction({
                type: 'income',
                category: 'Chore',
                amount: points,
                date: new Date().toISOString().split('T')[0],
                description: description || 'Points earned',
            });
        }
    };

    // Deduct points from student
    const deductPoints = (studentId, points, description = '') => {
        const student = students.find((s) => s.id === studentId);
        if (student && student.points >= points) {
            updateStudent(studentId, {
                points: student.points - points,
                totalSpent: student.totalSpent + points,
            });

            // Add transaction
            addTransaction({
                type: 'expense',
                category: 'Purchase',
                amount: points,
                date: new Date().toISOString().split('T')[0],
                description: description || 'Points spent',
            });

            return true;
        }
        return false;
    };

    // Complete chore
    const completeChore = (choreId) => {
        const chore = chores.find((c) => c.id === choreId);
        if (chore && !chore.completed) {
            setChores((prev) =>
                prev.map((c) => (c.id === choreId ? { ...c, completed: true } : c))
            );
            addPoints(currentStudentId, chore.points, chore.title);
            return true;
        }
        return false;
    };

    // Reset chores (for demo purposes)
    const resetChores = () => {
        setChores((prev) => prev.map((c) => ({ ...c, completed: false })));
    };

    // Purchase shop item
    const purchaseItem = (itemId) => {
        const item = shopItems.find((i) => i.id === itemId);
        const student = getCurrentStudent();

        if (item && student && student.points >= item.cost && !item.owned) {
            const success = deductPoints(currentStudentId, item.cost, item.name);
            if (success) {
                setShopItems((prev) =>
                    prev.map((i) => (i.id === itemId ? { ...i, owned: true } : i))
                );
                return true;
            }
        }
        return false;
    };

    // Redeem reward (NGO side)
    const redeemReward = (studentId, rewardId) => {
        const reward = rewards.find((r) => r.id === rewardId);
        const student = students.find((s) => s.id === studentId);

        if (reward && student && student.points >= reward.cost && reward.stock > 0) {
            const success = deductPoints(studentId, reward.cost, reward.name);
            if (success) {
                setRewards((prev) =>
                    prev.map((r) =>
                        r.id === rewardId ? { ...r, stock: r.stock - 1 } : r
                    )
                );
                return true;
            }
        }
        return false;
    };

    // Add transaction
    const addTransaction = (transaction) => {
        const newTransaction = {
            id: Date.now(),
            ...transaction,
        };
        setTransactions((prev) => [newTransaction, ...prev].slice(0, 50)); // Keep last 50
    };

    // Update savings goal
    const updateGoal = (studentId, goal) => {
        updateStudent(studentId, { savingsGoal: goal });
    };

    // Deposit to virtual bank
    const depositToBank = (amount) => {
        const student = getCurrentStudent();
        if (student && student.points >= amount) {
            const success = deductPoints(currentStudentId, amount, 'Deposit to bank');
            if (success) {
                setVirtualBank((prev) => ({
                    ...prev,
                    balance: prev.balance + amount,
                }));
                return true;
            }
        }
        return false;
    };

    // Withdraw from virtual bank
    const withdrawFromBank = (amount) => {
        if (virtualBank.balance >= amount) {
            setVirtualBank((prev) => ({
                ...prev,
                balance: prev.balance - amount,
            }));
            addPoints(currentStudentId, amount, 'Withdraw from bank');
            return true;
        }
        return false;
    };

    // Toggle interest
    const toggleInterest = () => {
        setVirtualBank((prev) => ({
            ...prev,
            interestEnabled: !prev.interestEnabled,
        }));
    };

    const value = {
        // State
        students,
        chores,
        shopItems,
        badges,
        transactions,
        rewards,
        ngoInfo,
        currentStudentId,
        virtualBank,

        // Getters
        getCurrentStudent,

        // Actions
        setCurrentStudentId,
        updateStudent,
        addPoints,
        deductPoints,
        completeChore,
        resetChores,
        purchaseItem,
        redeemReward,
        addTransaction,
        updateGoal,
        depositToBank,
        withdrawFromBank,
        toggleInterest,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

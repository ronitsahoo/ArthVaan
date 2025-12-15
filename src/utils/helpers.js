// Utility functions for FinMan application

/**
 * Format currency/points with commas
 */
export const formatPoints = (points) => {
    return points.toLocaleString();
};

/**
 * Calculate percentage for progress bars
 */
export const calculatePercentage = (current, target) => {
    if (target === 0) return 0;
    const percentage = (current / target) * 100;
    return Math.min(Math.round(percentage), 100);
};

/**
 * Format date to readable string
 */
export const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
};

/**
 * Calculate days until target date
 */
export const daysUntilTarget = (targetDate) => {
    const today = new Date();
    const target = new Date(targetDate);
    const diffTime = target - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
};

/**
 * Get level from points
 */
export const getLevelFromPoints = (points) => {
    if (points < 200) return 1;
    if (points < 500) return 2;
    if (points < 1000) return 3;
    if (points < 1500) return 4;
    if (points < 2000) return 5;
    return Math.floor(points / 500) + 1;
};

/**
 * Calculate daily interest (simple simulation)
 */
export const calculateDailyInterest = (principal, days = 1) => {
    const annualRate = 0.05; // 5% annual interest
    const dailyRate = annualRate / 365;
    return Math.round(principal * dailyRate * days);
};

/**
 * Get badge color class
 */
export const getBadgeColor = (badgeId) => {
    const colors = {
        'first-saver': 'from-yellow-400 to-yellow-600',
        'chore-master': 'from-orange-400 to-orange-600',
        'quiz-champion': 'from-purple-400 to-purple-600',
        'super-saver': 'from-blue-400 to-blue-600',
        'budget-buddy': 'from-green-400 to-green-600',
        'goal-getter': 'from-red-400 to-red-600',
    };
    return colors[badgeId] || 'from-neutral-400 to-neutral-600';
};

/**
 * Generate random avatar color
 */
export const getAvatarColor = (id) => {
    const colors = [
        'bg-gradient-to-br from-pink-400 to-pink-600',
        'bg-gradient-to-br from-blue-400 to-blue-600',
        'bg-gradient-to-br from-green-400 to-green-600',
        'bg-gradient-to-br from-purple-400 to-purple-600',
        'bg-gradient-to-br from-orange-400 to-orange-600',
        'bg-gradient-to-br from-red-400 to-red-600',
    ];
    return colors[id % colors.length];
};

/**
 * Get streak emoji based on count
 */
export const getStreakEmoji = (streak) => {
    if (streak >= 10) return '🔥🔥🔥';
    if (streak >= 5) return '🔥🔥';
    if (streak >= 1) return '🔥';
    return '⭐';
};

/**
 * Validate savings goal
 */
export const validateGoal = (goalName, targetAmount, targetDate) => {
    const errors = [];

    if (!goalName || goalName.trim().length < 3) {
        errors.push('Goal name must be at least 3 characters');
    }

    if (!targetAmount || targetAmount < 50) {
        errors.push('Target amount must be at least 50 points');
    }

    if (!targetDate) {
        errors.push('Please select a target date');
    } else {
        const target = new Date(targetDate);
        const today = new Date();
        if (target <= today) {
            errors.push('Target date must be in the future');
        }
    }

    return errors;
};

/**
 * Get recommendation based on goal progress
 */
export const getGoalRecommendation = (currentAmount, targetAmount, daysLeft) => {
    const remaining = targetAmount - currentAmount;
    const dailyTarget = Math.ceil(remaining / Math.max(daysLeft, 1));

    if (currentAmount >= targetAmount) {
        return {
            message: "🎉 Congratulations! You've reached your goal!",
            type: 'success',
        };
    }

    if (daysLeft < 0) {
        return {
            message: "⏰ Your target date has passed. Consider setting a new date!",
            type: 'warning',
        };
    }

    if (dailyTarget > 100) {
        return {
            message: `💪 You need to earn ${dailyTarget} points daily. Complete more chores and quizzes!`,
            type: 'info',
        };
    }

    if (dailyTarget > 50) {
        return {
            message: `📈 Earn ${dailyTarget} points daily to reach your goal on time!`,
            type: 'info',
        };
    }

    return {
        message: `✨ You're on track! Just ${dailyTarget} points daily will get you there!`,
        type: 'success',
    };
};

/**
 * Sort students by different criteria
 */
export const sortStudents = (students, criteria) => {
    const sorted = [...students];

    switch (criteria) {
        case 'points':
            return sorted.sort((a, b) => b.points - a.points);
        case 'streak':
            return sorted.sort((a, b) => b.streak - a.streak);
        case 'progress':
            return sorted.sort((a, b) => b.progress - a.progress);
        case 'name':
            return sorted.sort((a, b) => a.name.localeCompare(b.name));
        default:
            return sorted;
    }
};

/**
 * Filter students by search query
 */
export const filterStudents = (students, query) => {
    if (!query || query.trim() === '') return students;

    const lowerQuery = query.toLowerCase();
    return students.filter(student =>
        student.name.toLowerCase().includes(lowerQuery)
    );
};

/**
 * Get transaction icon based on type
 */
export const getTransactionIcon = (type) => {
    return type === 'income' ? '💰' : '💸';
};

/**
 * Get transaction color based on type
 */
export const getTransactionColor = (type) => {
    return type === 'income'
        ? 'text-success-600 bg-success-50'
        : 'text-danger-600 bg-danger-50';
};

/**
 * Save data to localStorage
 */
export const saveToLocalStorage = (key, data) => {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('Error saving to localStorage:', error);
        return false;
    }
};

/**
 * Load data from localStorage
 */
export const loadFromLocalStorage = (key, defaultValue = null) => {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
        console.error('Error loading from localStorage:', error);
        return defaultValue;
    }
};

/**
 * Generate unique ID
 */
export const generateId = () => {
    return Date.now() + Math.random().toString(36).substr(2, 9);
};

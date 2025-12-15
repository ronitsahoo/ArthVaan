import { calculatePercentage } from '../utils/helpers';

const ProgressBar = ({ current, target, color = 'success', showLabel = true, height = 'h-3', animated = true }) => {
    const percentage = calculatePercentage(current, target);

    const colorClasses = {
        success: 'bg-gradient-to-r from-success-500 to-success-600 dark:from-success-600 dark:to-success-700',
        primary: 'bg-gradient-to-r from-primary-500 to-primary-600 dark:from-primary-600 dark:to-primary-700',
        secondary: 'bg-gradient-to-r from-secondary-500 to-secondary-600 dark:from-secondary-600 dark:to-secondary-700',
        accent: 'bg-gradient-to-r from-accent-500 to-accent-600 dark:from-accent-600 dark:to-accent-700',
    };

    return (
        <div className="w-full">
            {showLabel && (
                <div className="flex justify-between items-center mb-2 text-sm">
                    <span className="font-semibold text-gray-700 dark:text-gray-300">
                        <span className="coin-icon">💰</span> {current.toLocaleString()} / {target.toLocaleString()}
                    </span>
                    <span className="font-bold text-gray-900 dark:text-white bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full text-xs">
                        {percentage}%
                    </span>
                </div>
            )}
            <div className={`progress-bar ${height}`}>
                <div
                    className={`progress-fill ${colorClasses[color]} ${animated ? '' : 'after:hidden'}`}
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
};

export default ProgressBar;

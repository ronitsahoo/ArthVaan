import { useEffect } from 'react';

const Toast = ({ message, type = 'info', onClose, duration = 3000 }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    const icons = {
        success: '✅',
        error: '❌',
        info: 'ℹ️',
        warning: '⚠️',
    };

    const styles = {
        success: 'toast-success',
        error: 'toast-error',
        info: 'toast-info',
        warning: 'border-warning-500',
    };

    return (
        <div className={`${styles[type]} toast`}>
            <span className="text-2xl">{icons[type]}</span>
            <p className="font-medium text-neutral-800">{message}</p>
            <button
                onClick={onClose}
                className="ml-auto text-neutral-400 hover:text-neutral-600 transition-colors"
                aria-label="Close notification"
            >
                ✕
            </button>
        </div>
    );
};

export default Toast;

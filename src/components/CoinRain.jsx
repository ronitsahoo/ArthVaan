import { useEffect, useState } from 'react';

const CoinRain = ({ show, onComplete }) => {
    const [coins, setCoins] = useState([]);

    useEffect(() => {
        if (show) {
            // Generate random coins
            const newCoins = Array.from({ length: 20 }, (_, i) => ({
                id: i,
                left: Math.random() * 100,
                delay: Math.random() * 0.5,
                duration: 1 + Math.random() * 0.5,
            }));
            setCoins(newCoins);

            // Clear after animation
            const timer = setTimeout(() => {
                setCoins([]);
                if (onComplete) onComplete();
            }, 2000);

            return () => clearTimeout(timer);
        }
    }, [show, onComplete]);

    if (!show || coins.length === 0) return null;

    return (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
            {coins.map((coin) => (
                <div
                    key={coin.id}
                    className="absolute text-4xl animate-bounce-subtle"
                    style={{
                        left: `${coin.left}%`,
                        top: '-50px',
                        animationDelay: `${coin.delay}s`,
                        animationDuration: `${coin.duration}s`,
                        animationName: 'coinFall',
                    }}
                >
                    💰
                </div>
            ))}
            <style>{`
        @keyframes coinFall {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
        </div>
    );
};

export default CoinRain;

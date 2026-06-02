import React, { useEffect, useState } from 'react';

interface DamageNumberProps {
  damage: number;
  x: number;
  y: number;
  onComplete: () => void;
}

export const DamageNumber: React.FC<DamageNumberProps> = ({
  damage,
  x,
  y,
  onComplete,
}) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 1000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      className="absolute pointer-events-none animate-slide-up font-oswald font-bold text-4xl text-red-500 drop-shadow-lg"
      style={{
        left: x,
        top: y,
        textShadow: '0 0 10px rgba(255, 0, 0, 0.8), 2px 2px 0 #000',
      }}
    >
      -{damage}
    </div>
  );
};

export default DamageNumber;


import { useEffect, useState } from 'react';

interface AudioMeterProps {
  label: string;
  level: number;
  color: 'primary' | 'secondary';
}

const AudioMeter = ({ label, level, color }: AudioMeterProps) => {
  const [animatedLevel, setAnimatedLevel] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedLevel(level);
    }, 100);
    return () => clearTimeout(timer);
  }, [level]);

  const getBarColor = (index: number, currentLevel: number) => {
    const threshold = (index + 1) * 10;
    if (currentLevel >= threshold) {
      if (threshold > 80) return 'bg-red-500';
      if (threshold > 60) return color === 'primary' ? 'bg-audio-secondary' : 'bg-audio-primary';
      return color === 'primary' ? 'bg-audio-primary' : 'bg-audio-secondary';
    }
    return 'bg-audio-muted/30';
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-white">{label}</span>
        <span className="text-sm text-audio-muted">{level}%</span>
      </div>
      
      <div className="flex items-center gap-1 h-6">
        {Array.from({ length: 10 }, (_, i) => (
          <div
            key={i}
            className={`flex-1 h-4 rounded-sm transition-all duration-300 ${getBarColor(i, animatedLevel)}`}
            style={{
              opacity: animatedLevel >= (i + 1) * 10 ? 1 : 0.3,
              transform: animatedLevel >= (i + 1) * 10 ? 'scaleY(1)' : 'scaleY(0.5)',
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default AudioMeter;

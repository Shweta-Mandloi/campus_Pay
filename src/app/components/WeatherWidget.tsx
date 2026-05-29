import { Cloud, CloudRain, Sun, Wind } from 'lucide-react';
import { useState } from 'react';

interface ForecastDay {
  day: string;
  high: number;
  low: number;
  condition: 'sunny' | 'cloudy' | 'rainy';
}

const weatherIcons = {
  sunny: Sun,
  cloudy: Cloud,
  rainy: CloudRain,
};

export function WeatherWidget() {
  const [forecast] = useState<ForecastDay[]>([
    { day: 'Thu', high: 72, low: 58, condition: 'sunny' },
    { day: 'Fri', high: 68, low: 55, condition: 'cloudy' },
    { day: 'Sat', high: 65, low: 52, condition: 'rainy' },
    { day: 'Sun', high: 70, low: 56, condition: 'sunny' },
    { day: 'Mon', high: 74, low: 60, condition: 'sunny' },
  ]);

  return (
    <div className="bg-card border border-border rounded-lg p-5">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-muted-foreground mb-1">San Francisco</h2>
          <div className="flex items-baseline gap-2">
            <span className="text-[3.5rem] leading-none font-mono">72°</span>
            <span className="text-muted-foreground font-mono">F</span>
          </div>
          <p className="text-muted-foreground mt-2">Partly Cloudy</p>
        </div>
        <Sun className="w-16 h-16 text-primary" strokeWidth={1.5} />
      </div>

      <div className="flex items-center gap-4 pb-4 mb-4 border-b border-border">
        <div className="flex items-center gap-2 text-sm">
          <Wind className="w-4 h-4 text-muted-foreground" />
          <span className="font-mono">12 mph</span>
        </div>
        <div className="text-sm">
          <span className="text-muted-foreground">Humidity:</span>{' '}
          <span className="font-mono">65%</span>
        </div>
      </div>

      <div className="space-y-2.5">
        {forecast.map((day) => {
          const Icon = weatherIcons[day.condition];
          return (
            <div key={day.day} className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground w-10">{day.day}</span>
              <Icon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              <div className="flex gap-3 font-mono">
                <span>{day.high}°</span>
                <span className="text-muted-foreground">{day.low}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

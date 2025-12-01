import { useState } from 'react';
import { useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  TimeScale,
  Tooltip,
  Filler,
} from 'chart.js';
import 'chartjs-adapter-date-fns';
import { generateInitialData } from '../Utils/MockData';

ChartJS.register(LineElement, PointElement, LinearScale, TimeScale, Tooltip, Filler);

export default function PriceChart() {
  const [points, setPoints] = useState(() => generateInitialData(120));
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setPoints((prev) => {
        const last = prev[prev.length - 1];
        let nextY = last.y + (Math.random() - 0.5) * 25;
        nextY = Number(nextY.toFixed(2));
        const next = { t: Date.now(), y: nextY };
        return [...prev.slice(1), next];
      });
    }, 1000);
    return () => clearInterval(id);
  }, [playing]);

  const data = {
    datasets: [
      {
        data: points.map((p) => ({ x: p.t, y: p.y })),
        borderColor: '#f6b042',
        backgroundColor: 'rgba(246,176,66,0.08)',
        fill: true,
        tension: 0.25,
        pointRadius: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { intersect: false, mode: 'index' as const },
    scales: {
      x: {
        type: 'time' as const,
        time: { unit: 'second' },
        ticks: { color: '#9aa0a6' },
        grid: { display: false },
      },
      y: {
        position: 'right' as const,
        ticks: { color: '#9aa0a6' },
        grid: { color: 'rgba(255,255,255,0.03)' },
      },
    },
    plugins: { legend: { display: false }, tooltip: { backgroundColor: '#121416' } },
  };

  return (
    <div className="card" style={{ height: 340 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 8,
        }}>
        <div>
          <div style={{ fontSize: 24, fontWeight: 700 }}>
            113,610.07 <span style={{ color: '#34d399', fontSize: 14 }}>+2.3%</span>
          </div>
          <div className="small">BTCDEGEN/USDC</div>
        </div>
        <div>
          <button className="button" onClick={() => setPlaying((p) => !p)}>
            {playing ? 'Pause' : 'Play'}
          </button>
        </div>
      </div>

      <div style={{ height: 260 }}>
        <Line data={data as any} options={options as any} />
      </div>
    </div>
  );
}

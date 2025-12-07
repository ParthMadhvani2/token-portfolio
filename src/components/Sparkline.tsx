import React, { useMemo } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler
);

interface SparklineProps {
  data?: number[];
  color?: string;
}

export const Sparkline: React.FC<SparklineProps> = React.memo(
  ({ data = [], color = "#3B82F6" }) => {
    const validData = Array.isArray(data) && data.length > 0 ? data : [];

    const chartData = useMemo(
      () => ({
        labels: Array.from({ length: validData.length }, (_, i) => i),
        datasets: [
          {
            label: "Price",
            data: validData,
            borderColor: color,
            backgroundColor: `${color}33`,
            borderWidth: 2,
            pointRadius: 0,
            pointHoverRadius: 0,
            tension: 0.3,
            fill: true,
            segment: {
              borderColor: (ctx: any) =>
                ctx.p0DataIndex === validData.length - 1 ? color : color,
            },
          },
        ],
      }),
      [validData, color]
    );

    const options = useMemo(
      () => ({
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: "index" as const,
          intersect: false,
        },
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            enabled: false,
            mode: "index" as const,
          },
          filler: {
            propagate: true,
          },
        },
        scales: {
          x: {
            display: false,
            grid: {
              display: false,
              drawBorder: false,
            },
          },
          y: {
            display: false,
            grid: {
              display: false,
              drawBorder: false,
            },
          },
        },
      }),
      []
    );

    if (validData.length === 0) {
      return (
        <div className="w-full h-full bg-slate-800 rounded flex items-center justify-center">
          <span className="text-xs text-slate-500">No data</span>
        </div>
      );
    }

    return (
      <div className="w-full h-full">
        <Line data={chartData} options={options} />
      </div>
    );
  }
);

Sparkline.displayName = "Sparkline";

export default Sparkline;

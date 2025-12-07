import React, { useMemo } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

interface DonutChartProps {
  data: {
    id: string;
    name: string;
    value: number;
    color?: string;
  }[];
  height?: number;
}

const DEFAULT_COLORS = [
  "#3B82F6", // Blue
  "#8B5CF6", // Purple
  "#EC4899", // Pink
  "#10B981", // Green
  "#06B6D4", // Cyan
  "#EF4444", // Red
  "#14B8A6", // Teal
  "#F59E0B", // Amber
];

export const DonutChart: React.FC<DonutChartProps> = React.memo(
  ({ data, height = 200 }) => {
    const totalValue = data.reduce((sum, item) => sum + item.value, 0);

    const chartData = useMemo(() => {
      const colors = data.map(
        (item, idx) => item.color || DEFAULT_COLORS[idx % DEFAULT_COLORS.length]
      );
      return {
        labels: data.map((item) => {
          const percentage =
            totalValue > 0 ? ((item.value / totalValue) * 100).toFixed(1) : "0";
          return `${item.name} ${percentage}%`;
        }),
        datasets: [
          {
            data: data.map((item) => item.value),
            backgroundColor: colors,
            borderColor: "#1e293b",
            borderWidth: 3,
            hoverBorderWidth: 4,
          },
        ],
      };
    }, [data, totalValue]);

    const options = useMemo(
      () => ({
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "right" as const,
            labels: {
              padding: 16,
              font: { size: 13, weight: 500 as const },
              usePointStyle: true,
              pointStyle: "circle" as const,
              color: "#94a3b8",
              generateLabels: (chart: any) => {
                const data = chart.data;
                return data.labels.map((label: string, i: number) => ({
                  text: label,
                  fillStyle: data.datasets[0].backgroundColor[i],
                  hidden: false,
                  index: i,
                }));
              },
            },
          },
          tooltip: {
            backgroundColor: "#0f172a",
            titleColor: "#f8fafc",
            bodyColor: "#cbd5e1",
            borderColor: "#334155",
            borderWidth: 1,
            padding: 12,
            titleFont: { size: 13, weight: 600 },
            bodyFont: { size: 12 },
            callbacks: {
              label: (context: any) => {
                const percentage =
                  totalValue > 0
                    ? ((context.parsed / totalValue) * 100).toFixed(1)
                    : "0";
                return `${percentage}%`;
              },
            },
          },
        },
      }),
      [totalValue]
    );

    if (data.length === 0) {
      return (
        <div
          style={{ height }}
          className="flex flex-col items-center justify-center bg-slate-800/30 rounded-lg border border-slate-800"
        >
          <svg
            className="w-12 h-12 text-slate-600 mb-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
          <p className="text-slate-400 text-sm font-medium">
            Add tokens to see distribution
          </p>
        </div>
      );
    }

    return (
      <div style={{ height, width: "100%" }}>
        <Doughnut data={chartData} options={options} />
      </div>
    );
  }
);

DonutChart.displayName = "DonutChart";

export default DonutChart;

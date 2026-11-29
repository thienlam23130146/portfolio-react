import { useMemo } from 'react';

function summarizePoints(points = []) {
  if (!points.length) {
    return { latest: null, min: null, max: null, avg: null };
  }

  const latest = points[points.length - 1];
  const min = Math.min(...points);
  const max = Math.max(...points);
  const avg = Number(
    (points.reduce((sum, val) => sum + val, 0) / points.length).toFixed(1),
  );

  return { latest, min, max, avg };
}

function buildChartGeometry(points = []) {
  if (!points.length) {
    return { linePath: '', areaPath: '', nodes: [] };
  }

  const width = 640;
  const height = 200;
  const padX = 24;
  const padTop = 18;
  const padBottom = 26;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;

  const minVal = Math.min(...points);
  const maxVal = Math.max(...points);
  const span = maxVal - minVal || 1;
  const stepX = points.length > 1 ? plotW / (points.length - 1) : 0;

  const nodes = points.map((value, index) => {
    const x =
      points.length > 1 ? padX + index * stepX : padX + plotW / 2;
    const normalized = (value - minVal) / span;
    const y = padTop + (1 - normalized) * plotH;
    return { index, value, x, y };
  });

  const linePath = nodes
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  const baselineY = padTop + plotH;
  const firstX = nodes[0].x.toFixed(1);
  const lastX = nodes[nodes.length - 1].x.toFixed(1);
  const areaPath = `${linePath} L ${lastX} ${baselineY.toFixed(1)} L ${firstX} ${baselineY.toFixed(1)} Z`;

  return { linePath, areaPath, nodes };
}

export function LineChart({
  seriesList = [],
  activeSeries,
  onSelectSeries,
}) {
  const stats = useMemo(
    () => summarizePoints(activeSeries?.points),
    [activeSeries],
  );

  const chart = useMemo(
    () => buildChartGeometry(activeSeries?.points),
    [activeSeries],
  );

  if (!activeSeries) return null;

  const statCards = [
    { label: 'Mới nhất', value: stats.latest },
    { label: 'Trung bình', value: stats.avg },
    { label: 'Thấp nhất', value: stats.min },
    { label: 'Cao nhất', value: stats.max },
  ];

  return (
    <section
      id="measurements"
      aria-labelledby="measurements-heading"
      className="space-y-6 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-left">
          <p className="text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-amber-400">
            Dữ liệu cảm biến
          </p>
          <h2
            id="measurements-heading"
            className="mt-1 text-2xl font-semibold text-slate-900 dark:text-slate-100"
          >
            {activeSeries.label}
          </h2>
        </div>

        {seriesList.length > 0 && (
          <div
            role="group"
            aria-label="Chọn chuỗi dữ liệu đo"
            className="inline-flex flex-wrap gap-2"
          >
            {seriesList.map((item) => {
              const isSelected = item.id === activeSeries.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSeries?.(item.id)}
                  className={`cursor-pointer rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                    isSelected
                      ? 'bg-slate-900 text-white shadow-xs dark:bg-slate-100 dark:text-slate-900'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-slate-200/80 bg-white p-4 text-left dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {card.label}
            </p>
            <p className="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-100">
              {card.value} {activeSeries.unit}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <svg
          viewBox="0 0 640 200"
          role="img"
          aria-label={`Biểu đồ đường ${activeSeries.label}`}
          className="h-52 w-full overflow-visible"
        >
          <defs>
            <linearGradient id="lineChartAreaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {[0.2, 0.5, 0.8].map((ratio) => {
            const y = 18 + ratio * 156;
            return (
              <line
                key={ratio}
                x1="24"
                x2="616"
                y1={y}
                y2={y}
                stroke="currentColor"
                strokeDasharray="4 4"
                className="text-slate-200 dark:text-slate-800"
              />
            );
          })}

          {chart.areaPath && (
            <path d={chart.areaPath} fill="url(#lineChartAreaFill)" />
          )}

          {chart.linePath && (
            <path
              d={chart.linePath}
              fill="none"
              stroke="#f59e0b"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {chart.nodes.map((node) => (
            <g key={`${activeSeries.id}-${node.index}`}>
              <circle
                cx={node.x}
                cy={node.y}
                r="4"
                className="fill-amber-500 stroke-white stroke-2 dark:fill-amber-400 dark:stroke-slate-900"
              >
                <title>
                  Mẫu #{node.index + 1}: {node.value} {activeSeries.unit}
                </title>
              </circle>
              <text
                x={node.x}
                y="194"
                textAnchor="middle"
                className="fill-slate-400 text-[10px] dark:fill-slate-500"
              >
                {node.index + 1}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
}

export default LineChart;
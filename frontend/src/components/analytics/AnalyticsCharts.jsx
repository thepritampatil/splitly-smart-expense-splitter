import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Area, AreaChart,
} from 'recharts';
import { motion } from 'framer-motion';
import { TrendingUp, PieChart as PieIcon, BarChart2 } from 'lucide-react';
import { ChartReveal } from '../motion';
import { CHART_ANIMATION_MS } from '../../lib/motion';
import { ChartTooltip } from '../../lib/charts';
import { useChartTheme } from '../../lib/chartTheme';

export function MonthlyTrendChart({ data, chartAnimate, gradientId = 'analyticsArea' }) {
  const { grid: GRID, tick: TICK, primary: PRIMARY, colors: CHART_COLORS } = useChartTheme();
  return (
    <ChartReveal delay={0.05} className="glass-card p-5">
      <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-ink">
        <TrendingUp size={16} className="text-brand-600" /> Monthly trends
      </h3>
      {data.length === 0 ? (
        <p className="py-10 text-center text-xs text-ink-muted">No monthly data yet</p>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={PRIMARY} stopOpacity={0.25} />
                <stop offset="95%" stopColor={PRIMARY} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
            <XAxis dataKey="month" tick={{ fill: TICK, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fill: TICK, fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `₹${v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}`}
            />
            <Tooltip content={<ChartTooltip />} />
            <Area
              type="monotone"
              dataKey="amount"
              stroke={PRIMARY}
              strokeWidth={2.5}
              fill={`url(#${gradientId})`}
              dot={{ fill: PRIMARY, r: 3 }}
              isAnimationActive={chartAnimate}
              animationDuration={CHART_ANIMATION_MS}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </ChartReveal>
  );
}

export function CategoryBreakdownChart({ data, chartAnimate }) {
  const { colors: CHART_COLORS } = useChartTheme();
  return (
    <ChartReveal delay={0.12} className="glass-card p-5">
      <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-ink">
        <PieIcon size={16} className="text-accent-dark" /> Category breakdown
      </h3>
      {data.length === 0 ? (
        <p className="py-10 text-center text-xs text-ink-muted">No category data yet</p>
      ) : (
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <ResponsiveContainer width={180} height={180}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
                isAnimationActive={chartAnimate}
                animationDuration={CHART_ANIMATION_MS}
              >
                {data.map((entry, i) => (
                  <Cell key={i} fill={entry.fill || CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="w-full flex-1 space-y-1.5">
            {data.map((c, i) => (
              <motion.div
                key={c.name}
                initial={chartAnimate ? { opacity: 0, x: -8 } : false}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.05 }}
                className="flex items-center gap-2"
              >
                <div
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ background: c.fill || CHART_COLORS[i % CHART_COLORS.length] }}
                />
                <span className="flex-1 truncate text-xs text-ink-secondary">{c.emoji} {c.name}</span>
                <span className="text-xs font-medium text-ink">₹{c.value.toLocaleString('en-IN')}</span>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </ChartReveal>
  );
}

export function MonthlyComparisonChart({ data, chartAnimate }) {
  const { grid: GRID, tick: TICK, colors: CHART_COLORS } = useChartTheme();
  return (
    <ChartReveal delay={0.18} className="glass-card p-5">
      <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-ink">
        <BarChart2 size={16} className="text-warning" /> Monthly comparison
      </h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={GRID} vertical={false} />
          <XAxis dataKey="month" tick={{ fill: TICK, fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis
            tick={{ fill: TICK, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `₹${v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}`}
          />
          <Tooltip content={<ChartTooltip />} />
          <Bar
            dataKey="amount"
            radius={[6, 6, 0, 0]}
            maxBarSize={48}
            isAnimationActive={chartAnimate}
            animationDuration={CHART_ANIMATION_MS}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartReveal>
  );
}

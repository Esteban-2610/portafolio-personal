import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell, Legend,
  LineChart, Line,
} from 'recharts';
import { skillLevels, stackDistribution, activityByMonth, PIE_COLORS } from '../data/stats';
import './Charts.css';

const tooltipStyle = {
  background: '#14161d',
  border: '1px solid #23262f',
  borderRadius: 8,
  fontFamily: 'JetBrains Mono, monospace',
  fontSize: 12,
  color: '#eef0f4',
};

export function SkillsBarChart() {
  return (
    <div className="chart-card">
      <p className="chart-card__title mono-tag">Nivel de dominio por tecnología</p>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={skillLevels} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#23262f" vertical={false} />
          <XAxis dataKey="skill" tick={{ fill: '#9aa1b0', fontSize: 11 }} axisLine={{ stroke: '#23262f' }} tickLine={false} />
          <YAxis tick={{ fill: '#9aa1b0', fontSize: 11 }} axisLine={{ stroke: '#23262f' }} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(198,255,61,0.06)' }} />
          <Bar dataKey="level" fill="#c6ff3d" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function StackPieChart() {
  return (
    <div className="chart-card">
      <p className="chart-card__title mono-tag">Distribución de trabajo por área</p>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={stackDistribution}
            dataKey="value"
            nameKey="name"
            innerRadius={58}
            outerRadius={92}
            paddingAngle={3}
          >
            {stackDistribution.map((_, i) => (
              <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} stroke="none" />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} />
          <Legend
            formatter={(value) => <span style={{ color: '#9aa1b0', fontSize: 12, fontFamily: 'JetBrains Mono' }}>{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ActivityLineChart() {
  return (
    <div className="chart-card">
      <p className="chart-card__title mono-tag">Actividad de commits (últimos meses)</p>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={activityByMonth} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#23262f" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: '#9aa1b0', fontSize: 11 }} axisLine={{ stroke: '#23262f' }} tickLine={false} />
          <YAxis tick={{ fill: '#9aa1b0', fontSize: 11 }} axisLine={{ stroke: '#23262f' }} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Line type="monotone" dataKey="commits" stroke="#5ee6ff" strokeWidth={2.5} dot={{ r: 4, fill: '#5ee6ff' }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

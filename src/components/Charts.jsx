import React from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { colors } from "../data/pokemon";
const tooltipStyle = {
  background: "var(--panel)",
  border: "1px solid var(--border)",
  borderRadius: 10,
  color: "var(--text)",
};
function Donut({ title, data, children }) {
  const total = data.reduce((sum, item) => sum + item.votes, 0);
  return (
    <article className="chart-card">
      <div className="chart-heading">
        <h3>{title}</h3>
        {children}
      </div>
      {total ? (
        <div className="donut-wrap">
          <ResponsiveContainer width="100%" height={210}>
            <PieChart>
              <Pie
                data={data}
                dataKey="votes"
                nameKey="name"
                innerRadius="62%"
                outerRadius="90%"
                stroke="var(--panel)"
                strokeWidth={2}
              >
                {data.map((item) => (
                  <Cell key={item.name} fill={colors[item.type]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={tooltipStyle}
                itemStyle={{ color: "var(--text)" }}
                formatter={(value) => [
                  `${value} (${((value / total) * 100).toFixed(1)}%)`,
                  "Votes",
                ]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="donut-center">
            <strong>{total}</strong>
            <small>votes</small>
          </div>
        </div>
      ) : (
        <p className="chart-empty">No votes for this region yet.</p>
      )}
      <div className="legend">
        {data.map((item) => (
          <div key={item.name}>
            <span>
              <i style={{ background: colors[item.type] }} />
              {item.name}
            </span>
            <b>
              {item.votes} ·{" "}
              {total ? ((item.votes / total) * 100).toFixed(1) : "0"}%
            </b>
          </div>
        ))}
      </div>
    </article>
  );
}
export default function Charts({ regional, types, regionTotals, selector }) {
  return (
    <div className="charts">
      <Donut title="Favorites by region" data={regional}>
        {selector}
      </Donut>
      <Donut title="Starter type popularity" data={types} />
      <article className="chart-card wide">
        <h3>Votes by region</h3>
        <p className="muted">
          Total favorite-starter votes, grouped by original region.
        </p>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart
            data={regionTotals}
            layout="vertical"
            margin={{ left: 12, right: 24 }}
          >
            <CartesianGrid stroke="var(--border)" horizontal={false} />
            <XAxis
              type="number"
              allowDecimals={false}
              tick={{ fill: "var(--muted)" }}
            />
            <YAxis
              type="category"
              dataKey="name"
              width={68}
              tick={{ fill: "var(--text)" }}
            />
            <Tooltip
              contentStyle={tooltipStyle}
              itemStyle={{ color: "var(--text)" }}
              cursor={{ fill: "var(--border)" }}
            />
            <Bar
              dataKey="votes"
              name="Votes"
              fill="#8580df"
              radius={[0, 6, 6, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </article>
    </div>
  );
}
 
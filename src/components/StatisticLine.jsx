import React from "react";
export default function StatisticLine({ text, value }) {
  return (
    <div className="metric">
      <span>{text}</span>
      <strong>{value}</strong>
    </div>
  );
}

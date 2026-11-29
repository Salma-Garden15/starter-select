import React from "react";
export default function RegionSelector({
  value,
  handleChange,
  regions,
  label,
}) {
  return (
    <label className="region-label">
      {label}
      <select
        value={value}
        onChange={(event) => handleChange(event.target.value)}
      >
        {regions.map((region) => (
          <option key={region}>{region}</option>
        ))}
      </select>
    </label>
  );
}

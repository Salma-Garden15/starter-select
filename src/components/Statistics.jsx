import React from "react";
import { pokemon, regions, colors } from "../data/pokemon";
import StatisticLine from "./StatisticLine";
import RegionSelector from "./RegionSelector";
import Charts from "./Charts";
// Statistics are derived from parent props, not duplicated in child state.
export default function Statistics({
  counts,
  chartRegion,
  handleRegionChange,
}) {
  const rows = pokemon.map((p) => ({ ...p, votes: counts[p.name] }));
  const total = rows.reduce((sum, p) => sum + p.votes, 0);
  const regionTotals = regions.map((name) => ({
    name,
    votes: rows
      .filter((p) => p.region === name)
      .reduce((sum, p) => sum + p.votes, 0),
  }));
  const types = Object.keys(colors).map((name) => ({
    name,
    type: name,
    votes: rows
      .filter((p) => p.type === name)
      .reduce((sum, p) => sum + p.votes, 0),
  }));
  const ranked = [...rows]
    .filter((p) => p.votes > 0)
    .sort((a, b) => b.votes - a.votes);
  const winners = (list) =>
    list
      .filter((p) => p.votes === Math.max(...list.map((x) => x.votes)))
      .map((p) => p.name)
      .join(", ");
  return (
    <section className="panel" id="results">
      <span className="eyebrow">02 / LIVE RESULTS</span>
      <h2>Feedback statistics</h2>
      {total === 0 ? (
        <div className="empty">
          No data collected yet. Be the first to vote!
        </div>
      ) : (
        <>
          <div className="metrics">
            <StatisticLine text="Total votes" value={total} />
            <StatisticLine text="Top starter" value={winners(rows)} />
            <StatisticLine text="Top region" value={winners(regionTotals)} />
          </div>
          <Charts
            regional={rows.filter((p) => p.region === chartRegion)}
            types={types}
            regionTotals={regionTotals}
            selector={
              <RegionSelector
                label="Chart region"
                value={chartRegion}
                regions={regions}
                handleChange={handleRegionChange}
              />
            }
          />
          <h3>Top five starters</h3>
          <div className="ranking">
            {ranked.slice(0, 5).map((p, i) => (
              <div className="rank" key={p.name}>
                <span>{i + 1}</span>
                <img src={p.image} alt="" />
                <div>
                  <strong>{p.name}</strong>
                  <small>{p.region}</small>
                  <div className="track">
                    <div
                      style={{
                        width: `${(p.votes / total) * 100}%`,
                        background: colors[p.type],
                      }}
                    />
                  </div>
                </div>
                <b>
                  {p.votes} · {((p.votes / total) * 100).toFixed(1)}%
                </b>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

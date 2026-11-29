import React from "react";
import { pokemon } from "../data/pokemon";
export default function FeedbackHistory({ feedback }) {
  return (
    <section className="panel">
      <span className="eyebrow">03 / TRAINER VOICES</span>
      <h2>Feedback history</h2>
      {feedback.length === 0 ? (
        <p className="empty">No written feedback yet.</p>
      ) : (
        <div className="history">
          {[...feedback].reverse().map((r) => {
            const p = pokemon.find((p) => p.name === r.name);
            return (
              <article key={r.id}>
                <img src={p.image} alt="" />
                <div>
                  <strong>{p.name}</strong>
                  <small>
                    {p.region} · {p.type}
                  </small>
                  <p>{r.reason}</p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

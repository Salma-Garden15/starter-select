import React, { useState, useEffect } from "react";
import { pokemon, regions } from "./data/pokemon";
import Header from "./components/Header";
import RegionSelector from "./components/RegionSelector";
import Button from "./components/Button";
import FeedbackForm from "./components/FeedbackForm";
import Statistics from "./components/Statistics";
import FeedbackHistory from "./components/FeedbackHistory";
import "./App.css";
import {
    collection,
    addDoc,
    onSnapshot,
    query,
    orderBy,
    serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";

function App() {
    const [feedback, setFeedback] = useState([]);
    const counts = Object.fromEntries(
        pokemon.map((p) => [
            p.name,
            feedback.filter((r) => r.name === p.name).length,
        ]),
    );
    const [ready, setReady] = useState(false);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [region, setRegion] = useState("Kanto");
    const [chartRegion, setChartRegion] = useState("Kanto");
    const [selected, setSelected] = useState(null);
    const [reason, setReason] = useState("");
    const [message, setMessage] = useState("");
    const [dark, setDark] = useState(() => {
        try {
            return localStorage.getItem("starter-select-theme") === "dark";
        } catch {
            return false;
        }
    });

    // Listen for shared feedback and update React state whenever votes change.
    useEffect(() => {
        if (!db) {
            setError("Database configuration is missing.");
            return;
        }
        return onSnapshot(
            query(collection(db, "feedback"), orderBy("createdAt")),
            { includeMetadataChanges: true },
            (snapshot) => {
                setFeedback(
                    snapshot.docs
                        .map((doc) => ({ ...doc.data(), id: doc.id }))
                        .filter(
                            (r) =>
                                pokemon.some((p) => p.name === r.name) &&
                                typeof r.reason === "string",
                        ),
                );
                setReady(!snapshot.metadata.fromCache);
                setError("");
            },
            () => {
                setReady(false);
                setError(
                    "Unable to load shared feedback. Check the database configuration and permissions.",
                );
            },
        );
    }, []);
    useEffect(() => {
        document.documentElement.dataset.theme = dark ? "dark" : "light";
        try {
            localStorage.setItem(
                "starter-select-theme",
                dark ? "dark" : "light",
            );
        } catch {}
    }, [dark]);

    function changeRegion(value) {
        if (submitting) return;
        setRegion(value);
        setSelected(null);
        setReason("");
        setMessage("");
    }
    function selectPokemon(p) {
        if (submitting) return;
        if (selected?.name !== p.name) setReason("");
        setSelected(p);
        setMessage("");
    }
    async function submitFeedback(event) {
        event.preventDefault();
        if (
            !ready ||
            submitting ||
            !selected ||
            !reason.trim() ||
            reason.trim().length > 500
        )
            return;
        setSubmitting(true);
        setMessage("");
        try {
            // Each submission creates a separate shared document; counts come from the listener.
            await addDoc(collection(db, "feedback"), {
                name: selected.name,
                reason: reason.trim(),
                createdAt: serverTimestamp(),
            });
            setChartRegion(selected.region);
            setMessage(`Your vote for ${selected.name} has been recorded!`);
            setSelected(null);
            setReason("");
        } catch {
            setMessage("Unable to submit feedback. Please try again.");
        } finally {
            setSubmitting(false);
        }
    }
    return (
        <>
            <Header
                dark={dark}
                handleToggle={() => setDark((previous) => !previous)}
            />
            <main>
                <section className="hero">
                    <span className="eyebrow">
                        THE STARTER FEEDBACK TRACKER
                    </span>
                    <h1>Every journey starts somewhere.</h1>
                    <p>Choose your favorite starter Pokémon and tell us why.</p>
                    <span className="hero-tag">
                        9 regions · 27 starters · Your choice
                    </span>
                </section>
                <section className="panel" id="vote">
                    <div className="section-heading">
                        <div>
                            <span className="eyebrow">01 / YOUR PICK</span>
                            <h2>Choose your starter</h2>
                        </div>
                        <RegionSelector
                            value={region}
                            handleChange={changeRegion}
                            regions={regions}
                            label="Region"
                        />
                    </div>
                    <div className="pokemon-grid">
                        {pokemon
                            .filter((p) => p.region === region)
                            .map((p) => (
                                <Button
                                    key={p.name}
                                    pokemon={p}
                                    selected={selected?.name === p.name}
                                    handleClick={() => selectPokemon(p)}
                                />
                            ))}
                    </div>
                    {/* The feedback form appears only after a starter is selected. */}
                    {selected ? (
                        <FeedbackForm
                            selected={selected}
                            reason={reason}
                            handleChange={setReason}
                            handleSubmit={submitFeedback}
                            disabled={!ready || submitting}
                            submitting={submitting}
                        />
                    ) : (
                        <p className="hint">
                            Select a starter to leave your feedback.
                        </p>
                    )}
                    <p role="status" className="success">
                        {message}
                    </p>
                </section>
                {ready ? (
                    <>
                        <Statistics
                            counts={counts}
                            chartRegion={chartRegion}
                            handleRegionChange={setChartRegion}
                        />
                        <FeedbackHistory feedback={feedback} />
                    </>
                ) : (
                    <p className="empty" role="status">
                        {error || "Connecting to shared feedback…"}
                    </p>
                )}
            </main>
            <footer>
                Starter Select · A React class project · Pokémon artwork
                supplied by the project author.
            </footer>
        </>
    );
}
export default App;

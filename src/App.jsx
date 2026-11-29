
import React, { useState, useEffect } from 'react';
import { pokemon, regions } from './data/pokemon';
import Header from './components/Header';
import RegionSelector from './components/RegionSelector';
import Button from './components/Button';
import FeedbackForm from './components/FeedbackForm';
import Statistics from './components/Statistics';
import FeedbackHistory from './components/FeedbackHistory';
import './App.css';

// Retrieve previously saved feedback from local storage.
function loadFeedback() {
    try {
        const saved = JSON.parse(
            localStorage.getItem('starter-select-feedback')
        );
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
}

function App() {
    // State stores submitted feedback.
    const [feedback, setFeedback] = useState(loadFeedback);

    // State tracks the number of votes for each Pokemon.
    const [counts, setCounts] = useState(() =>
        Object.fromEntries(
            pokemon.map(p => [
                p.name,
                feedback.filter(r => r.name === p.name).length
            ])
        )
    );

    // State manages region selection and the feedback form.
    const [region, setRegion] = useState('Kanto');
    const [chartRegion, setChartRegion] = useState('Kanto');
    const [selected, setSelected] = useState(null);
    const [reason, setReason] = useState('');
    const [message, setMessage] = useState('');

    // Retrieve the saved theme preference.
    const [dark, setDark] = useState(() => {
        try {
            return localStorage.getItem(
                'starter-select-theme'
            ) === 'dark';
        } catch {
            return false;
        }
    });

    // Save feedback whenever the feedback state changes.
    useEffect(() => {
        try {
            localStorage.setItem(
                'starter-select-feedback',
                JSON.stringify(feedback)
            );
        } catch {}
    }, [feedback]);

    // Update and save the selected theme.
    useEffect(() => {
        document.documentElement.dataset.theme =
            dark ? 'dark' : 'light';

        try {
            localStorage.setItem(
                'starter-select-theme',
                dark ? 'dark' : 'light'
            );
        } catch {}
    }, [dark]);

    // Change the displayed region and reset the form.
    function changeRegion(value) {
        setRegion(value);
        setSelected(null);
        setReason('');
        setMessage('');
    }

    // Select a Pokemon and display the feedback form.
    function selectPokemon(p) {
        if (selected?.name !== p.name) {
            setReason('');
        }

        setSelected(p);
        setMessage('');
    }

    // Record the selected Pokemon and written feedback.
    function submitFeedback(event) {
        event.preventDefault();

        if (
            !selected ||
            !reason.trim() ||
            reason.trim().length > 500
        ) {
            return;
        }

        const newFeedback = {
            id: crypto.randomUUID(),
            name: selected.name,
            reason: reason.trim(),
            createdAt: new Date().toISOString()
        };

        // Increment the selected Pokemon's vote count.
        setCounts(previous => ({
            ...previous,
            [selected.name]: previous[selected.name] + 1
        }));

        // Add the new submission to the feedback history.
        setFeedback(previous => [
            ...previous,
            newFeedback
        ]);

        setChartRegion(selected.region);
        setMessage(
            `Your vote for ${selected.name} has been recorded!`
        );

        setSelected(null);
        setReason('');
    }

    return (
        <>
            <Header
                dark={dark}
                handleToggle={() =>
                    setDark(previous => !previous)
                }
            />

            <main>
                <section className="hero">
                    <span className="eyebrow">
                        THE STARTER FEEDBACK TRACKER
                    </span>

                    <h1>Every journey starts somewhere.</h1>

                    <p>
                        Choose your favorite starter Pokémon
                        and tell us why.
                    </p>

                    <span className="hero-tag">
                        9 regions · 27 starters · Your choice
                    </span>
                </section>

                <section className="panel" id="vote">
                    <div className="section-heading">
                        <div>
                            <span className="eyebrow">
                                01 / YOUR PICK
                            </span>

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
                            .filter(p => p.region === region)
                            .map(p => (
                                <Button
                                    key={p.name}
                                    pokemon={p}
                                    selected={
                                        selected?.name === p.name
                                    }
                                    handleClick={() =>
                                        selectPokemon(p)
                                    }
                                />
                            ))}
                    </div>

                    {/* Display the form only when a starter is selected. */}
                    {selected ? (
                        <FeedbackForm
                            selected={selected}
                            reason={reason}
                            handleChange={setReason}
                            handleSubmit={submitFeedback}
                            disabled={false}
                            submitting={false}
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

                <Statistics
                    counts={counts}
                    chartRegion={chartRegion}
                    handleRegionChange={setChartRegion}
                />

                <FeedbackHistory feedback={feedback} />
            </main>

            <footer>
                Starter Select · A React class project ·
                Pokémon artwork supplied by the project author.
            </footer>
        </>
    );
}

export default App;

import React, { useState, useEffect } from 'react';
import { pokemon, regions } from './data/pokemon';
import Header from './components/Header';
import RegionSelector from './components/RegionSelector';
import Button from './components/Button';
import FeedbackForm from './components/FeedbackForm';
import Statistics from './components/Statistics';
import FeedbackHistory from './components/FeedbackHistory';
import './App.css';

function loadFeedback() {
    try {
        const saved = JSON.parse(localStorage.getItem('starter-select-feedback') || '[]');
        return Array.isArray(saved) ? saved.filter(r => r && pokemon.some(p => p.name === r.name) && typeof r.reason === 'string') : [];
    } catch { return []; }
}
function App() {
    const [feedback, setFeedback] = useState(loadFeedback);
    const [counts, setCounts] = useState(() => Object.fromEntries(pokemon.map(p => [p.name, feedback.filter(r => r.name === p.name).length])));
    const [region, setRegion] = useState('Kanto');
    const [chartRegion, setChartRegion] = useState('Kanto');
    const [selected, setSelected] = useState(null);
    const [reason, setReason] = useState('');
    const [message, setMessage] = useState('');
    const [dark, setDark] = useState(() => { try { return localStorage.getItem('starter-select-theme') === 'dark'; } catch { return false; } });

    useEffect(() => { try { localStorage.setItem('starter-select-feedback', JSON.stringify(feedback)); } catch { /* Storage may be disabled. */ } }, [feedback]);
    useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; try { localStorage.setItem('starter-select-theme', dark ? 'dark' : 'light'); } catch {} }, [dark]);

    function changeRegion(value) { setRegion(value); setSelected(null); setReason(''); setMessage(''); }
    function selectPokemon(p) { if (selected?.name !== p.name) setReason(''); setSelected(p); setMessage(''); }
    function submitFeedback(event) {
        event.preventDefault();
        if (!selected || !reason.trim()) return;
        setCounts(previous => ({ ...previous, [selected.name]: previous[selected.name] + 1 }));
        setFeedback(previous => [...previous, { name: selected.name, reason: reason.trim(), id: crypto.randomUUID() }]);
        setChartRegion(selected.region);
        setMessage(`Your vote for ${selected.name} has been recorded!`);
        setSelected(null); setReason('');
    }
    return <>
        <Header dark={dark} handleToggle={() => setDark(previous => !previous)} />
        <main>
            <section className="hero"><span className="eyebrow">THE STARTER FEEDBACK TRACKER</span><h1>Every journey starts somewhere.</h1><p>Choose your favorite starter Pokémon and tell us why.</p><span className="hero-tag">9 regions · 27 starters · Your choice</span></section>
            <section className="panel" id="vote">
                <div className="section-heading"><div><span className="eyebrow">01 / YOUR PICK</span><h2>Choose your starter</h2></div><RegionSelector value={region} handleChange={changeRegion} regions={regions} label="Region" /></div>
                <div className="pokemon-grid">{pokemon.filter(p => p.region === region).map(p => <Button key={p.name} pokemon={p} selected={selected?.name === p.name} handleClick={() => selectPokemon(p)} />)}</div>
                {/* The feedback form appears only after a starter is selected. */}
                {selected ? <FeedbackForm selected={selected} reason={reason} handleChange={setReason} handleSubmit={submitFeedback} /> : <p className="hint">Select a starter to leave your feedback.</p>}
                <p role="status" className="success">{message}</p>
            </section>
            <Statistics counts={counts} chartRegion={chartRegion} handleRegionChange={setChartRegion} />
            <FeedbackHistory feedback={feedback} />
        </main>
        <footer>Starter Select · A React class project · Pokémon artwork supplied by the project author.</footer>
    </>;
}
export default App;

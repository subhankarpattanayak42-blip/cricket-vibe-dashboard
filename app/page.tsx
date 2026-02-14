"use client";

import React, { useState, useEffect } from 'react';
import ScoreCard from '@/components/ScoreCard';
import VibeMeter from '@/components/VibeMeter';
import { RefreshCw, List } from 'lucide-react';

export default function Home() {
    const [matches, setMatches] = useState<any[]>([]);
    const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);
    const [vibeData, setVibeData] = useState<any>({ vibe: "Waiting...", analysis: "Select a match to start analysis." });
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            // Don't set loading on poll to avoid flickering
            // setLoading(true); 
            const scoreRes = await fetch('/api/scores');
            const scoreData = await scoreRes.json();

            if (Array.isArray(scoreData) && scoreData.length > 0) {
                setMatches(scoreData);
            } else {
                setMatches([]);
            }

            setLoading(false);
        } catch (error) {
            console.error("Failed to fetch data", error);
            setLoading(false);
        }
    };

    // State for wicket flash
    const [flash, setFlash] = useState(false);

    // ... existing fetchVibe ...
    const fetchVibe = async (match: any) => {
        if (!match) return;
        try {
            const vibeRes = await fetch('/api/momentum', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(match),
            });
            const vibeResult = await vibeRes.json();
            setVibeData(vibeResult);

            if (vibeResult.isWicket) {
                setFlash(true);
                setTimeout(() => setFlash(false), 1000); // Flash for 1s
            }
        } catch (error) {
            console.error("Vibe fetch error", error);
        }
    }

    // Poll for scores
    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 10000); // Poll every 10 seconds for RSS
        return () => clearInterval(interval);
    }, []);

    // Initialize selection when matches are first loaded
    useEffect(() => {
        if (matches.length > 0 && !selectedMatchId) {
            setSelectedMatchId(matches[0].matchId);
        }
    }, [matches, selectedMatchId]);

    // Update vibe when selected match changes or stats update
    useEffect(() => {
        const match = matches.find(m => m.matchId === selectedMatchId);
        if (match) {
            fetchVibe(match);
        }
    }, [selectedMatchId, matches]);

    const currentMatch = matches.find(m => m.matchId === selectedMatchId);

    return (
        <main className={`flex min-h-screen flex-col items-center p-4 md:p-24 transition-colors duration-200 ${flash ? 'bg-red-600' : 'bg-gradient-to-br from-slate-900 via-slate-800 to-black'}`}>
            {/* Same header... */}
            <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex mb-8">
                <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-800 bg-gradient-to-b from-zinc-900 pb-6 pt-8 backdrop-blur-2xl lg:static lg:w-auto lg:rounded-xl lg:border lg:bg-gray-800 lg:p-4">
                    Sports Bar Mode: <span className="font-bold ml-2 text-green-400 animate-pulse">SUPERFAN LIVE</span>
                </p>
                {/* ... existing refresh button ... */}
                <div className="fixed bottom-0 left-0 flex h-48 w-full items-end justify-center bg-transparent lg:static lg:h-auto lg:w-auto lg:bg-none">
                    <button
                        onClick={fetchData}
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded transition-all shadow-lg shadow-indigo-500/20"
                    >
                        <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                        Refresh
                    </button>
                </div>
            </div>

            <div className="w-full max-w-md space-y-6">
                {/* Match Selector */}
                {matches.length > 1 && (
                    <div className="bg-slate-800 p-2 rounded-lg border border-slate-700 flex items-center gap-3 shadow-lg">
                        <List className="text-gray-400 w-5 h-5 ml-2" />
                        <select
                            className="bg-transparent text-white w-full outline-none cursor-pointer font-bold"
                            value={selectedMatchId || ''}
                            onChange={(e) => setSelectedMatchId(e.target.value)}
                        >
                            {matches.map((m) => (
                                <option key={m.matchId} value={m.matchId} className="bg-slate-900 text-white">
                                    {m.title}
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                {/* ... existing match list empty check ... */}
                {matches.length === 0 && !loading && (
                    <div className="text-center text-gray-500 py-10">
                        No live matches found in RSS feed.
                    </div>
                )}


                {currentMatch && (
                    <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
                        <ScoreCard matchData={currentMatch} />
                        <VibeMeter vibe={vibeData.vibe} analysis={vibeData.analysis} color={vibeData.color} />
                    </div>
                )}
            </div>

            {/* Same footer... */}
            <div className="mt-12 grid text-center lg:max-w-5xl lg:w-full lg:mb-0 lg:grid-cols-3 lg:text-left gap-4 opacity-50 pointer-events-none">
                {['Win Probability', 'Player Stats', 'Commentary'].map((feature) => (
                    <div key={feature} className="group rounded-lg border border-transparent px-5 py-4 transition-colors border-gray-800 bg-gray-800/30">
                        <h2 className="mb-3 text-2xl font-semibold text-gray-500">
                            {feature} <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">-&gt;</span>
                        </h2>
                        <p className="m-0 max-w-[30ch] text-sm opacity-50 text-gray-600">
                            Coming soon in v2.0
                        </p>
                    </div>
                ))}
            </div>
        </main>
    );
}

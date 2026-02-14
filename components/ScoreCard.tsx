import React from 'react';
import { Trophy, Tv } from 'lucide-react';

interface ScoreCardProps {
    matchData: any;
}

const ScoreCard: React.FC<ScoreCardProps> = ({ matchData }) => {
    if (!matchData) return <div className="text-white animate-pulse">Loading match data...</div>;

    return (
        <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest truncate max-w-[200px]">
                    {matchData.matchId || "Live Match"}
                </h2>
                <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 animate-pulse">
                    <Tv className="w-3 h-3" /> LIVE
                </span>
            </div>

            <div className="flex justify-between items-center bg-slate-900 p-4 rounded-lg mb-4">
                <div className={`text-center ${matchData.team1.isBatting ? 'border-b-2 border-green-500 pb-1' : ''}`}>
                    <p className="text-gray-400 text-sm font-semibold">{matchData.team1.name}</p>
                    <p className="text-2xl font-bold text-white mt-1">{matchData.team1.score}</p>
                </div>
                <div className="text-gray-600 font-bold text-lg">VS</div>
                <div className={`text-center ${matchData.team2.isBatting ? 'border-b-2 border-green-500 pb-1' : ''}`}>
                    <p className="text-gray-400 text-sm font-semibold">{matchData.team2.name}</p>
                    <p className="text-2xl font-bold text-white mt-1">{matchData.team2.score}</p>
                </div>
            </div>

            <div className="text-center text-sm text-gray-400 mt-2">
                <p className="italic text-gray-500">{matchData.description}</p>
                {matchData.link && (
                    <a href={matchData.link} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-300 text-xs mt-2 inline-block">
                        View on ESPNcricinfo &rarr;
                    </a>
                )}
            </div>
        </div>
    );
};

export default ScoreCard;

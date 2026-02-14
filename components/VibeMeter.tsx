import React from 'react';
import { Activity, ThumbsUp, ThumbsDown, AlertCircle, Zap, Skull } from 'lucide-react';

interface VibeMeterProps {
    vibe: string;
    analysis: string;
    color?: string; // Optional custom color class from API
}

const VibeMeter: React.FC<VibeMeterProps> = ({ vibe, analysis, color }) => {
    let vibeColor = color || "text-yellow-500";
    let VibeIcon = Activity;
    let containerBorder = "border-slate-700";

    // Map vibes to icons & default colors if API doesn't send one
    if (vibe === "Cruising" || vibe === "Dominating") {
        VibeIcon = ThumbsUp;
    } else if (vibe === "Bottling it" || vibe === "Total Collapse") {
        VibeIcon = Skull;
        containerBorder = "border-red-600 animate-pulse";
    } else if (vibe === "Panicking") {
        VibeIcon = AlertCircle;
    } else if (vibe === "On Fire") {
        VibeIcon = Zap;
    }

    return (
        <div className={`bg-slate-800 p-6 rounded-xl shadow-2xl border-2 ${containerBorder} mt-6 transition-all duration-300 transform hover:scale-105`}>
            <h3 className="text-lg font-black text-gray-400 mb-4 flex items-center gap-2 uppercase tracking-widest">
                <Activity className="w-5 h-5 text-indigo-400" />
                Superfan Vibe Check
            </h3>

            <div className="flex flex-col items-center justify-center space-y-4">
                <div className={`text-5xl font-black ${vibeColor} uppercase tracking-tighter flex items-center gap-3 drop-shadow-lg`}>
                    <VibeIcon className="w-12 h-12" />
                    <span className="text-center">{vibe}</span>
                </div>
                <div className="w-full h-px bg-slate-700 my-4"></div>
                <p className="text-gray-300 text-center font-bold text-lg italic w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
                    "{analysis}"
                </p>
            </div>
        </div>
    );
};

export default VibeMeter;

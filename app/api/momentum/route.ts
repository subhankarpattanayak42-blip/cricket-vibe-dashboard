import { NextResponse } from 'next/server';

// Simplified types for RSS data
type TeamData = {
    name: string;
    score: string; // "100/2" or "100"
    isBatting: boolean;
};

type MatchData = {
    title: string;
    description?: string;
    team1: TeamData;
    team2: TeamData;
};

function analyzeMomentum(data: MatchData) {
    const fullText = (data.title + " " + (data.description || "")).toLowerCase();

    // 1. Textual Result Check
    if (fullText.includes('won by') || fullText.includes('tied') || fullText.includes('abandoned') || fullText.includes('result')) {
        let resultAnalysis = "IT'S OVER! Go home everyone!";
        if (fullText.includes('won by')) {
            const parts = data.title.split(' won by ');
            if (parts.length > 0) {
                const potentialWinner = parts[0].split(' v ')[0].trim();
                resultAnalysis = `GAME OVER! ${potentialWinner} SMASHED IT! Absolute scenes!`;
            }
        }
        return {
            vibe: "Game Over",
            analysis: resultAnalysis,
            color: "text-gray-500"
        };
    }

    const battingTeam = data.team1.isBatting ? data.team1 : (data.team2.isBatting ? data.team2 : null);
    const bowlingTeam = data.team1.isBatting ? data.team2 : (data.team2.isBatting ? data.team1 : null);

    if (!battingTeam) {
        // Check for 10 wickets (All Out) scenario
        const team1Wickets = parseInt(data.team1.score.split('/')[1] || '0', 10);
        const team2Wickets = parseInt(data.team2.score.split('/')[1] || '0', 10);

        if (team1Wickets === 10 || team2Wickets === 10) {
            return { vibe: "Innings Break", analysis: "ALL OUT! The stumps are flying! Time for a breather.", color: "text-orange-500" };
        }
        return { vibe: "Waiting", analysis: "Matches... loading... buzzing... waiting...", color: "text-gray-400" };
    }

    // Parse Scores
    const getRuns = (score: string) => parseInt(score.split('/')[0] || '0', 10);
    const getWickets = (score: string) => parseInt(score.split('/')[1] || '0', 10);

    const battingRuns = getRuns(battingTeam.score);
    const battingWickets = getWickets(battingTeam.score);
    const bowlingRuns = bowlingTeam ? getRuns(bowlingTeam.score) : 0;

    // 2. Mathematical Win Check (Chasing)
    if (bowlingRuns > 0 && battingRuns > bowlingRuns) {
        return {
            vibe: "Game Over",
            analysis: `${battingTeam.name} HAS DONE IT! incredible chase!`,
            color: "text-green-500"
        };
    }

    // 3. Momentum Logic (Superfan Persona)
    let vibe = "Neutral";
    let analysis = "Edge of the seat stuff! Anything can happen!";
    let color = "text-yellow-400";
    let isWicket = false; // logic would need prev state, for now we rely on explicit wicket counts

    if (battingWickets >= 8) {
        vibe = "Total Collapse";
        analysis = `OH NO! ${battingWickets} DOWN! It's a procession! They are falling like a house of cards!`;
        color: "text-red-600";
    } else if (battingWickets <= 2 && battingRuns > 100) {
        vibe = "Cruising";
        analysis = "TOO EASY! They are batting like a dream! Bowlers look clueless!";
        color = "text-green-400";
    } else if (battingWickets > 4 && battingRuns < 80) {
        vibe = "Panicking";
        analysis = "DISASTER! Half the team is gone! Who is going to save them now?!";
        color = "text-orange-500";
    } else if (battingRuns > 180) {
        vibe = "On Fire";
        analysis = "BOOM! Look at that score! They are absolutely destroying the attack!";
        color = "text-purple-400";
    } else if (battingRuns > 150 && battingWickets < 5) {
        vibe = "Dominating";
        analysis = "Bossing the game! Wickets in hand and runs flowing!";
        color = "text-blue-400";
    }

    return { vibe, analysis, color, isWicket };
}

export async function POST(request: Request) {
    try {
        const data: MatchData = await request.json();
        const result = analyzeMomentum(data);
        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json({ vibe: "Error", analysis: "Data corrupted. Panic mode engaged." });
    }
}

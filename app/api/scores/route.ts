import { NextResponse } from 'next/server';
import { XMLParser } from 'fast-xml-parser';

export const dynamic = 'force-dynamic';

const RSS_URL = 'http://static.cricinfo.com/rss/livescores.xml';

export async function GET() {
    try {
        const response = await fetch(RSS_URL, { next: { revalidate: 60 } });
        const xmlText = await response.text();

        const parser = new XMLParser();
        const jsonObj = parser.parse(xmlText);

        const items = jsonObj?.rss?.channel?.item || [];
        const matches = Array.isArray(items) ? items : [items];

        const parsedMatches = matches.map((item: any) => {
            const title = item.title;
            const link = item.link;
            const guid = item.guid;

            // Regex to split "TeamA ScoreA v TeamB ScoreB"
            const parts = title.split(' v ');

            if (parts.length < 2) return null;

            const leftSide = parts[0];
            const rightSide = parts[1];

            const parseTeam = (str: string) => {
                const isBatting = str.includes('*');
                const cleanStr = str.replace('*', '').trim();
                // Match score at end: "Name 123/4" or "Name 123"
                const scoreMatch = cleanStr.match(/(.*?) (\d+\/\d+|\d+)$/);

                if (scoreMatch) {
                    return {
                        name: scoreMatch[1].trim(),
                        score: scoreMatch[2],
                        isBatting
                    };
                } else {
                    return {
                        name: cleanStr,
                        score: '0/0',
                        isBatting
                    };
                }
            };

            const team1 = parseTeam(leftSide);
            const team2 = parseTeam(rightSide);

            return {
                matchId: guid,
                description: item.description,
                title,
                team1,
                team2,
                status: 'Live',
                link
            };
        }).filter(Boolean);

        return NextResponse.json(parsedMatches);
    } catch (error) {
        console.error("RSS Fetch Error:", error);
        return NextResponse.json({ error: 'Failed to fetch live scores', details: String(error) }, { status: 500 });
    }
}

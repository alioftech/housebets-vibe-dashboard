import React from 'react';
import { TemplateDef } from '../template-types';
import { font, width, height, theme, HousebetsGradients } from './housebets-shared';

export const housebetsSports: TemplateDef = {
    id: 'housebets_sports',
    label: 'Sports Betting',
    category: 'Sports Betting',
    brandId: ['housebets'],
    rendererType: 'svg',
    variants: [
        { id: '1', label: '1. Sports Matchup', fields: [
            { id: 'league', label: 'League', placeholder: 'PREMIER LEAGUE' },
            { id: 'team1', label: 'Team 1', placeholder: 'Arsenal' },
            { id: 'odds1', label: 'Odds 1', placeholder: '2.10' },
            { id: 'team2', label: 'Team 2', placeholder: 'Liverpool' },
            { id: 'odds2', label: 'Odds 2', placeholder: '3.40' },
            { id: 'draw', label: 'Draw', placeholder: 'Draw' },
            { id: 'odds3', label: 'Draw Odds', placeholder: '3.10' },
        ], defaults: { league: 'PREMIER LEAGUE', team1: 'Arsenal', odds1: '2.10', team2: 'Liverpool', odds2: '3.40', draw: 'Draw', odds3: '3.10' } },
        { id: '2', label: '2. Bet Slip / Parlay', fields: [
            { id: 'title', label: 'Title', placeholder: 'WEEKEND PARLAY' },
            { id: 'stake', label: 'Stake', placeholder: '$1,000' },
            { id: 'payout', label: 'Payout', placeholder: '$45,000' },
            { id: 'bet1', label: 'Bet 1', placeholder: 'Arsenal Win' },
            { id: 'odd1', label: 'Odds 1', placeholder: '2.10' },
            { id: 'bet2', label: 'Bet 2', placeholder: 'Lakers -5.5' },
            { id: 'odd2', label: 'Odds 2', placeholder: '1.90' },
            { id: 'bet3', label: 'Bet 3', placeholder: 'Over 2.5 Goals' },
            { id: 'odd3', label: 'Odds 3', placeholder: '1.85' },
        ], defaults: { title: 'WEEKEND PARLAY', stake: '$1,000', payout: '$45,000', bet1: 'Arsenal Win', odd1: '2.10', bet2: 'Lakers -5.5', odd2: '1.90', bet3: 'Over 2.5 Goals', odd3: '1.85' } },
        { id: '3', label: '3. Tournament Bracket', fields: [
            { id: 'title', label: 'Tournament Name', placeholder: 'CS2 MAJOR' },
            { id: 't1', label: 'Team 1', placeholder: 'NaVi' },
            { id: 't2', label: 'Team 2', placeholder: 'FaZe' },
            { id: 't3', label: 'Team 3', placeholder: 'Vitality' },
            { id: 't4', label: 'Team 4', placeholder: 'G2' },
            { id: 'final1', label: 'Finalist 1', placeholder: '???' },
            { id: 'final2', label: 'Finalist 2', placeholder: '???' },
        ], defaults: { title: 'CS2 MAJOR SEMIS', t1: 'NaVi', t2: 'FaZe', t3: 'Vitality', t4: 'G2', final1: 'NaVi', final2: 'Vitality' } },
        { id: '4', label: '4. Odds Boost', fields: [
            { id: 'match', label: 'Match', placeholder: 'Man City vs Chelsea' },
            { id: 'pick', label: 'Pick', placeholder: 'Man City to Win' },
            { id: 'was', label: 'Was Odds', placeholder: '2.10' },
            { id: 'now', label: 'Now Odds', placeholder: '3.50' },
        ], defaults: { match: 'Man City vs Chelsea', pick: 'Man City to Win', was: '2.10', now: '3.50' } },
        { id: '5', label: '5. Vs Matchup (Stats)', fields: [
            { id: 't1', label: 'Team 1', placeholder: 'Lakers' },
            { id: 't2', label: 'Team 2', placeholder: 'Warriors' },
            { id: 'date', label: 'Date', placeholder: 'TONIGHT 8PM' },
            { id: 'stat1', label: 'Stat 1', placeholder: '5 W' },
            { id: 'stat2', label: 'Stat 2', placeholder: '2 L' },
        ], defaults: { t1: 'Lakers', t2: 'Warriors', date: 'TONIGHT 8PM', stat1: '5 W (Last 5)', stat2: '2 L (Last 5)' } },
        { id: '6', label: '6. Live Score (New)', fields: [
            { id: 't1', label: 'Home Team', placeholder: 'Real Madrid' },
            { id: 's1', label: 'Score 1', placeholder: '2' },
            { id: 't2', label: 'Away Team', placeholder: 'Barca' },
            { id: 's2', label: 'Score 2', placeholder: '1' },
            { id: 'time', label: 'Time', placeholder: "88'" },
        ], defaults: { t1: 'Real Madrid', s1: '2', t2: 'Barca', s2: '1', time: "88'" } },
        { id: '7', label: '7. Bet Builder', fields: [
            { id: 'match', label: 'Match', placeholder: 'Arsenal vs Spurs' },
            { id: 'sel1', label: 'Sel 1', placeholder: 'Arsenal Win' },
            { id: 'sel2', label: 'Sel 2', placeholder: 'Both Teams to Score' },
            { id: 'sel3', label: 'Sel 3', placeholder: 'Saka to Score' },
            { id: 'odds', label: 'Total Odds', placeholder: '15.00' },
        ], defaults: { match: 'Arsenal vs Spurs', sel1: 'Arsenal to Win', sel2: 'Both Teams to Score', sel3: 'Saka to Score', odds: '15.00' } },
        { id: '8', label: '8. Player Transfer', fields: [
            { id: 'name', label: 'Player Name', placeholder: 'Mbappe' },
            { id: 'team', label: 'New Team', placeholder: 'Real Madrid' },
            { id: 'tag', label: 'Tagline', placeholder: 'HERE WE GO!' },
        ], defaults: { name: 'KYLIAN MBAPPE', team: 'REAL MADRID', tag: 'HERE WE GO!' } },
    ],
    render: (v, accent, variantId) => {
         return (
            <svg data-svg-template={`housebets-sports-${variantId}`} width={width} height={height} viewBox={`0 0 ${width} ${height}`} xmlns="http://www.w3.org/2000/svg">
                <HousebetsGradients />
                <rect width={width} height={height} fill={theme.deepBg} />

                {/* 1. Sports Matchup */}
                {variantId === '1' && (
                    <>
                    <rect x="340" y="100" width="400" height="50" rx="25" fill="#1A383B" />
                    <text x="540" y="135" textAnchor="middle" fontSize="24" fontWeight="bold" fill={theme.cyanGlow} fontFamily={font} letterSpacing="2">{v.league}</text>
                    <circle cx="540" cy="500" r="80" fill={theme.gold} />
                    <text x="540" y="530" textAnchor="middle" fontSize="80" fontWeight="900" fill="#000" fontFamily={font}>VS</text>
                    <text x="540" y="300" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font}>{v.team1}</text>
                    <rect x="440" y="330" width="200" height="60" rx="10" fill={theme.cardBg} stroke={theme.cyanGlow} />
                    <text x="540" y="375" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#fff" fontFamily={font}>{v.odds1}</text>
                    <text x="540" y="750" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font}>{v.team2}</text>
                    <rect x="440" y="780" width="200" height="60" rx="10" fill={theme.cardBg} stroke={theme.cyanGlow} />
                    <text x="540" y="825" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#fff" fontFamily={font}>{v.odds2}</text>
                    <text x="540" y="950" textAnchor="middle" fontSize="40" fill="#889" fontFamily={font}>{v.draw}</text>
                    <rect x="440" y="970" width="200" height="60" rx="10" fill={theme.cardBg} stroke="#555" />
                    <text x="540" y="1015" textAnchor="middle" fontSize="30" fontWeight="bold" fill="#fff" fontFamily={font}>{v.odds3}</text>
                    <rect x="140" y="1150" width="800" height="100" rx="50" fill={theme.cyanGlow} />
                    <text x="540" y="1215" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#000" fontFamily={font}>BET NOW</text>
                    </>
                )}

                {/* 2. Bet Slip */}
                {variantId === '2' && (
                    <>
                    <text x="540" y="120" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font} letterSpacing="4">{v.title}</text>
                    <rect x="100" y="180" width="880" height="1000" rx="20" fill={theme.cardBg} stroke="#1F4E53" strokeWidth="2" />
                    <line x1="140" y1="350" x2="940" y2="350" stroke="#333" strokeWidth="4" strokeDasharray="20,20" />
                    <g transform="translate(140, 240)">
                       <text fontSize="30" fill="#889" fontFamily={font}>TOTAL STAKE</text>
                       <text y="50" fontSize="50" fontWeight="bold" fill="#fff" fontFamily={font}>{v.stake}</text>
                       <text x="800" textAnchor="end" fontSize="30" fill="#889" fontFamily={font}>POTENTIAL PAYOUT</text>
                       <text x="800" y="50" textAnchor="end" fontSize="60" fontWeight="900" fill={theme.cyanGlow} fontFamily={font} filter="url(#glow)">{v.payout}</text>
                    </g>
                    <g transform="translate(140, 420)">
                       <circle r="15" cy="-10" fill={theme.cyanGlow} />
                       <text x="40" fontSize="50" fontWeight="bold" fill="#fff" fontFamily={font}>{v.bet1}</text>
                       <rect x="650" y="-40" width="150" height="60" rx="10" fill="#1A383B" />
                       <text x="725" y="5" textAnchor="middle" fontSize="35" fontWeight="bold" fill="#fff" fontFamily={font}>{v.odd1}</text>
                    </g>
                    <line x1="140" y1="520" x2="940" y2="520" stroke="#222" strokeWidth="2" />
                    <g transform="translate(140, 600)">
                       <circle r="15" cy="-10" fill={theme.cyanGlow} />
                       <text x="40" fontSize="50" fontWeight="bold" fill="#fff" fontFamily={font}>{v.bet2}</text>
                       <rect x="650" y="-40" width="150" height="60" rx="10" fill="#1A383B" />
                       <text x="725" y="5" textAnchor="middle" fontSize="35" fontWeight="bold" fill="#fff" fontFamily={font}>{v.odd2}</text>
                    </g>
                    <line x1="140" y1="700" x2="940" y2="700" stroke="#222" strokeWidth="2" />
                    <g transform="translate(140, 780)">
                       <circle r="15" cy="-10" fill={theme.cyanGlow} />
                       <text x="40" fontSize="50" fontWeight="bold" fill="#fff" fontFamily={font}>{v.bet3}</text>
                       <rect x="650" y="-40" width="150" height="60" rx="10" fill="#1A383B" />
                       <text x="725" y="5" textAnchor="middle" fontSize="35" fontWeight="bold" fill="#fff" fontFamily={font}>{v.odd3}</text>
                    </g>
                    <rect x="100" y="1000" width="880" height="180" rx="0" fill="#000" opacity="0.3" />
                    <rect x="290" y="1060" width="500" height="80" rx="40" fill={theme.cyanGlow} />
                    <text x="540" y="1115" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#000" fontFamily={font}>PLACE BET</text>
                    </>
                )}

                {/* 3. Tournament */}
                {variantId === '3' && (
                    <>
                    <text x="540" y="120" textAnchor="middle" fontSize="50" fontWeight="bold" fill="#fff" fontFamily={font} letterSpacing="4">{v.title}</text>
                    <g transform="translate(80, 300)">
                        <rect width="350" height="120" rx="10" fill={theme.cardBg} stroke={theme.cyanGlow} />
                        <text x="175" y="75" textAnchor="middle" fontSize="40" fill="#fff" fontFamily={font}>{v.t1}</text>
                        <rect y="200" width="350" height="120" rx="10" fill={theme.cardBg} stroke="#333" />
                        <text x="175" y="275" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>{v.t2}</text>
                        <path d="M 350 60 L 400 60 L 400 260 L 350 260" fill="none" stroke="#555" strokeWidth="4" />
                        <line x1="400" y1="160" x2="450" y2="160" stroke="#555" strokeWidth="4" />
                    </g>
                    <g transform="translate(650, 300)">
                        <rect width="350" height="120" rx="10" fill={theme.cardBg} stroke="#333" />
                        <text x="175" y="75" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>{v.t3}</text>
                        <rect y="200" width="350" height="120" rx="10" fill={theme.cardBg} stroke={theme.cyanGlow} />
                        <text x="175" y="275" textAnchor="middle" fontSize="40" fill="#fff" fontFamily={font}>{v.t4}</text>
                        <path d="M 0 60 L -50 60 L -50 260 L 0 260" fill="none" stroke="#555" strokeWidth="4" />
                        <line x1="-50" y1="160" x2="-100" y2="160" stroke="#555" strokeWidth="4" />
                    </g>
                    <g transform="translate(340, 700)">
                        <rect width="400" height="150" rx="20" fill="#000" stroke={theme.gold} strokeWidth="4" />
                        <text x="200" y="60" textAnchor="middle" fontSize="30" fill={theme.gold} fontFamily={font}>GRAND FINAL</text>
                        <text x="200" y="110" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#fff" fontFamily={font}>{v.final1} vs {v.final2}</text>
                    </g>
                    <text x="540" y="600" textAnchor="middle" fontSize="100">🏆</text>
                    <rect x="240" y="1100" width="600" height="100" rx="50" fill={theme.cyanGlow} />
                    <text x="540" y="1165" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#000" fontFamily={font}>BET ON FINAL</text>
                    </>
                )}

                {/* 4. Odds Boost */}
                {variantId === '4' && (
                    <>
                    <text x="540" y="150" textAnchor="middle" fontSize="80" fontWeight="900" fill={theme.cyanGlow} fontFamily={font} style={{textTransform: 'uppercase'}} filter="url(#glow)">ODDS BOOST</text>
                    <rect x="100" y="250" width="880" height="200" rx="20" fill={theme.cardBg} />
                    <text x="540" y="320" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>MATCH</text>
                    <text x="540" y="390" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font}>{v.match}</text>
                    <rect x="100" y="500" width="880" height="500" rx="30" fill="url(#gradRadial)" stroke={theme.gold} strokeWidth="4" />
                    <text x="540" y="600" textAnchor="middle" fontSize="50" fill={theme.gold} fontFamily={font}>SELECTION</text>
                    <text x="540" y="680" textAnchor="middle" fontSize="70" fontWeight="900" fill="#fff" fontFamily={font}>{v.pick}</text>
                    <g transform="translate(200, 800)">
                       <text x="100" y="0" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font} style={{textDecoration: 'line-through'}}>WAS {v.was}</text>
                       <text x="500" y="0" textAnchor="middle" fontSize="120" fontWeight="900" fill="#00FF66" fontFamily={font} filter="url(#glow)">{v.now}</text>
                       <text x="500" y="80" textAnchor="middle" fontSize="40" fill="#00FF66" fontFamily={font}>BOOSTED</text>
                    </g>
                    <rect x="140" y="1150" width="800" height="100" rx="50" fill={theme.cyanGlow} />
                    <text x="540" y="1215" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#000" fontFamily={font}>BET NOW</text>
                    </>
                )}

                {/* 5. Vs Matchup Stats */}
                {variantId === '5' && (
                    <>
                    <rect x="340" y="100" width="400" height="60" rx="30" fill="#1A383B" />
                    <text x="540" y="142" textAnchor="middle" fontSize="30" fontWeight="bold" fill={theme.cyanGlow} fontFamily={font} letterSpacing="2">{v.date}</text>
                    <g transform="translate(0, 250)">
                       <rect x="100" y="0" width="400" height="400" rx="20" fill={theme.cardBg} stroke={theme.gold} strokeWidth="2" />
                       <circle cx="300" cy="150" r="80" fill={theme.gold} />
                       <text x="300" y="300" textAnchor="middle" fontSize="50" fontWeight="bold" fill="#fff" fontFamily={font}>{v.t1}</text>
                       <text x="300" y="360" textAnchor="middle" fontSize="30" fill="#888" fontFamily={font}>{v.stat1}</text>
                    </g>
                    <text x="540" y="470" textAnchor="middle" fontSize="100" fontWeight="900" fill="#fff" fontFamily={font}>VS</text>
                    <g transform="translate(480, 250)">
                       <rect x="100" y="0" width="400" height="400" rx="20" fill={theme.cardBg} stroke="#333" strokeWidth="2" />
                       <circle cx="300" cy="150" r="80" fill="#333" />
                       <text x="300" y="300" textAnchor="middle" fontSize="50" fontWeight="bold" fill="#fff" fontFamily={font}>{v.t2}</text>
                       <text x="300" y="360" textAnchor="middle" fontSize="30" fill="#888" fontFamily={font}>{v.stat2}</text>
                    </g>
                    <rect x="100" y="750" width="880" height="300" rx="20" fill="#0E2325" />
                    <line x1="100" y1="850" x2="980" y2="850" stroke="#222" strokeWidth="2" />
                    <line x1="100" y1="950" x2="980" y2="950" stroke="#222" strokeWidth="2" />
                    <text x="150" y="820" fontSize="35" fill="#888" fontFamily={font}>Win Probability</text>
                    <rect x="600" y="800" width="300" height="30" rx="15" fill="#333" />
                    <rect x="600" y="800" width="180" height="30" rx="15" fill={theme.cyanGlow} />
                    <text x="150" y="920" fontSize="35" fill="#888" fontFamily={font}>Head to Head</text>
                    <text x="900" y="920" textAnchor="end" fontSize="35" fill="#fff" fontFamily={font}>{v.t1} Leads 3-2</text>
                    <rect x="140" y="1150" width="800" height="100" rx="50" fill={theme.cyanGlow} />
                    <text x="540" y="1215" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#000" fontFamily={font}>SEE FULL ODDS</text>
                    </>
                )}

                {/* 6. Live Score (New) */}
                {variantId === '6' && (
                    <>
                    <rect width={width} height={height} fill={theme.deepBg} />
                    
                    {/* Live Badge */}
                    <rect x="440" y="80" width="200" height="60" rx="10" fill="#FF0000" />
                    <circle cx="480" cy="110" r="8" fill="#fff" />
                    <text x="520" y="125" fontSize="30" fontWeight="bold" fill="#fff" fontFamily={font}>LIVE</text>
                    
                    {/* Scoreboard */}
                    <text x="250" y="300" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font}>{v.t1}</text>
                    <text x="830" y="300" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font}>{v.t2}</text>
                    
                    <text x="250" y="550" textAnchor="middle" fontSize="200" fontWeight="900" fill={theme.cyanGlow} fontFamily={font}>{v.s1}</text>
                    <text x="540" y="520" textAnchor="middle" fontSize="100" fill="#888" fontFamily={font}>-</text>
                    <text x="830" y="550" textAnchor="middle" fontSize="200" fontWeight="900" fill={theme.cyanGlow} fontFamily={font}>{v.s2}</text>
                    
                    <rect x="440" y="650" width="200" height="80" rx="40" fill="#1A383B" stroke={theme.cyanGlow} />
                    <text x="540" y="705" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#fff" fontFamily={font} className="animate-pulse">{v.time}</text>
                    
                    {/* Field Visualization */}
                    <rect x="100" y="850" width="880" height="400" rx="20" fill="#1A383B" stroke="#333" strokeWidth="4" />
                    <path d="M 540 850 L 540 1250" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
                    <circle cx="540" cy="1050" r="80" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
                    
                    <text x="540" y="1060" textAnchor="middle" fontSize="40" fill="rgba(255,255,255,0.3)" fontFamily={font}>GAME VISUALIZER</text>
                    </>
                )}

                {/* 7. Bet Builder */}
                {variantId === '7' && (
                    <>
                    <text x="540" y="150" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font} letterSpacing="4">BET BUILDER</text>
                    <text x="540" y="250" textAnchor="middle" fontSize="40" fill={theme.cyanGlow} fontFamily={font}>{v.match}</text>
                    
                    <g transform="translate(140, 350)">
                        <rect width="800" height="150" rx="20" fill={theme.cardBg} stroke={theme.gold} strokeWidth="2" />
                        <circle cx="50" cy="75" r="20" fill={theme.gold} />
                        <text x="100" y="90" fontSize="40" fontWeight="bold" fill="#fff" fontFamily={font}>{v.sel1}</text>
                    </g>
                    <line x1="540" y1="500" x2="540" y2="550" stroke="#555" strokeWidth="4" />
                    
                    <g transform="translate(140, 550)">
                        <rect width="800" height="150" rx="20" fill={theme.cardBg} stroke={theme.gold} strokeWidth="2" />
                        <circle cx="50" cy="75" r="20" fill={theme.gold} />
                        <text x="100" y="90" fontSize="40" fontWeight="bold" fill="#fff" fontFamily={font}>{v.sel2}</text>
                    </g>
                    <line x1="540" y1="700" x2="540" y2="750" stroke="#555" strokeWidth="4" />
                    
                    <g transform="translate(140, 750)">
                        <rect width="800" height="150" rx="20" fill={theme.cardBg} stroke={theme.gold} strokeWidth="2" />
                        <circle cx="50" cy="75" r="20" fill={theme.gold} />
                        <text x="100" y="90" fontSize="40" fontWeight="bold" fill="#fff" fontFamily={font}>{v.sel3}</text>
                    </g>
                    
                    <text x="540" y="1050" textAnchor="middle" fontSize="50" fill="#888" fontFamily={font}>TOTAL ODDS</text>
                    <text x="540" y="1180" textAnchor="middle" fontSize="120" fontWeight="900" fill={theme.cyanGlow} fontFamily={font} filter="url(#glow)">{v.odds}</text>
                    </>
                )}

                {/* 8. Player Transfer */}
                {variantId === '8' && (
                    <>
                    <rect width={width} height={height} fill="url(#gradRadial)" />
                    <text x="540" y="200" textAnchor="middle" fontSize="100" fontWeight="900" fill={theme.gold} fontFamily={font} letterSpacing="4" filter="url(#glow)">{v.tag}</text>
                    
                    <circle cx="540" cy="600" r="300" fill="#fff" opacity="0.1" />
                    <text x="540" y="650" textAnchor="middle" fontSize="100" fontWeight="bold" fill="#fff">PLAYER IMG</text>
                    
                    <rect x="140" y="1000" width="800" height="250" rx="40" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="4" />
                    <text x="540" y="1100" textAnchor="middle" fontSize="70" fontWeight="900" fill="#fff" fontFamily={font}>{v.name}</text>
                    <text x="540" y="1180" textAnchor="middle" fontSize="50" fontWeight="bold" fill={theme.cyanGlow} fontFamily={font}>TO {v.team}</text>
                    </>
                )}
            </svg>
         );
    }
};






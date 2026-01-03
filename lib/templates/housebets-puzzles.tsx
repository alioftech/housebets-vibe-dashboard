import React from 'react';
import { TemplateDef } from '../template-types';
import { font, width, height, theme, HousebetsGradients } from './housebets-shared';

export const housebetsPuzzles: TemplateDef = {
    id: 'housebets_puzzles',
    label: 'Puzzles & Games',
    category: 'Puzzles',
    brandId: ['housebets'],
    rendererType: 'svg',
    variants: [
        { id: '1', label: '1. Guess the Game', fields: [
            { id: 'clue', label: 'Clue Text', placeholder: 'GUESS THE SLOT' },
            { id: 'hint', label: 'Hint', placeholder: 'Pragmatic Play Classic' },
            { id: 'prize', label: 'Prize', placeholder: '$50 FREE BET' },
        ], defaults: { clue: 'GUESS THE SLOT', hint: 'Sweetest game on Housebets', prize: '$50 FREE BET' } },
        { id: '2', label: '2. Math Challenge', fields: [
            { id: 'title', label: 'Title', placeholder: 'SOLVE & WIN' },
            { id: 'eq', label: 'Equation', placeholder: 'BTC + ETH x 2 = ?' },
            { id: 'reward', label: 'Reward', placeholder: '$100 BALANCE' },
        ], defaults: { title: 'SOLVE & WIN', eq: '🍒 + 🍒 x 💎 = ?', reward: '$100 BALANCE' } },
        { id: '3', label: '3. Find the Ball', fields: [
            { id: 'title', label: 'Title', placeholder: 'FIND THE BALL' },
            { id: 'text', label: 'Instruction', placeholder: 'Which cup has the multiplier?' },
        ], defaults: { title: 'FIND THE BALL', text: 'Which cup hides the 1000x?' } },
        { id: '4', label: '4. Word Search', fields: [
            { id: 'title', label: 'Title', placeholder: 'WORD SEARCH' },
            { id: 'words', label: 'Words to Find', placeholder: 'CRASH, PLINKO, SLOTS' },
        ], defaults: { title: 'WORD SEARCH', words: 'CRASH, PLINKO, SLOTS' } },
        { id: '5', label: '5. Emoji Pictionary', fields: [
            { id: 'emojis', label: 'Emojis', placeholder: '🤠 🔫 💰' },
            { id: 'question', label: 'Question', placeholder: 'Name the Slot?' },
        ], defaults: { emojis: '🤠 🔫 💰', question: 'Name the Slot?' } },
    ],
    render: (v, accent, variantId) => {
         return (
            <svg data-svg-template={`housebets-puzzles-${variantId}`} width={width} height={height} viewBox={`0 0 ${width} ${height}`} xmlns="http://www.w3.org/2000/svg">
                <HousebetsGradients />
                <rect width={width} height={height} fill={theme.deepBg} />
                
                {/* 1. Guess the Game */}
                {variantId === '1' && (
                    <>
                    <text x="540" y="150" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="4">{v.clue}</text>
                    <rect x="140" y="250" width="800" height="600" rx="20" fill={theme.cardBg} stroke={theme.cyanGlow} strokeWidth="4" />
                    
                    {/* Pixelated Placeholder Art */}
                    <g transform="translate(140, 250)" opacity="0.3">
                        <rect x="50" y="50" width="100" height="100" fill={theme.gold} />
                        <rect x="250" y="150" width="100" height="100" fill="#FF4444" />
                        <rect x="450" y="50" width="100" height="100" fill={theme.cyanGlow} />
                        <rect x="650" y="350" width="100" height="100" fill="#fff" />
                        <rect x="150" y="450" width="100" height="100" fill={theme.gold} />
                    </g>
                    <text x="540" y="580" textAnchor="middle" fontSize="100" fontWeight="bold" fill="#fff" fontFamily={font}>?</text>
                    
                    <rect x="240" y="900" width="600" height="100" rx="50" fill="#1A383B" />
                    <text x="540" y="960" textAnchor="middle" fontSize="40" fill={theme.cyanGlow} fontFamily={font}>HINT: {v.hint}</text>
                    
                    <text x="540" y="1150" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>PRIZE</text>
                    <text x="540" y="1230" textAnchor="middle" fontSize="80" fontWeight="900" fill="url(#goldGrad)" fontFamily={font} filter="url(#glow)">{v.prize}</text>
                    </>
                )}

                {/* 2. Math Challenge */}
                {variantId === '2' && (
                    <>
                    <text x="540" y="150" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="4">{v.title}</text>
                    <rect x="100" y="250" width="880" height="700" rx="40" fill={theme.cardBg} stroke={theme.gold} strokeWidth="2" />
                    
                    {/* Equation Visual */}
                    <text x="540" y="600" textAnchor="middle" fontSize="100" fontWeight="bold" fill="#fff" fontFamily={font}>{v.eq}</text>
                    
                    <text x="540" y="400" textAnchor="middle" fontSize="40" fill="#888" fontFamily={font}>Comment the answer!</text>
                    
                    <rect x="290" y="1050" width="500" height="200" rx="20" fill="#1A383B" />
                    <text x="540" y="1120" textAnchor="middle" fontSize="40" fill="#fff" fontFamily={font}>WINNER GETS</text>
                    <text x="540" y="1200" textAnchor="middle" fontSize="60" fontWeight="900" fill={theme.cyanGlow} fontFamily={font}>{v.reward}</text>
                    </>
                )}

                {/* 3. Find the Ball */}
                {variantId === '3' && (
                    <>
                    <text x="540" y="200" textAnchor="middle" fontSize="80" fontWeight="900" fill={theme.gold} fontFamily={font}>{v.title}</text>
                    <text x="540" y="300" textAnchor="middle" fontSize="40" fill="#fff" fontFamily={font}>{v.text}</text>
                    
                    <g transform="translate(140, 500)">
                        <path d="M 0 300 L 50 50 L 250 50 L 300 300 Z" fill="#FF4444" />
                        <text x="150" y="200" textAnchor="middle" fontSize="80" fontWeight="bold" fill="#330000" fontFamily={font}>1</text>
                    </g>
                    <g transform="translate(490, 500)">
                        <path d="M 0 300 L 50 50 L 250 50 L 300 300 Z" fill="#FF4444" />
                        <text x="150" y="200" textAnchor="middle" fontSize="80" fontWeight="bold" fill="#330000" fontFamily={font}>2</text>
                    </g>
                    <g transform="translate(840, 500)">
                         <path d="M -300 300 L -250 50 L -50 50 L 0 300 Z" fill="#FF4444" transform="translate(300,0)" /> {/* Hacky coord fix */}
                    </g>
                    {/* Correct 3rd cup */}
                    <g transform="translate(740, 500)">
                        <path d="M 50 300 L 100 50 L 300 50 L 350 300 Z" fill="#FF4444" />
                        <text x="200" y="200" textAnchor="middle" fontSize="80" fontWeight="bold" fill="#330000" fontFamily={font}>3</text>
                    </g>

                    <rect x="290" y="1000" width="500" height="100" rx="50" fill={theme.cyanGlow} />
                    <text x="540" y="1065" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#000" fontFamily={font}>GUESS NOW</text>
                    </>
                )}

                {/* 4. Word Search */}
                {variantId === '4' && (
                    <>
                    <text x="540" y="150" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" fontFamily={font} letterSpacing="4">{v.title}</text>
                    <rect x="140" y="250" width="800" height="800" rx="10" fill="#fff" />
                    
                    {/* Grid Lines */}
                    <path d="M 140 450 L 940 450 M 140 650 L 940 650 M 140 850 L 940 850" stroke="#000" strokeWidth="2" />
                    <path d="M 340 250 L 340 1050 M 540 250 L 540 1050 M 740 250 L 740 1050" stroke="#000" strokeWidth="2" />
                    
                    {/* Letters */}
                    <g fontSize="60" fontWeight="bold" fill="#000" fontFamily="monospace" textAnchor="middle">
                        <text x="240" y="380">C</text><text x="440" y="380">R</text><text x="640" y="380">A</text><text x="840" y="380">S</text>
                        <text x="240" y="580">S</text><text x="440" y="580">L</text><text x="640" y="580">O</text><text x="840" y="580">T</text>
                        <text x="240" y="780">W</text><text x="440" y="780">I</text><text x="640" y="780">N</text><text x="840" y="780">S</text>
                        <text x="240" y="980">B</text><text x="440" y="980">E</text><text x="640" y="980">T</text><text x="840" y="980">S</text>
                    </g>
                    
                    <rect x="140" y="1150" width="800" height="100" rx="20" fill="#1A383B" />
                    <text x="540" y="1210" textAnchor="middle" fontSize="35" fill={theme.cyanGlow} fontFamily={font}>FIND: {v.words}</text>
                    </>
                )}
                
                {/* 5. Emoji Pictionary */}
                {variantId === '5' && (
                    <>
                    <text x="540" y="200" textAnchor="middle" fontSize="60" fontWeight="bold" fill="#fff" fontFamily={font} letterSpacing="4">EMOJI QUIZ</text>
                    <circle cx="540" cy="550" r="300" fill={theme.cardBg} stroke={theme.gold} strokeWidth="4" />
                    <text x="540" y="600" textAnchor="middle" fontSize="120" fill="#fff">{v.emojis}</text>
                    
                    <text x="540" y="950" textAnchor="middle" fontSize="50" fill={theme.cyanGlow} fontFamily={font}>{v.question}</text>
                    
                    <rect x="290" y="1100" width="500" height="100" rx="50" fill="#fff" />
                    <text x="540" y="1165" textAnchor="middle" fontSize="40" fontWeight="bold" fill="#000" fontFamily={font}>COMMENT ANSWER</text>
                    </>
                )}
            </svg>
         );
    }
};






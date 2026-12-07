'use client';

import React, { useState, useEffect, useRef } from 'react';
import { TEACHER_ADMIN, INITIAL_ACCOUNTS } from '../data/accounts';

function PictureChoiceSVG({ questionId, optionKey }) {
  if (questionId === 'L1_Q1') {
    if (optionKey === 'A') {
      return (
        <svg viewBox="0 0 140 95" className="w-full h-24 pointer-events-none">
          <rect width="140" height="95" fill="#f1f5f9" />
          <rect x="20" y="25" width="100" height="55" fill="#e2e8f0" stroke="#334155" strokeWidth="2" />
          <polygon points="15,25 70,8 125,25" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
          <rect x="34" y="34" width="8" height="36" fill="#94a3b8" />
          <rect x="54" y="34" width="8" height="36" fill="#94a3b8" />
          <rect x="78" y="34" width="8" height="36" fill="#94a3b8" />
          <rect x="98" y="34" width="8" height="36" fill="#94a3b8" />
          <rect x="44" y="70" width="52" height="15" fill="#cbd5e1" stroke="#475569" />
        </svg>
      );
    }
    if (optionKey === 'B') {
      return (
        <svg viewBox="0 0 140 95" className="w-full h-24 pointer-events-none">
          <rect width="140" height="95" fill="#bbf7d0" />
          <circle cx="25" cy="24" r="18" fill="#22c55e" />
          <circle cx="115" cy="22" r="20" fill="#16a34a" />
          <path d="M25,95 Q70,55 115,95 Z" fill="#f8fafc" stroke="#94a3b8" />
          <circle cx="52" cy="48" r="6" fill="#fde047" />
          <rect x="47" y="54" width="10" height="16" fill="#eab308" />
          <circle cx="72" cy="45" r="7" fill="#fca5a5" />
          <rect x="66" y="52" width="12" height="18" fill="#3b82f6" />
          <circle cx="90" cy="54" r="5" fill="#f9a8d4" />
          <rect x="86" y="59" width="8" height="13" fill="#ec4899" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 140 95" className="w-full h-24 pointer-events-none">
        <rect width="140" height="95" fill="#e0f2fe" />
        <rect x="12" y="12" width="46" height="50" fill="#fef3c7" stroke="#475569" strokeWidth="1.5" />
        <text x="35" y="26" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#1e293b">SHOP</text>
        <line x1="68" y1="75" x2="128" y2="25" stroke="#64748b" strokeWidth="4" />
        <circle cx="50" cy="52" r="7" fill="#fda4af" />
        <rect x="43" y="59" width="14" height="22" fill="#e11d48" />
        <circle cx="80" cy="48" r="7" fill="#93c5fd" />
        <rect x="73" y="55" width="14" height="24" fill="#16a34a" />
      </svg>
    );
  }

  if (questionId === 'L1_Q2') {
    if (optionKey === 'A') {
      return (
        <svg viewBox="0 0 140 95" className="w-full h-24 pointer-events-none">
          <rect width="140" height="95" fill="#f8fafc" />
          <ellipse cx="52" cy="82" rx="22" ry="5" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.5" />
          <line x1="52" y1="80" x2="35" y2="48" stroke="#dc2626" strokeWidth="4" />
          <line x1="35" y1="48" x2="68" y2="22" stroke="#dc2626" strokeWidth="4" />
          <polygon points="64,16 88,28 74,38 58,25" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="1.5" />
        </svg>
      );
    }
    if (optionKey === 'B') {
      return (
        <svg viewBox="0 0 140 95" className="w-full h-24 pointer-events-none">
          <rect width="140" height="95" fill="#f1f5f9" />
          <rect x="32" y="12" width="76" height="72" rx="4" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
          <line x1="32" y1="30" x2="108" y2="30" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="32" y1="48" x2="108" y2="48" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="32" y1="66" x2="108" y2="66" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="51" y1="12" x2="51" y2="84" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="70" y1="12" x2="70" y2="84" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="89" y1="12" x2="89" y2="84" stroke="#cbd5e1" strokeWidth="1.5" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 140 95" className="w-full h-24 pointer-events-none">
        <rect width="140" height="95" fill="#f8fafc" />
        <polygon points="38,14 102,14 108,80 32,80" fill="#9a3412" stroke="#431407" strokeWidth="1.5" />
        <polygon points="44,20 96,20 101,74 39,74" fill="#fed7aa" stroke="#9a3412" strokeWidth="1.5" />
        <circle cx="70" cy="36" r="8" fill="none" stroke="#9a3412" strokeWidth="2" />
        <circle cx="70" cy="58" r="8" fill="none" stroke="#9a3412" strokeWidth="2" />
      </svg>
    );
  }

  if (questionId === 'L1_Q3') {
    if (optionKey === 'A') {
      return (
        <svg viewBox="0 0 140 95" className="w-full h-24 pointer-events-none">
          <rect width="140" height="95" fill="#bae6fd" />
          <path d="M40,48 Q30,48 30,38 Q30,26 44,26 Q52,14 68,18 Q84,14 92,26 Q108,26 108,38 Q108,48 96,48 Z" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
          <text x="45" y="66" fontSize="14" fill="#ffffff" fontWeight="bold">*</text>
          <text x="68" y="72" fontSize="14" fill="#ffffff" fontWeight="bold">*</text>
          <text x="90" y="65" fontSize="14" fill="#ffffff" fontWeight="bold">*</text>
        </svg>
      );
    }
    if (optionKey === 'B') {
      return (
        <svg viewBox="0 0 140 95" className="w-full h-24 pointer-events-none">
          <rect width="140" height="95" fill="#bae6fd" />
          <path d="M40,46 Q30,46 30,36 Q30,24 44,24 Q52,12 68,16 Q84,12 92,24 Q108,24 108,36 Q108,46 96,46 Z" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
          <line x1="50" y1="52" x2="58" y2="78" stroke="#1e293b" strokeWidth="2" strokeDasharray="4,3" />
          <line x1="65" y1="52" x2="73" y2="78" stroke="#1e293b" strokeWidth="2" strokeDasharray="4,3" />
          <line x1="80" y1="52" x2="88" y2="78" stroke="#1e293b" strokeWidth="2" strokeDasharray="4,3" />
          <line x1="95" y1="52" x2="103" y2="78" stroke="#1e293b" strokeWidth="2" strokeDasharray="4,3" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 140 95" className="w-full h-24 pointer-events-none">
        <rect width="140" height="95" fill="#bae6fd" />
        <rect x="0" y="76" width="140" height="19" fill="#84cc16" />
        <path d="M58,82 Q64,62 60,44 L70,44 Q72,62 68,82 Z" fill="#78350f" />
        <path d="M38,44 Q25,24 55,14 Q82,6 96,24 Q112,38 88,48 Q62,52 38,44 Z" fill="#4d7c0f" />
      </svg>
    );
  }

  if (questionId === 'L1_Q4') {
    if (optionKey === 'A') {
      return (
        <svg viewBox="0 0 140 95" className="w-full h-24 pointer-events-none">
          <rect width="140" height="95" fill="#f1f5f9" />
          <rect x="24" y="18" width="92" height="52" rx="2" fill="#1e293b" stroke="#475569" strokeWidth="2" />
          <line x1="70" y1="70" x2="70" y2="80" stroke="#475569" strokeWidth="4" />
          <line x1="48" y1="80" x2="92" y2="80" stroke="#475569" strokeWidth="3" />
        </svg>
      );
    }
    if (optionKey === 'B') {
      return (
        <svg viewBox="0 0 140 95" className="w-full h-24 pointer-events-none">
          <rect width="140" height="95" fill="#e2e8f0" />
          <rect x="44" y="18" width="52" height="54" fill="#ffffff" stroke="#64748b" strokeWidth="2" />
          <line x1="70" y1="18" x2="70" y2="72" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="24" y="14" width="24" height="66" fill="#1e293b" />
          <rect x="92" y="14" width="24" height="66" fill="#1e293b" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 140 95" className="w-full h-24 pointer-events-none">
        <rect width="140" height="95" fill="#f8fafc" />
        <circle cx="70" cy="40" r="26" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
        <circle cx="70" cy="40" r="6" fill="#64748b" />
        <line x1="70" y1="66" x2="70" y2="80" stroke="#94a3b8" strokeWidth="5" />
      </svg>
    );
  }

  if (questionId === 'L1_Q5') {
    if (optionKey === 'A') {
      return (
        <svg viewBox="0 0 140 95" className="w-full h-24 pointer-events-none">
          <rect width="140" height="95" fill="#fef3c7" />
          <circle cx="70" cy="34" r="12" fill="#fed7aa" />
          <path d="M46,80 Q70,50 94,80 Z" fill="#1d4ed8" />
          <text x="70" y="15" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#78350f">POLICE</text>
        </svg>
      );
    }
    if (optionKey === 'B') {
      return (
        <svg viewBox="0 0 140 95" className="w-full h-24 pointer-events-none">
          <rect width="140" height="95" fill="#dcfce7" />
          <circle cx="70" cy="34" r="12" fill="#fed7aa" />
          <path d="M46,80 Q70,50 94,80 Z" fill="#ffffff" stroke="#94a3b8" />
          <text x="70" y="15" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#166534">DOCTOR</text>
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 140 95" className="w-full h-24 pointer-events-none">
        <rect width="140" height="95" fill="#1e1b4b" />
        <circle cx="70" cy="36" r="15" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
        <rect x="60" y="29" width="20" height="11" rx="4" fill="#38bdf8" />
        <text x="70" y="15" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#fde047">ASTRONAUT</text>
      </svg>
    );
  }

  if (questionId === 'L1_Q6') {
    if (optionKey === 'A') {
      return (
        <svg viewBox="0 0 140 95" className="w-full h-24 pointer-events-none">
          <rect width="140" height="95" fill="#fff7ed" />
          <polygon points="52,26 88,26 82,76 58,76" fill="#fb923c" stroke="#9a3412" strokeWidth="2" />
          <line x1="76" y1="12" x2="66" y2="54" stroke="#dc2626" strokeWidth="3" />
          <text x="70" y="89" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#9a3412">ORANGE JUICE</text>
        </svg>
      );
    }
    if (optionKey === 'B') {
      return (
        <svg viewBox="0 0 140 95" className="w-full h-24 pointer-events-none">
          <rect width="140" height="95" fill="#f8fafc" />
          <rect x="50" y="34" width="36" height="36" rx="4" fill="#78350f" stroke="#451a03" strokeWidth="2" />
          <path d="M86,42 Q98,42 98,52 Q98,62 86,62" fill="none" stroke="#451a03" strokeWidth="3" />
          <text x="70" y="88" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#451a03">HOT CHOCOLATE</text>
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 140 95" className="w-full h-24 pointer-events-none">
        <rect width="140" height="95" fill="#f0f9ff" />
        <rect x="56" y="24" width="28" height="50" rx="6" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
        <text x="70" y="89" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0369a1">WATER</text>
      </svg>
    );
  }

  if (optionKey === 'A') {
    return (
      <svg viewBox="0 0 140 95" className="w-full h-24 pointer-events-none">
        <rect width="140" height="95" fill="#fdf2f8" />
        <rect x="42" y="20" width="56" height="52" rx="3" fill="#be185d" stroke="#831843" strokeWidth="2" />
        <rect x="48" y="24" width="46" height="44" fill="#fce7f3" />
        <text x="70" y="88" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#831843">BOOK</text>
      </svg>
    );
  }
  if (optionKey === 'B') {
    return (
      <svg viewBox="0 0 140 95" className="w-full h-24 pointer-events-none">
        <rect width="140" height="95" fill="#f0fdf4" />
        <path d="M35,34 Q70,22 105,34 L98,48 Q70,38 42,48 Z" fill="#16a34a" />
        <rect x="48" y="42" width="14" height="32" fill="#15803d" />
        <rect x="78" y="42" width="14" height="32" fill="#22c55e" />
        <text x="70" y="88" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#166534">SCARF</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 140 95" className="w-full h-24 pointer-events-none">
      <rect width="140" height="95" fill="#f8fafc" />
      <rect x="63" y="10" width="14" height="70" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
      <circle cx="70" cy="45" r="16" fill="#ffffff" stroke="#334155" strokeWidth="2.5" />
      <line x1="70" y1="45" x2="70" y2="35" stroke="#1e293b" strokeWidth="2" />
      <line x1="70" y1="45" x2="78" y2="45" stroke="#1e293b" strokeWidth="2" />
      <text x="70" y="91" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#334155">WATCH</text>
    </svg>
  );
}

const EXAM_DATA = {
  listening: {
    durationSec: 25 * 60,
    parts: {
      1: {
        title: 'LISTENING PART 1 (Questions 1 - 7)',
        instruction:
          'There are seven questions in this part. For each question, there are three pictures and a short recording. Choose the correct picture by clicking on the circle below it.',
        audioTranscript:
          "Listening Part 1. Question 1: What does the girl like about her town? I really love walking in the big green park in the centre of town with my family. Question 2: What would the girl like to buy? I need a new patterned rug for my bedroom floor. Question 3: What will the weather be like at the weekend? Expect heavy rain showers across the whole weekend. Question 4: What did the boy dislike about the hotel room he stayed in? The curtains didn't close properly so light came in early. Question 5: Who came to talk to the girl's class at school? A famous astronaut visited our science class today. Question 6: Which drink did the boy and girl have during their school trip? It was so hot that we both ordered cold orange juice. Question 7: Which birthday present will the girl buy for her sister? I'll get her a silver watch.",
        questions: [
          { id: 'L1_Q1', number: 1, text: '1. What does the girl like about her town?', answer: 'B', isPicture: true },
          { id: 'L1_Q2', number: 2, text: '2. What would the girl like to buy?', answer: 'C', isPicture: true },
          { id: 'L1_Q3', number: 3, text: '3. What will the weather be like at the weekend?', answer: 'B', isPicture: true },
          { id: 'L1_Q4', number: 4, text: '4. What did the boy dislike about the hotel room he stayed in?', answer: 'B', isPicture: true },
          { id: 'L1_Q5', number: 5, text: "5. Who came to talk to the girl's class at school?", answer: 'C', isPicture: true },
          { id: 'L1_Q6', number: 6, text: '6. Which drink did the boy and girl have during their school trip?', answer: 'A', isPicture: true },
          { id: 'L1_Q7', number: 7, text: '7. Which birthday present will the girl buy for her sister?', answer: 'C', isPicture: true },
        ],
      },
      2: {
        title: 'LISTENING PART 2 (Questions 8 - 13)',
        instruction:
          'You will listen to a news report about two environmental projects. For each question, click the correct answer.',
        audioTranscript:
          "Listening Part 2. Nearly 33 percent of the Earth's land is desert. In China, the government started planning The Green Wall to stop the desert growing towards the cities. There are now 66 billion trees in the wall. Meanwhile, 20 countries in Africa are working together on a similar Great Green Wall across the Sahara. The new forest will stop the desert from spreading, and it will be about 15 kilometres wide and 7,775 kilometres long.",
        questions: [
          {
            id: 'L2_Q8',
            number: 8,
            text: "8. What percentage of the Earth's land is desert?",
            answer: 'A',
            textOptions: [
              { key: 'A', text: 'Nearly 33%.' },
              { key: 'B', text: 'Nearly 13%.' },
              { key: 'C', text: 'Nearly 30%.' },
            ],
          },
          {
            id: 'L2_Q9',
            number: 9,
            text: '9. Why did the Chinese start planning The Green Wall?',
            answer: 'C',
            textOptions: [
              { key: 'A', text: 'To stop soil erosion in the cities' },
              { key: 'B', text: 'To prevent floods in the cities' },
              { key: 'C', text: 'To stop the desert growing towards the cities' },
            ],
          },
          {
            id: 'L2_Q10',
            number: 10,
            text: '10. How many trees are there in the wall now?',
            answer: 'B',
            textOptions: [
              { key: 'A', text: '45 billion.' },
              { key: 'B', text: '66 billion.' },
              { key: 'C', text: '56 billion.' },
            ],
          },
          {
            id: 'L2_Q11',
            number: 11,
            text: '11. How many countries are working together on the wall in Africa?',
            answer: 'C',
            textOptions: [
              { key: 'A', text: '12' },
              { key: 'B', text: '22' },
              { key: 'C', text: '20' },
            ],
          },
          {
            id: 'L2_Q12',
            number: 12,
            text: '12. What will the new forest stop the desert?',
            answer: 'C',
            textOptions: [
              { key: 'A', text: 'Degrading land' },
              { key: 'B', text: 'Destroying homes and farms' },
              { key: 'C', text: 'From spreading' },
            ],
          },
          {
            id: 'L2_Q13',
            number: 13,
            text: '13. How big will the forest across the Sahara be?',
            answer: 'A',
            textOptions: [
              { key: 'A', text: 'About 15km wide and 7775 km long' },
              { key: 'B', text: 'About 15km wide and 7715 km long' },
              { key: 'C', text: 'About 50km wide and 7715 km long' },
            ],
          },
        ],
      },
      3: {
        title: 'LISTENING PART 3 (Questions 14 - 20)',
        instruction:
          'You will hear a part of a training session for people who are going to work as sales assistants in a large shop. For each question, click the correct answer.',
        audioTranscript:
          "Listening Part 3. My name is Mandy Hickers, H-I-C-K-E-R-S, and I am the training manager. All new assistants will work on the ground floor during their first month. Part-time workers have a rest day on Thursday every week. Workers who live in the town can use the store's bus service for free, but they have to pay a monthly fee for car parking. Each staff member will get a discount which is 20 percent, though it cannot be used to buy things on sale.",
        summaryLines: [
          '• The training manager is called Mandy (14) ............................',
          '• New assistants will work on the (15) ............................ floor.',
          '• Part-time workers have a rest day on (16) ............................ every week.',
          "• Workers who live in the town can use the store's (17) ............................ service for free, but they have to pay a (18) ............................ fee for car parking.",
          '• Each staff will get a discount which is (19) ............................% cannot be used to (20) ............................',
        ],
        questions: [
          {
            id: 'L3_Q14',
            number: 14,
            text: '14.',
            answer: 'C',
            textOptions: [
              { key: 'A', text: 'Heckets' },
              { key: 'B', text: 'Hickets' },
              { key: 'C', text: 'Hickers' },
            ],
          },
          {
            id: 'L3_Q15',
            number: 15,
            text: '15.',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'First' },
              { key: 'B', text: 'Ground' },
              { key: 'C', text: 'Top' },
            ],
          },
          {
            id: 'L3_Q16',
            number: 16,
            text: '16.',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'Tuesday' },
              { key: 'B', text: 'Thursday' },
              { key: 'C', text: 'Friday' },
            ],
          },
          {
            id: 'L3_Q17',
            number: 17,
            text: '17.',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'Train' },
              { key: 'B', text: 'Bus' },
              { key: 'C', text: 'Car park' },
            ],
          },
          {
            id: 'L3_Q18',
            number: 18,
            text: '18.',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'Daily' },
              { key: 'B', text: 'Monthly' },
              { key: 'C', text: 'Weekly' },
            ],
          },
          {
            id: 'L3_Q19',
            number: 19,
            text: '19.',
            answer: 'C',
            textOptions: [
              { key: 'A', text: '25%' },
              { key: 'B', text: '30%' },
              { key: 'C', text: '20%' },
            ],
          },
          {
            id: 'L3_Q20',
            number: 20,
            text: '20.',
            answer: 'C',
            textOptions: [
              { key: 'A', text: 'Buy food' },
              { key: 'B', text: 'Have hair cut' },
              { key: 'C', text: 'Buy things on sale' },
            ],
          },
        ],
      },
    },
  },
  reading: {
    durationSec: 45 * 60,
    parts: {
      1: {
        title: 'READING PART 1 (Questions 1 - 5)',
        instruction:
          'Look at the text in each question. What does it say? Choose the correct letter A, B or C.',
        questions: [
          {
            id: 'R1_Q1',
            number: 1,
            noticeBox: 'CUSTOMER NOTICE\nThis lift is to be used for emergency purposes only',
            text: '1. What does this notice say?',
            answer: 'C',
            textOptions: [
              { key: 'A', text: 'Customers are never allowed to use this lift.' },
              { key: 'B', text: 'Only staff can use this lift for emergency reasons.' },
              { key: 'C', text: 'You may use this lift if there is an emergency.' },
            ],
          },
          {
            id: 'R1_Q2',
            number: 2,
            noticeBox:
              "To Sarah\nI saw that English book you wanted in the library, so I borrowed it for you.\nI'm not going to be in our lesson this afternoon, so I've given it to John.\nLily",
            text: "2. What does Lily's message mean?",
            answer: 'B',
            textOptions: [
              { key: 'A', text: "This afternoon English lesson's cancelled." },
              { key: 'B', text: 'John is going to give Sarah a book today.' },
              { key: 'C', text: 'Lily needs the English book this afternoon.' },
            ],
          },
          {
            id: 'R1_Q3',
            number: 3,
            noticeBox:
              "Sorry, I can't make it to band practice until 7. Go ahead and start without me.\nSam",
            text: '3. What is Sam telling the band?',
            answer: 'C',
            textOptions: [
              { key: 'A', text: 'Band practice is going to start later than planned.' },
              { key: 'B', text: 'Sam wants to change the time of band practice.' },
              { key: 'C', text: 'Sam is going to be late for band practice.' },
            ],
          },
          {
            id: 'R1_Q4',
            number: 4,
            noticeBox: 'ATTENTION CYCLISTS\nPlease step off your bikes\nUse the pedestrian crossing',
            text: '4. What must cyclists do?',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'Pedestrians should be careful of bicycles.' },
              { key: 'B', text: 'Cyclists must cross the road on foot.' },
              { key: 'C', text: 'Cyclists should put their bikes at the pedestrian crossing.' },
            ],
          },
          {
            id: 'R1_Q5',
            number: 5,
            noticeBox: 'Bag containing wallet and photos found in shop\nCall the manager on: 0321 0110',
            text: '5. What does this notice tell you?',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'The manager wants to know who found the bag in the shop.' },
              { key: 'B', text: 'Someone has left a bag with a wallet and some photos in a shop.' },
              { key: 'C', text: 'The owner of a lost bag has left their contact number in a shop.' },
            ],
          },
        ],
      },
      2: {
        title: 'READING PART 2 (Questions 6 - 10)',
        instruction:
          'Read the text below. For each question, mark the correct letter A, B, C or D on your answer sheet.',
        passage: `How do you feel about nature? After spending hours indoors, do you often like going outside for a walk? Or if you work for hours at your office desk, do you feel better when you take a break and visit your local park? Most people think that nature is good for us; it is good for our bodies and good for our brains. However, humans are spending more time inside and less time outside. For example, the number of visitors to Canada's national parks is getting lower every year. And in countries such as the USA, only 10% of teenagers spend time outside every day. Many doctors feel that this is a problem in the twenty-first century, and that is making our physical health worse.

As a result, some doctors are studying the connection between nature and health: one example of this is the work of Dr Matilda van den Bosch in Sweden. The doctor gave people a maths test. During their test, their heart rate was faster. After the test, one group of people sat in a 3D-virtual-reality room for fifteen minutes with pictures and sounds of nature. Their heart rates were slower than people in the other group. The virtual contact with nature helped them feel more relaxed. Another good example of how nature is good for health comes from Canada. In Toronto, researchers studied about 31,000 people living in cities. Overall, they found that healthier people lived near parks.

Because of studies like these, some countries and cities want nature to be part of people's everyday life. In Dubai, for example, there are plans for a new shopping mall with a large garden so shoppers can relax outside with trees, plants and water. In some countries, such as Switzerland, "forest schools" are popular, schoolchildren study their subjects in the forests and do lots of exercise outside. And South Korea is another good example: it has new forests near its cities and around 13 million people visit these forests every year. So, after building cities so long, it's now time to start rebuilding nature.`,
        questions: [
          {
            id: 'R2_Q6',
            number: 6,
            text: '6. What is the best title for the article?',
            answer: 'A',
            textOptions: [
              { key: 'A', text: 'Making nature part of city life.' },
              { key: 'B', text: 'Nature is good for you.' },
              { key: 'C', text: 'How much time we spend outdoors.' },
              { key: 'D', text: 'Studies by doctors.' },
            ],
          },
          {
            id: 'R2_Q7',
            number: 7,
            text: '7. What is the main change in how people spend their time?',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'People are going to more national parks now.' },
              { key: 'B', text: 'People are spending less time outdoors.' },
              { key: 'C', text: 'People are spending less time with their family.' },
              { key: 'D', text: 'People are spending more time using social media.' },
            ],
          },
          {
            id: 'R2_Q8',
            number: 8,
            text: '8. As for some doctors, what is the connection between health and nature?',
            answer: 'A',
            textOptions: [
              { key: 'A', text: 'Nature makes people more relaxed and healthier.' },
              { key: 'B', text: "Nature is bad for people's health." },
              { key: 'C', text: "Nature makes people's heart rate faster." },
              { key: 'D', text: 'Nature helps people more concentrated.' },
            ],
          },
          {
            id: 'R2_Q9',
            number: 9,
            text: '9. In Toronto, where did healthier people live?',
            answer: 'A',
            textOptions: [
              { key: 'A', text: 'Near parks.' },
              { key: 'B', text: 'Near gardens.' },
              { key: 'C', text: 'In communities with many trees.' },
              { key: 'D', text: 'In cities.' },
            ],
          },
          {
            id: 'R2_Q10',
            number: 10,
            text: '10. What are they going to build in Dubai?',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'New forests for people to relax in.' },
              { key: 'B', text: 'A new shopping centre with lots of trees and plants outside.' },
              { key: 'C', text: 'A forest school for children.' },
              { key: 'D', text: 'A new shopping centre with an outdoor gym.' },
            ],
          },
        ],
      },
      3: {
        title: 'READING PART 3 (Questions 11 - 20)',
        instruction:
          'Read the text below, choose the correct word for each space. For each question, mark the correct letter A, B, C or D on your answer sheet.',
        passageTitle: 'SAVED BY DOLPHIN',
        passage: `I've always loved the sea, and I started surfing when I was five years old. I live near the beach in California, (11)......... I try to get out on the waves every day.

Two months ago, I went surfing alone. It was a warm, windy day with some good waves. I was resting on my board and watching a group of bottlenose dolphins playing in the surf a short distance away, when suddenly a great white shark (12)......... It was huge, but it moved so fast that I didn't see it coming.

The shark tried to bite me, but it couldn't get its teeth around me and the board. It tore a big chunk out of the board, (13)...... I wasn't hurt that time. Then the shark came at me again. This time, it bit my leg and pulled me (14)..... my surfboard. I stayed calm even though I knew the next bite was probably seconds away. But the next bite never came. I looked up and saw the bottlenose dolphins swimming around me. (15)........ formed a circle around me and my surfboard, so the shark couldn't get near me. I was amazed. It was like something out of a film.

I knew a lot of stories about dolphins helping humans, but I never really believed them (16)..... it happened to me. Dolphins are very intelligent and they knew what to do to help me stay safe. They stayed close to me until I (17)..... to get back on my board and catch a wave back to the shore, where I collapsed with relief. Someone who was at the beach called an ambulance, and I was (18)...... to hospital.

Six weeks (19)......... I was back on my surfboard. I won't give up my favourite activity. I'm not angry with the shark. I know I was in his home. And he was protecting (20)......... I'll always be grateful to the dolphins. They saved my life.`,
        questions: [
          {
            id: 'R3_Q11',
            number: 11,
            text: '11.',
            answer: 'D',
            textOptions: [
              { key: 'A', text: 'though' },
              { key: 'B', text: 'even' },
              { key: 'C', text: 'because' },
              { key: 'D', text: 'so' },
            ],
          },
          {
            id: 'R3_Q12',
            number: 12,
            text: '12.',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'was appearing' },
              { key: 'B', text: 'appeared' },
              { key: 'C', text: 'happened' },
              { key: 'D', text: 'was happening' },
            ],
          },
          {
            id: 'R3_Q13',
            number: 13,
            text: '13.',
            answer: 'D',
            textOptions: [
              { key: 'A', text: 'as' },
              { key: 'B', text: 'however' },
              { key: 'C', text: 'for' },
              { key: 'D', text: 'but' },
            ],
          },
          {
            id: 'R3_Q14',
            number: 14,
            text: '14.',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'over' },
              { key: 'B', text: 'off' },
              { key: 'C', text: 'along' },
              { key: 'D', text: 'down' },
            ],
          },
          {
            id: 'R3_Q15',
            number: 15,
            text: '15.',
            answer: 'A',
            textOptions: [
              { key: 'A', text: 'They' },
              { key: 'B', text: 'It' },
              { key: 'C', text: 'We' },
              { key: 'D', text: 'Them' },
            ],
          },
          {
            id: 'R3_Q16',
            number: 16,
            text: '16.',
            answer: 'A',
            textOptions: [
              { key: 'A', text: 'until' },
              { key: 'B', text: 'since' },
              { key: 'C', text: 'when' },
              { key: 'D', text: 'for' },
            ],
          },
          {
            id: 'R3_Q17',
            number: 17,
            text: '17.',
            answer: 'D',
            textOptions: [
              { key: 'A', text: 'succeeded' },
              { key: 'B', text: 'could' },
              { key: 'C', text: 'went' },
              { key: 'D', text: 'managed' },
            ],
          },
          {
            id: 'R3_Q18',
            number: 18,
            text: '18.',
            answer: 'D',
            textOptions: [
              { key: 'A', text: 'took' },
              { key: 'B', text: 'drove' },
              { key: 'C', text: 'drive' },
              { key: 'D', text: 'taken' },
            ],
          },
          {
            id: 'R3_Q19',
            number: 19,
            text: '19.',
            answer: 'A',
            textOptions: [
              { key: 'A', text: 'later' },
              { key: 'B', text: 'before' },
              { key: 'C', text: 'then' },
              { key: 'D', text: 'after' },
            ],
          },
          {
            id: 'R3_Q20',
            number: 20,
            text: '20.',
            answer: 'D',
            textOptions: [
              { key: 'A', text: 'them' },
              { key: 'B', text: 'him' },
              { key: 'C', text: 'me' },
              { key: 'D', text: 'it' },
            ],
          },
        ],
      },
    },
  },
  writing: {
    durationSec: 30 * 60,
    parts: {
      1: {
        title: 'WRITING PART 1 (Questions 1 - 5)',
        instruction:
          'Rewrite the following sentences using the cue words so that the second sentence has the same meaning with the first one.',
        items: [
          {
            id: 'W1_Q1',
            number: 1,
            first: '1. Travelling by cars is safer than travelling by motorbike',
            prefix: 'Travelling by motorbike is',
            suffix: 'travelling by cars',
            sample: 'not as safe as',
          },
          {
            id: 'W1_Q2',
            number: 2,
            first: '2. I started learning English when I was in Grade 3',
            prefix: 'I have',
            suffix: 'Grade 3',
            sample: 'learnt English since I was in',
          },
          {
            id: 'W1_Q3',
            number: 3,
            first: '3. They have a daughter. She is a doctor',
            prefix: 'They have',
            suffix: 'doctor',
            sample: 'a daughter who is a',
          },
          {
            id: 'W1_Q4',
            number: 4,
            first: '4. People use public transport a lot in my country',
            prefix: 'Public transport',
            suffix: 'in my country',
            sample: 'is used a lot',
          },
          {
            id: 'W1_Q5',
            number: 5,
            first: "5. Don't sit outside in the sun for a long time, or you will get sunburnt.",
            prefix: 'If you',
            suffix: 'you will get sunburnt.',
            sample: 'sit outside in the sun for a long time,',
          },
        ],
      },
      2: {
        title: 'WRITING PART 2 (Short Note / Email: 35 - 45 words)',
        instruction: 'Write 35-45 words on your answer sheet.',
        promptTitle:
          'You were not able to meet your friend yesterday to go on a picnic together. In your note/email, you should:',
        promptBullets: [
          'Apologise for not meeting your friend.',
          'Explain why you could not meet your friend.',
          'Suggest when to meet next.',
        ],
        minWords: 35,
        maxWords: 45,
      },
    },
  },
  speaking: {
    durationSec: 15 * 60,
    part1: {
      title: "Part 1: Social Interaction (2')",
      recordLimitSec: 120,
      questions: [
        '1. Where do you live?',
        '2. How long have you lived there?',
        '3. What do you often do in your free time?',
        '4. Have you got any plans for the next weekend?',
      ],
    },
    part2: {
      title: "Part 2: Topic Discussion / Long Turn (5')",
      prepLimitSec: 60,
      recordLimitSec: 240,
      topic: 'Describe a memorable trip or holiday you have taken recently.',
      prompts: [
        'Where you went and who you travelled with',
        'What activities you did during the trip',
        'Why this trip was special and memorable to you',
      ],
    },
  },
};

const SKILL_ORDER = ['listening', 'reading', 'writing', 'speaking'];
const SKILL_PARTS_COUNT = { listening: 3, reading: 3, writing: 2, speaking: 1 };

function countWords(text) {
  const cleaned = (text || '').trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export default function FobiB1ExamPage() {
  const [accounts, setAccounts] = useState(INITIAL_ACCOUNTS);
  const [teacherPass, setTeacherPass] = useState(TEACHER_ADMIN.defaultPassword);
  const [currentUser, setCurrentUser] = useState(null);
  const [isTeacher, setIsTeacher] = useState(false);

  const [examNumber, setExamNumber] = useState('01');
  const [usernameInput, setUsernameInput] = useState('HN0509190001');
  const [passwordInput, setPasswordInput] = useState('592247');
  const [loginError, setLoginError] = useState('');
  const [showChangePass, setShowChangePass] = useState(false);
  const [cpUser, setCpUser] = useState('');
  const [cpOldPass, setCpOldPass] = useState('');
  const [cpNewPass, setCpNewPass] = useState('');
  const [cpMsg, setCpMsg] = useState('');

  const [screen, setScreen] = useState('login');

  const videoRef = useRef(null);
  const [webcamStream, setWebcamStream] = useState(null);
  const [camStatusNote, setCamStatusNote] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('https://placehold.co/160x160/1e293b/e2e8f0?text=HY20001');
  const [speakerPlaying, setSpeakerPlaying] = useState(false);
  const [speakerProgress, setSpeakerProgress] = useState(0);
  const [speakerSec, setSpeakerSec] = useState(0);

  const pretestRecorderRef = useRef(null);
  const pretestChunksRef = useRef([]);
  const [pretestRecording, setPretestRecording] = useState(false);
  const [pretestAudioUrl, setPretestAudioUrl] = useState(null);
  const [pretestSec, setPretestSec] = useState(0);
  const [micMeter, setMicMeter] = useState(0);
  const [micStatusNote, setMicStatusNote] = useState('');

  const [currentSkill, setCurrentSkill] = useState('listening');
  const [currentPart, setCurrentPart] = useState(1);
  const [lockedSkills, setLockedSkills] = useState({});
  const [skillRemainingSec, setSkillRemainingSec] = useState({
    listening: 25 * 60,
    reading: 45 * 60,
    writing: 30 * 60,
    speaking: 15 * 60,
  });

  const [answers, setAnswers] = useState({});
  const [listeningAudioState, setListeningAudioState] = useState({
    1: { status: 'idle', progress: 0, sec: 0 },
    2: { status: 'idle', progress: 0, sec: 0 },
    3: { status: 'idle', progress: 0, sec: 0 },
  });

  const [speakingPhase, setSpeakingPhase] = useState('notice');
  const [speakingPhaseSec, setSpeakingPhaseSec] = useState(60);
  const [p1WaitSec, setP1WaitSec] = useState(10);
  const [speakingRecordings, setSpeakingRecordings] = useState({
    part1Url: null,
    part1Duration: 0,
    part2Url: null,
    part2Duration: 0,
  });
  const activeMediaStreamRef = useRef(null);
  const activeMediaRecorderRef = useRef(null);
  const recordedChunksRef = useRef([]);
  const audioCtxRef = useRef(null);
  const [waveBars, setWaveBars] = useState(Array(42).fill(18));

  const [showSaveToast, setShowSaveToast] = useState(false);
  const [modalConfig, setModalConfig] = useState(null);

  const [violations, setViolations] = useState(0);
  const [cheatWarning, setCheatWarning] = useState('');

  const [isGrading, setIsGrading] = useState(false);
  const [resultData, setResultData] = useState(null);
  const [submissionLogs, setSubmissionLogs] = useState([]);

  useEffect(() => {
    try {
      const savedAcc = localStorage.getItem('fobi_b1_accounts');
      const savedTPass = localStorage.getItem('fobi_b1_teacher_pass');
      const savedLogs = localStorage.getItem('fobi_b1_logs');
      if (savedAcc) setAccounts(JSON.parse(savedAcc));
      if (savedTPass) setTeacherPass(savedTPass);
      if (savedLogs) setSubmissionLogs(JSON.parse(savedLogs));
    } catch (e) {}
  }, []);

  useEffect(() => {
    if (screen !== 'pretest') return;
    let mounted = true;
    let localStream = null;

    (async () => {
      if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
        if (mounted) {
          setCamStatusNote('Trình duyệt chưa cấp quyền camera — có thể dùng ảnh mặc định hoặc chụp mô phỏng.');
          setMicStatusNote('Trình duyệt chưa cấp quyền micro — vẫn có thể bấm Thu âm để kiểm tra.');
        }
        return;
      }
      try {
        localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        if (!mounted) {
          localStream.getTracks().forEach((t) => t.stop());
          return;
        }
        setWebcamStream(localStream);
        setCamStatusNote('Camera đã kết nối.');
        setMicStatusNote('Micro đã kết nối.');
        if (videoRef.current) {
          videoRef.current.srcObject = localStream;
        }
      } catch (err) {
        if (mounted) {
          setCamStatusNote('Chưa bật được camera thật (kiểm tra quyền Camera trên trình duyệt).');
          setMicStatusNote('Chưa bật được micro thật (kiểm tra quyền Micro trên trình duyệt).');
        }
      }
    })();

    return () => {
      mounted = false;
      if (localStream) {
        localStream.getTracks().forEach((t) => t.stop());
      }
    };
  }, [screen]);

  useEffect(() => {
    if (videoRef.current && webcamStream) {
      videoRef.current.srcObject = webcamStream;
    }
  }, [webcamStream, screen]);

  useEffect(() => {
    if (!speakerPlaying) return;
    const t = setInterval(() => {
      setSpeakerSec((prev) => {
        const next = prev + 1;
        setSpeakerProgress(Math.min(100, (next / 8) * 100));
        if (next >= 8) {
          setSpeakerPlaying(false);
          setSpeakerProgress(0);
          return 0;
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [speakerPlaying]);

  useEffect(() => {
    if (!pretestRecording) {
      setMicMeter(0);
      return;
    }
    const t = setInterval(() => {
      setPretestSec((s) => s + 1);
      setMicMeter(Math.floor(35 + Math.random() * 60));
    }, 1000);
    return () => clearInterval(t);
  }, [pretestRecording]);

  useEffect(() => {
    if (screen !== 'exam' || isTeacher) return;
    const timer = setInterval(() => {
      setSkillRemainingSec((prev) => {
        const curSec = prev[currentSkill];
        if (curSec > 1) {
          return { ...prev, [currentSkill]: curSec - 1 };
        }
        setLockedSkills((lk) => ({ ...lk, [currentSkill]: true }));
        const idx = SKILL_ORDER.indexOf(currentSkill);
        if (idx < SKILL_ORDER.length - 1) {
          const nextSkill = SKILL_ORDER[idx + 1];
          setCurrentSkill(nextSkill);
          setCurrentPart(1);
          if (nextSkill === 'speaking') {
            setSpeakingPhase('notice');
            setSpeakingPhaseSec(60);
            setP1WaitSec(10);
          }
        } else {
          finishExamAndEvaluate();
        }
        return { ...prev, [currentSkill]: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [screen, isTeacher, currentSkill]);

  useEffect(() => {
    if (screen !== 'exam' || currentSkill !== 'listening') return;
    const st = listeningAudioState[currentPart];
    if (!st || st.status !== 'playing') return;

    const totalSimSec = 30;
    const timer = setInterval(() => {
      setListeningAudioState((prev) => {
        const cur = prev[currentPart];
        if (!cur || cur.status !== 'playing') return prev;
        const nextSec = cur.sec + 1;
        if (nextSec >= totalSimSec) {
          return {
            ...prev,
            [currentPart]: { status: 'finished', progress: 100, sec: totalSimSec },
          };
        }
        return {
          ...prev,
          [currentPart]: {
            status: 'playing',
            progress: Math.min(100, Math.round((nextSec / totalSimSec) * 100)),
            sec: nextSec,
          },
        };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [screen, currentSkill, currentPart, listeningAudioState]);

  useEffect(() => {
    if (screen !== 'exam' || currentSkill !== 'speaking' || speakingPhase !== 'p1_live') return;
    if (p1WaitSec <= 0) return;

    const t = setInterval(() => {
      setP1WaitSec((prev) => {
        if (prev <= 1) {
          startLiveMicRecording(1);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [screen, currentSkill, speakingPhase, p1WaitSec]);

  useEffect(() => {
    if (screen !== 'exam' || currentSkill !== 'speaking') return;
    if (speakingPhase === 'completed') return;

    const timer = setInterval(() => {
      setSpeakingPhaseSec((sec) => {
        if (sec > 1) return sec - 1;
        advanceSpeakingPhase();
        return 0;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [screen, currentSkill, speakingPhase]);

  useEffect(() => {
    if (speakingPhase === 'p2_record' || (speakingPhase === 'p1_live' && p1WaitSec === 0)) {
      const wave = setInterval(() => {
        setWaveBars(Array.from({ length: 42 }, () => Math.floor(14 + Math.random() * 82)));
      }, 150);
      return () => clearInterval(wave);
    }
  }, [speakingPhase, p1WaitSec]);

  useEffect(() => {
    if (screen !== 'exam' || isTeacher) return;
    const onVis = () => {
      if (document.hidden) {
        setViolations((v) => {
          const next = v + 1;
          if (next >= 3) {
            finishExamAndEvaluate();
          } else {
            setCheatWarning(
              `CẢNH BÁO VI PHẠM (${next}/3): Bạn vừa rời khỏi màn hình phòng thi! Vi phạm 3 lần hệ thống sẽ tự động thu bài.`
            );
          }
          return next;
        });
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [screen, isTeacher]);

  const stopAllMedia = () => {
    try {
      window.speechSynthesis?.cancel();
    } catch (e) {}
    try {
      audioCtxRef.current?.close?.();
      audioCtxRef.current = null;
    } catch (e) {}
    if (webcamStream) {
      webcamStream.getTracks().forEach((t) => t.stop());
      setWebcamStream(null);
    }
    if (activeMediaRecorderRef.current && activeMediaRecorderRef.current.state !== 'inactive') {
      try {
        activeMediaRecorderRef.current.stop();
      } catch (e) {}
    }
    if (activeMediaStreamRef.current) {
      activeMediaStreamRef.current.getTracks().forEach((t) => t.stop());
      activeMediaStreamRef.current = null;
    }
  };

  const playFallbackTone = (durationSec = 4) => {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + durationSec);
    } catch (e) {}
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const u = usernameInput.trim();
    const p = passwordInput.trim();

    if (u === TEACHER_ADMIN.username && p === teacherPass) {
      setIsTeacher(true);
      setCurrentUser({ username: u, fullName: TEACHER_ADMIN.fullName, sbd: 'ADMIN' });
      setLoginError('');
      return;
    }

    const found = accounts.find((acc) => acc.username === u && acc.password === p);
    if (found) {
      setIsTeacher(false);
      setCurrentUser(found);
      setAvatarUrl(
        `https://placehold.co/160x160/1e293b/e2e8f0?text=${encodeURIComponent(found.sbd || 'B1')}`
      );
      setLoginError('');
      setScreen('pretest');
    } else {
      setLoginError('Sai tên đăng nhập hoặc mật khẩu. Vui lòng kiểm tra lại.');
    }
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    const u = cpUser.trim();
    if (u === TEACHER_ADMIN.username) {
      if (cpOldPass !== teacherPass) return setCpMsg('Mật khẩu cũ không đúng.');
      if (cpNewPass.length < 4) return setCpMsg('Mật khẩu mới cần ít nhất 4 ký tự.');
      setTeacherPass(cpNewPass);
      localStorage.setItem('fobi_b1_teacher_pass', cpNewPass);
      setCpMsg('Đã đổi mật khẩu Giáo viên thành công!');
      return;
    }
    const idx = accounts.findIndex((a) => a.username === u);
    if (idx === -1) return setCpMsg('Không tìm thấy tên tài khoản này.');
    if (accounts[idx].password !== cpOldPass) return setCpMsg('Mật khẩu cũ không đúng.');
    if (cpNewPass.length < 4) return setCpMsg('Mật khẩu mới cần ít nhất 4 ký tự.');
    const updated = [...accounts];
    updated[idx] = { ...updated[idx], password: cpNewPass };
    setAccounts(updated);
    localStorage.setItem('fobi_b1_accounts', JSON.stringify(updated));
    setCpMsg(`Đã đổi mật khẩu cho tài khoản ${u} thành công!`);
  };

  const toggleWebcamCapture = async () => {
    if (!webcamStream) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setWebcamStream(stream);
        setCamStatusNote('Camera đang bật — bấm LƯU ẢNH để chụp.');
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch (err) {
        setAvatarUrl('https://placehold.co/160x160/0f172a/38bdf8?text=PHOTO+OK');
        setCamStatusNote('Đã cập nhật ảnh dự phòng.');
      }
    } else if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = 160;
      canvas.height = 160;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(videoRef.current, 0, 0, 160, 160);
      setAvatarUrl(canvas.toDataURL('image/png'));
      setCamStatusNote('Đã chụp và lưu ảnh thí sinh.');
    }
  };

  const toggleSpeakerTest = () => {
    if (speakerPlaying) {
      setSpeakerPlaying(false);
      setSpeakerProgress(0);
      setSpeakerSec(0);
      window.speechSynthesis?.cancel();
      return;
    }
    setSpeakerSec(0);
    setSpeakerProgress(0);
    setSpeakerPlaying(true);
    playFallbackTone(2);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(
          'Welcome to FOBI Language Testing System. Your headphones are working properly.'
        );
        utter.lang = 'en-US';
        utter.rate = 0.95;
        window.speechSynthesis.speak(utter);
      } catch (e) {}
    }
  };

  const togglePretestRecord = async () => {
    if (pretestRecording) {
      if (pretestRecorderRef.current && pretestRecorderRef.current.state !== 'inactive') {
        pretestRecorderRef.current.stop();
      }
      setPretestRecording(false);
      return;
    }
    setPretestSec(0);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      pretestChunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) pretestChunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(pretestChunksRef.current, { type: 'audio/webm' });
        setPretestAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      recorder.start();
      pretestRecorderRef.current = recorder;
      setPretestRecording(true);
      setMicStatusNote('Đang thu âm micro...');
    } catch (err) {
      setPretestRecording(true);
      setMicStatusNote('Đang thu thử (chế độ mô phỏng)...');
      setTimeout(() => {
        setPretestRecording(false);
        setPretestAudioUrl('SIMULATED');
        setMicStatusNote('Đã thu xong — nhấn Nghe lại để kiểm tra.');
      }, 3000);
    }
  };

  const playPretestAudio = () => {
    if (!pretestAudioUrl) return;
    if (pretestAudioUrl === 'SIMULATED') {
      playFallbackTone(1.5);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const u = new SpeechSynthesisUtterance('Testing microphone one two three. Audio check complete.');
        u.lang = 'en-US';
        window.speechSynthesis.speak(u);
      }
      return;
    }
    new Audio(pretestAudioUrl).play();
  };

  const startExamSession = () => {
    stopAllMedia();
    setLockedSkills({});
    setSkillRemainingSec({
      listening: 25 * 60,
      reading: 45 * 60,
      writing: 30 * 60,
      speaking: 15 * 60,
    });
    setCurrentSkill('listening');
    setCurrentPart(1);
    setScreen('exam');
  };

  const getPartStats = (skill, part) => {
    if (skill === 'listening') {
      const qs = EXAM_DATA.listening.parts[part].questions;
      const answered = qs.filter((q) => Boolean(answers[q.id])).length;
      return { answered, total: qs.length };
    }
    if (skill === 'reading') {
      const qs = EXAM_DATA.reading.parts[part].questions;
      const answered = qs.filter((q) => Boolean(answers[q.id])).length;
      return { answered, total: qs.length };
    }
    if (skill === 'writing') {
      if (part === 1) {
        const items = EXAM_DATA.writing.parts[1].items;
        const answered = items.filter((it) => (answers[it.id] || '').trim().length > 0).length;
        return { answered, total: items.length };
      }
      const note = (answers['W2_NOTE'] || '').trim();
      return { answered: note.length > 0 ? 1 : 0, total: 1 };
    }
    return { answered: 0, total: 0 };
  };

  const getScopeStats = (skill = currentSkill) => {
    if (skill === 'listening' || skill === 'reading') {
      let total = 0;
      let answered = 0;
      Object.values(EXAM_DATA[skill].parts).forEach((p) => {
        total += p.questions.length;
        answered += p.questions.filter((q) => Boolean(answers[q.id])).length;
      });
      return { answered, total };
    }
    if (skill === 'writing') {
      const p1 = getPartStats('writing', 1);
      const p2 = getPartStats('writing', 2);
      return { answered: p1.answered + p2.answered, total: p1.total + p2.total };
    }
    return { answered: 0, total: 0 };
  };

  const navigateToSkillPart = (targetSkill, targetPart) => {
    if (lockedSkills[targetSkill]) return;
    const curIdx = SKILL_ORDER.indexOf(currentSkill);
    const tgtIdx = SKILL_ORDER.indexOf(targetSkill);
    if (tgtIdx < curIdx) return;

    if (targetSkill === currentSkill) {
      if (currentSkill === 'listening' && targetPart !== currentPart) {
        window.speechSynthesis?.cancel();
      }
      setCurrentPart(targetPart);
      return;
    }

    const st = getScopeStats(currentSkill);
    setModalConfig({
      title:
        st.answered < st.total
          ? 'Bạn chưa trả lời hết câu hỏi của phần thi này'
          : 'Xác nhận chuyển kỹ năng thi',
      fraction: `${st.answered}/${st.total}`,
      question: `Bạn có muốn tiếp tục chuyển sang kỹ năng ${capitalize(targetSkill)} ?`,
      showLockNote: true,
      onConfirm: () => {
        const nextLocked = { ...lockedSkills };
        for (let i = 0; i < tgtIdx; i++) nextLocked[SKILL_ORDER[i]] = true;
        setLockedSkills(nextLocked);
        stopAllMedia();
        setCurrentSkill(targetSkill);
        setCurrentPart(targetPart);
        if (targetSkill === 'speaking') {
          setSpeakingPhase('notice');
          setSpeakingPhaseSec(60);
          setP1WaitSec(10);
        }
        setModalConfig(null);
      },
    });
  };

  const handleNextButtonClick = () => {
    if (currentSkill === 'speaking') return;
    const maxParts = SKILL_PARTS_COUNT[currentSkill];

    if (currentPart < maxParts) {
      const st = getPartStats(currentSkill, currentPart);
      if (st.answered < st.total) {
        setModalConfig({
          title: `Bạn chưa trả lời hết câu hỏi của Part ${currentPart}`,
          fraction: `${st.answered}/${st.total}`,
          question: `Bạn có muốn tiếp tục chuyển sang Part ${currentPart + 1} ?`,
          showLockNote: false,
          onConfirm: () => {
            if (currentSkill === 'listening') window.speechSynthesis?.cancel();
            setCurrentPart(currentPart + 1);
            setModalConfig(null);
          },
        });
      } else {
        if (currentSkill === 'listening') window.speechSynthesis?.cancel();
        setCurrentPart(currentPart + 1);
      }
    } else {
      const nextIdx = SKILL_ORDER.indexOf(currentSkill) + 1;
      if (nextIdx < SKILL_ORDER.length) {
        const nextSkill = SKILL_ORDER[nextIdx];
        const scope = getScopeStats(currentSkill);
        setModalConfig({
          title:
            scope.answered < scope.total
              ? 'Bạn chưa trả lời hết câu hỏi của phần thi này'
              : `Hoàn thành kỹ năng ${capitalize(currentSkill)}`,
          fraction: `${scope.answered}/${scope.total}`,
          question: `Bạn có muốn tiếp tục chuyển sang kỹ năng ${capitalize(nextSkill)} ?`,
          showLockNote: true,
          onConfirm: () => {
            setLockedSkills((prev) => ({ ...prev, [currentSkill]: true }));
            stopAllMedia();
            setCurrentSkill(nextSkill);
            setCurrentPart(1);
            if (nextSkill === 'speaking') {
              setSpeakingPhase('notice');
              setSpeakingPhaseSec(60);
              setP1WaitSec(10);
            }
            setModalConfig(null);
          },
        });
      }
    }
  };

  const handleSavePart = () => {
    setShowSaveToast(true);
    setTimeout(() => setShowSaveToast(false), 2200);
  };

  const playListeningOnce = (partNum) => {
    const st = listeningAudioState[partNum];
    if (!st || st.status !== 'idle') return;

    setListeningAudioState((prev) => ({
      ...prev,
      [partNum]: { status: 'playing', progress: 3, sec: 1 },
    }));

    const transcript = EXAM_DATA.listening.parts[partNum]?.audioTranscript || '';
    playFallbackTone(2.5);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && transcript) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(transcript);
        utter.lang = 'en-GB';
        utter.rate = 0.92;
        window.speechSynthesis.speak(utter);
      } catch (e) {}
    }
  };

  const startLiveMicRecording = async (partIndex) => {
    const startedAt = Date.now();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      activeMediaStreamRef.current = stream;
      recordedChunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) recordedChunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        const dur = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
        setSpeakingRecordings((prev) =>
          partIndex === 1
            ? { ...prev, part1Url: url, part1Duration: dur }
            : { ...prev, part2Url: url, part2Duration: dur }
        );
      };
      recorder.start();
      activeMediaRecorderRef.current = recorder;
    } catch (err) {
      setSpeakingRecordings((prev) =>
        partIndex === 1
          ? { ...prev, part1Duration: prev.part1Duration || 45 }
          : { ...prev, part2Duration: prev.part2Duration || 110 }
      );
    }
  };

  const stopCurrentSpeakingRec = () => {
    if (activeMediaRecorderRef.current && activeMediaRecorderRef.current.state !== 'inactive') {
      try {
        activeMediaRecorderRef.current.stop();
      } catch (e) {}
    }
    if (activeMediaStreamRef.current) {
      activeMediaStreamRef.current.getTracks().forEach((t) => t.stop());
      activeMediaStreamRef.current = null;
    }
  };

  const advanceSpeakingPhase = () => {
    stopCurrentSpeakingRec();
    if (speakingPhase === 'notice') {
      setSpeakingPhase('p1_live');
      setSpeakingPhaseSec(EXAM_DATA.speaking.part1.recordLimitSec);
      setP1WaitSec(10);
    } else if (speakingPhase === 'p1_live') {
      setSpeakingPhase('p1_review');
      setSpeakingPhaseSec(20);
    } else if (speakingPhase === 'p1_review') {
      setSpeakingPhase('p2_prep');
      setSpeakingPhaseSec(EXAM_DATA.speaking.part2.prepLimitSec);
    } else if (speakingPhase === 'p2_prep') {
      setSpeakingPhase('p2_record');
      setSpeakingPhaseSec(EXAM_DATA.speaking.part2.recordLimitSec);
      startLiveMicRecording(2);
    } else if (speakingPhase === 'p2_record') {
      setSpeakingPhase('p2_review');
      setSpeakingPhaseSec(20);
    } else if (speakingPhase === 'p2_review') {
      setSpeakingPhase('completed');
      setSpeakingPhaseSec(0);
    }
  };

  const replaySpeakingBlob = (partIndex) => {
    const url = partIndex === 1 ? speakingRecordings.part1Url : speakingRecordings.part2Url;
    if (url) {
      new Audio(url).play();
    } else {
      playFallbackTone(2);
    }
  };

  const finishExamAndEvaluate = async () => {
    stopAllMedia();
    setScreen('result');
    setIsGrading(true);

    let lCorrect = 0;
    let lTotal = 0;
    const auditLines = [];
    Object.values(EXAM_DATA.listening.parts).forEach((p) => {
      p.questions.forEach((q) => {
        lTotal++;
        const ans = answers[q.id] || '-';
        const ok = ans === q.answer;
        if (ok) lCorrect++;
        auditLines.push(`${q.id}:${ans}${ok ? '(Đ)' : `(S-${q.answer})`}`);
      });
    });

    let rCorrect = 0;
    let rTotal = 0;
    Object.values(EXAM_DATA.reading.parts).forEach((p) => {
      p.questions.forEach((q) => {
        rTotal++;
        const ans = answers[q.id] || '-';
        const ok = ans === q.answer;
        if (ok) rCorrect++;
        auditLines.push(`${q.id}:${ans}${ok ? '(Đ)' : `(S-${q.answer})`}`);
      });
    });

    const listeningScore = ((lCorrect / lTotal) * 10).toFixed(1);
    const readingScore = ((rCorrect / rTotal) * 10).toFixed(1);

    let w1Correct = 0;
    EXAM_DATA.writing.parts[1].items.forEach((it) => {
      const val = (answers[it.id] || '').trim().toLowerCase();
      if (
        val &&
        (val === it.sample.toLowerCase() || val.includes(it.sample.toLowerCase().split(' ')[0]))
      ) {
        w1Correct++;
      }
    });

    const noteText = (answers['W2_NOTE'] || '').trim();
    const noteWords = countWords(noteText);
    const w2Score =
      noteWords >= 35 && noteWords <= 45
        ? 8.5
        : noteWords >= 25 && noteWords <= 55
        ? 6.5
        : noteWords > 0
        ? 4.5
        : 0;
    const writingScore = ((w1Correct / 5) * 4 + w2Score * 0.6).toFixed(1);

    const speakingScore =
      speakingRecordings.part1Duration > 0 || speakingRecordings.part2Duration > 0 ? '7.5' : '5.0';

    let aiWritingSample = '';
    try {
      const res = await fetch('/api/grade-test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: currentUser?.username || 'Candidate',
          sbd: currentUser?.sbd || 'HY20001',
          testTitle: `FOBI KC - B1 TEST 1 (Đề số ${examNumber})`,
          listeningScore10: `${listeningScore} (${lCorrect}/${lTotal})`,
          readingScore10: `${readingScore} (${rCorrect}/${rTotal})`,
          mcqAudit: auditLines.join(', '),
          part1Questions: EXAM_DATA.writing.parts[1].items.map((i) => i.first),
          part1Answers: EXAM_DATA.writing.parts[1].items.map((i) => answers[i.id] || ''),
          part2Prompt: EXAM_DATA.writing.parts[2].promptTitle,
          part2Text: noteText,
        }),
      });
      if (res.ok) {
        const json = await res.json();
        aiWritingSample = json.improvedSample || '';
      }
    } catch (e) {}

    const summary = {
      time: new Date().toLocaleString('vi-VN'),
      student: currentUser?.fullName || currentUser?.username || 'Đồng Trung Chính',
      sbd: currentUser?.sbd || 'HY20001',
      examLabel: `Đề số ${examNumber} (TEST 1)`,
      lCorrect,
      lTotal,
      listeningScore,
      rCorrect,
      rTotal,
      readingScore,
      w1Correct,
      noteWords,
      writingScore,
      speakingScore,
      aiWritingSample,
    };

    setResultData(summary);
    const nextLogs = [summary, ...submissionLogs];
    setSubmissionLogs(nextLogs);
    try {
      localStorage.setItem('fobi_b1_logs', JSON.stringify(nextLogs));
    } catch (e) {}
    setIsGrading(false);
  };

  const formatMMSS = (sec) => {
    const safe = Number.isFinite(sec) && sec > 0 ? Math.floor(sec) : 0;
    const m = String(Math.floor(safe / 60)).padStart(2, '0');
    const s = String(safe % 60).padStart(2, '0');
    return `${m} : ${s}`;
  };

  if (currentUser && isTeacher) {
    return (
      <div className="min-h-screen bg-slate-100 p-6 font-sans">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="bg-slate-900 text-white px-6 py-4 rounded-xl flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold">CỔNG KIỂM SOÁT GIÁO VIÊN — {currentUser.fullName}</h2>
              <p className="text-xs text-slate-400">Quản lý tài khoản thi &amp; Nhật ký làm bài TEST 1</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setCurrentUser(null);
                setIsTeacher(false);
                setScreen('login');
              }}
              className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-4 py-2 rounded-lg cursor-pointer"
            >
              Đăng xuất
            </button>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <h3 className="font-bold text-slate-900 mb-3">1. Nhật ký làm bài trên trình duyệt</h3>
            {submissionLogs.length === 0 ? (
              <p className="text-sm text-slate-500">Chưa có bài nộp nào trên trình duyệt này.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-slate-700">
                      <th className="p-2.5">Thời gian</th>
                      <th className="p-2.5">Thí sinh</th>
                      <th className="p-2.5">Đề</th>
                      <th className="p-2.5">Listening</th>
                      <th className="p-2.5">Reading</th>
                      <th className="p-2.5">Writing</th>
                      <th className="p-2.5">Speaking</th>
                    </tr>
                  </thead>
                  <tbody>
                    {submissionLogs.map((log, i) => (
                      <tr key={i} className="border-b border-slate-200">
                        <td className="p-2.5">{log.time}</td>
                        <td className="p-2.5 font-semibold">{log.student} ({log.sbd})</td>
                        <td className="p-2.5">{log.examLabel}</td>
                        <td className="p-2.5">{log.listeningScore} ({log.lCorrect}/{log.lTotal})</td>
                        <td className="p-2.5">{log.readingScore} ({log.rCorrect}/{log.rTotal})</td>
                        <td className="p-2.5">{log.writingScore}</td>
                        <td className="p-2.5">{log.speakingScore}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <h3 className="font-bold text-slate-900 mb-3">2. Danh sách tài khoản học viên</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
              {accounts.map((acc) => (
                <div key={acc.username} className="border border-slate-200 rounded-lg p-3 bg-slate-50">
                  <div className="font-bold text-sky-800">{acc.username} — {acc.password}</div>
                  <div className="text-slate-600 mt-0.5">SBD: {acc.sbd} ({acc.group || 'Chính thức'})</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!currentUser || screen === 'login') {
    return (
      <section className="min-h-screen w-full bg-gradient-to-br from-[#1d64a6] via-[#3a4f9f] to-[#5b3b8c] flex flex-col justify-between p-6 sm:p-12 text-white font-sans">
        <div className="flex justify-end">
          <div className="bg-white/15 border border-white/25 rounded-lg px-3.5 py-2 flex items-center gap-2 text-xs">
            <span className="text-blue-100">Chế độ luyện tập Vercel:</span>
            <select
              value={examNumber}
              onChange={(e) => setExamNumber(e.target.value)}
              className="bg-slate-900/70 text-amber-300 font-bold px-2 py-1 rounded border border-white/20 outline-none cursor-pointer"
            >
              <option value="01">Đề luyện tập số 01 (TEST 1 Chuẩn)</option>
              <option value="02">Đề luyện tập số 02</option>
              <option value="03">Đề luyện tập số 03</option>
              <option value="04">Đề luyện tập số 04</option>
              <option value="05">Đề luyện tập số 05</option>
            </select>
          </div>
        </div>

        <div className="max-w-4xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10 my-auto">
          <div className="flex flex-col items-center justify-center text-center">
            <svg viewBox="0 0 120 80" className="w-28 h-20 mb-2 drop-shadow">
              <polygon points="60,8 78,24 60,40 42,24" fill="#ffffff" />
              <polygon points="39,28 57,44 39,60 21,44" fill="#ffffff" opacity="0.92" />
              <polygon points="81,28 99,44 81,60 63,44" fill="#ffffff" opacity="0.92" />
            </svg>
            <div className="text-3xl font-light tracking-widest text-white">FOBI</div>
            <div className="text-xl sm:text-2xl font-light text-blue-100 mt-0.5">Language Testing System</div>
          </div>

          <div className="bg-[#2c3e75]/75 p-8 sm:p-10 rounded-md shadow-xl border border-white/10">
            {!showChangePass ? (
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <input
                    type="text"
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    placeholder="Nhập tài khoản"
                    required
                    className="w-full bg-transparent border-b border-blue-200/60 focus:border-emerald-400 py-2.5 text-white placeholder-blue-200/80 text-sm outline-none transition"
                  />
                </div>
                <div>
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Nhập mật khẩu"
                    required
                    className="w-full bg-transparent border-b border-blue-200/60 focus:border-emerald-400 py-2.5 text-white placeholder-blue-200/80 text-sm outline-none transition"
                  />
                </div>

                {loginError && (
                  <div className="bg-rose-600/90 text-white text-xs px-3 py-2 rounded">
                    {loginError}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#10b981] hover:bg-[#059669] text-white font-semibold py-2.5 rounded-full shadow-lg tracking-wide text-sm transition cursor-pointer"
                >
                  ĐĂNG NHẬP
                </button>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setShowChangePass(true);
                      setCpMsg('');
                    }}
                    className="text-xs text-blue-200/85 underline hover:text-white cursor-pointer"
                  >
                    Đổi mật khẩu tài khoản
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleChangePassword} className="space-y-4">
                <div className="text-base font-bold text-white">Đổi mật khẩu tài khoản</div>
                <input
                  type="text"
                  value={cpUser}
                  onChange={(e) => setCpUser(e.target.value)}
                  placeholder="Tên đăng nhập"
                  required
                  className="w-full bg-white/10 border border-white/25 rounded px-3 py-2 text-sm text-white outline-none"
                />
                <input
                  type="password"
                  value={cpOldPass}
                  onChange={(e) => setCpOldPass(e.target.value)}
                  placeholder="Mật khẩu hiện tại"
                  required
                  className="w-full bg-white/10 border border-white/25 rounded px-3 py-2 text-sm text-white outline-none"
                />
                <input
                  type="password"
                  value={cpNewPass}
                  onChange={(e) => setCpNewPass(e.target.value)}
                  placeholder="Mật khẩu mới"
                  required
                  className="w-full bg-white/10 border border-white/25 rounded px-3 py-2 text-sm text-white outline-none"
                />
                {cpMsg && <div className="text-xs text-emerald-300 font-semibold">{cpMsg}</div>}
                <div className="flex gap-2 pt-1">
                  <button
                    type="submit"
                    className="flex-1 bg-[#10b981] hover:bg-[#059669] text-white text-xs font-bold py-2.5 rounded-full cursor-pointer"
                  >
                    Lưu mật khẩu
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowChangePass(false)}
                    className="px-4 py-2.5 rounded-full border border-white/40 text-xs text-white cursor-pointer"
                  >
                    Quay lại
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="max-w-5xl w-full mx-auto border-t border-white/25 pt-3 flex justify-between text-xs text-blue-100/80">
          <span>Copyright FOBI, All rights reserved</span>
          <span>© 2014 - 2026 • Hệ thống Luyện thi B1 NNKC</span>
        </div>
      </section>
    );
  }

  if (screen === 'pretest') {
    const candidateName =
      currentUser.username === 'HN0509190001'
        ? 'Đồng Trung Chính'
        : currentUser.fullName || currentUser.username;

    return (
      <section className="min-h-screen w-full bg-gradient-to-br from-[#1d64a6] via-[#3a4f9f] to-[#5b3b8c] flex flex-col justify-center p-4 sm:p-8 text-white font-sans">
        <div className="max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex flex-col items-center">
                <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-white/50 bg-slate-800 shadow-lg relative">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className={`w-full h-full object-cover ${webcamStream ? 'block' : 'hidden'}`}
                  />
                  {!webcamStream && (
                    <img src={avatarUrl} alt="Ảnh thí sinh" className="w-full h-full object-cover" />
                  )}
                </div>
                <button
                  type="button"
                  onClick={toggleWebcamCapture}
                  className="mt-2.5 bg-[#10b981] hover:bg-[#059669] text-white text-xs font-semibold px-3.5 py-1 rounded shadow cursor-pointer transition"
                >
                  {webcamStream ? 'LƯU ẢNH' : 'BẬT / CHỤP HÌNH'}
                </button>
              </div>

              <div className="text-sm space-y-1.5 text-center sm:text-left">
                <div><span className="text-blue-200">Họ tên:</span> <strong>{candidateName}</strong></div>
                <div><span className="text-blue-200">Giới tính:</span> <strong>Nam</strong></div>
                <div><span className="text-blue-200">Tài khoản:</span> <strong>{currentUser.username}</strong></div>
                <div><span className="text-blue-200">SBD:</span> <strong>{currentUser.sbd || 'HY20001'}</strong></div>
                {camStatusNote && <div className="text-[11px] text-amber-200">{camStatusNote}</div>}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  stopAllMedia();
                  setCurrentUser(null);
                  setScreen('login');
                }}
                className="border border-amber-400 text-amber-300 hover:bg-amber-400/15 text-xs font-semibold px-5 py-2 rounded-full cursor-pointer transition"
              >
                ĐĂNG XUẤT
              </button>
              <button
                type="button"
                onClick={startExamSession}
                className="bg-[#0ea5e9] hover:bg-[#0284c7] text-white text-xs font-semibold px-6 py-2 rounded-full shadow-lg cursor-pointer transition"
              >
                BẮT ĐẦU THI
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white/10 border border-white/15 rounded-lg p-5 sm:p-6 space-y-5 text-xs sm:text-sm">
            <div>
              <h3 className="font-bold underline text-amber-300 mb-2">1. BÀI THI BAO GỒM 4 KỸ NĂNG (CHUẨN TEST 1)</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-blue-50 pl-3">
                <div>• <strong>Listening (25&apos;):</strong> 3 parts - 20 câu</div>
                <div>• <strong>Reading (45&apos;):</strong> 3 parts - 20 câu</div>
                <div>• <strong>Writing (30&apos;):</strong> Part 1 (5 câu) + Part 2 (Note/Email 35-45 từ)</div>
                <div>• <strong>Speaking (15&apos;):</strong> Part 1 (2&apos;) + Part 2 (1&apos; chuẩn bị + 4&apos; nói)</div>
              </div>
            </div>

            <div>
              <h3 className="font-bold underline text-amber-300 mb-2">2. KIỂM TRA TAI NGHE &amp; MICRO</h3>
              <div className="space-y-2.5 pl-2">
                <p><strong>Bước 1:</strong> Đeo tai nghe và nghe một đoạn audio thử nghiệm bên dưới.</p>
                <div className="bg-[#1e2433] rounded px-3 py-2 flex items-center gap-3 max-w-md">
                  <button
                    type="button"
                    onClick={toggleSpeakerTest}
                    className="w-7 h-7 rounded-full bg-white text-slate-900 flex items-center justify-center font-bold text-xs cursor-pointer"
                  >
                    {speakerPlaying ? '■' : '▶'}
                  </button>
                  <div className="flex-1 h-1.5 bg-slate-600 rounded-full overflow-hidden">
                    <div className="h-full bg-sky-400 transition-all duration-200" style={{ width: `${speakerProgress}%` }} />
                  </div>
                  <span className="text-[11px] text-slate-300 font-mono">0:0{speakerSec} / 0:08</span>
                </div>

                <p><strong>Bước 2:</strong> Để mic sát miệng.</p>
                <p><strong>Bước 3:</strong> Nhấp vào nút <strong>&quot;Thu âm&quot;</strong> để thu thử, sau đó nhấn nút <strong>&quot;Nghe lại&quot;</strong> để kiểm tra.</p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="bg-[#1e2433] rounded px-3 py-2 flex items-center gap-3 flex-1 min-w-[220px] max-w-xs">
                    <span className={`w-2.5 h-2.5 rounded-full ${pretestRecording ? 'bg-red-500 animate-ping' : 'bg-slate-500'}`} />
                    <div className="flex-1 h-1.5 bg-slate-600 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-400 transition-all duration-75" style={{ width: `${micMeter}%` }} />
                    </div>
                    <span className="text-[11px] text-slate-300 font-mono">0:{String(pretestSec).padStart(2, '0')}</span>
                  </div>
                  <button
                    type="button"
                    onClick={togglePretestRecord}
                    className="bg-[#f59e0b] hover:bg-[#d97706] text-white font-semibold text-xs px-4 py-2 rounded-full shadow cursor-pointer transition"
                  >
                    {pretestRecording ? 'Dừng thu' : 'Thu âm'}
                  </button>
                  <button
                    type="button"
                    disabled={!pretestAudioUrl || pretestRecording}
                    onClick={playPretestAudio}
                    className="bg-slate-500/60 disabled:cursor-not-allowed enabled:bg-emerald-500 enabled:hover:bg-emerald-600 text-white font-semibold text-xs px-4 py-2 rounded-full shadow cursor-pointer transition"
                  >
                    Nghe lại
                  </button>
                </div>
                {micStatusNote && <p className="text-[11px] text-amber-200">{micStatusNote}</p>}
              </div>
            </div>

            <div>
              <h3 className="font-bold underline text-amber-300 mb-1.5">3. CÁC LƯU Ý KHI LÀM BÀI THI</h3>
              <ul className="space-y-1 text-xs text-blue-100 pl-3 list-disc">
                <li>Khi chuyển sang kỹ năng tiếp theo, bạn sẽ không quay lại làm các phần của kỹ năng trước đó.</li>
                <li>Giữa các Part trong cùng một kỹ năng, bạn có thể chuyển qua lại tự do.</li>
                <li>Phần nghe Audio chỉ được chọn <strong>1 lần duy nhất</strong> cho mỗi Part.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (screen === 'result') {
    return (
      <section className="min-h-screen w-full bg-slate-100 p-4 sm:p-8 font-sans">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-full mb-2">
                HOÀN THÀNH BÀI THI KC - B1 (TEST 1)
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">Phiếu Kết Quả Luyện Tập</h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Thí sinh: <strong className="text-slate-800">{resultData?.student || currentUser?.username}</strong> • Mã đề:{' '}
                <strong className="text-slate-800">{resultData?.examLabel || `Đề số ${examNumber}`}</strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setResultData(null);
                setScreen('login');
              }}
              className="bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold px-4 py-2.5 rounded-lg cursor-pointer transition"
            >
              Làm đề khác
            </button>
          </div>

          {isGrading || !resultData ? (
            <div className="bg-white rounded-xl p-8 text-center text-sm text-slate-600 border border-slate-200">
              Đang tổng hợp điểm bài thi...
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl p-5 border-t-4 border-blue-500 text-blue-700 shadow-2xs">
                <div className="text-xs font-bold text-slate-500 uppercase">Listening (25&apos;)</div>
                <div className="text-3xl font-extrabold mt-2">{resultData.listeningScore} <span className="text-sm font-normal text-slate-400">/ 10</span></div>
                <div className="text-xs text-slate-600 mt-1">Đúng {resultData.lCorrect}/{resultData.lTotal} câu</div>
              </div>
              <div className="bg-white rounded-xl p-5 border-t-4 border-indigo-500 text-indigo-700 shadow-2xs">
                <div className="text-xs font-bold text-slate-500 uppercase">Reading (45&apos;)</div>
                <div className="text-3xl font-extrabold mt-2">{resultData.readingScore} <span className="text-sm font-normal text-slate-400">/ 10</span></div>
                <div className="text-xs text-slate-600 mt-1">Đúng {resultData.rCorrect}/{resultData.rTotal} câu</div>
              </div>
              <div className="bg-white rounded-xl p-5 border-t-4 border-amber-500 text-amber-700 shadow-2xs">
                <div className="text-xs font-bold text-slate-500 uppercase">Writing (30&apos;)</div>
                <div className="text-3xl font-extrabold mt-2">{resultData.writingScore} <span className="text-sm font-normal text-slate-400">/ 10</span></div>
                <div className="text-xs text-slate-600 mt-1">Part 1: {resultData.w1Correct}/5 • Part 2: {resultData.noteWords} từ</div>
              </div>
              <div className="bg-white rounded-xl p-5 border-t-4 border-emerald-500 text-emerald-700 shadow-2xs">
                <div className="text-xs font-bold text-slate-500 uppercase">Speaking (15&apos;)</div>
                <div className="text-3xl font-extrabold mt-2">{resultData.speakingScore} <span className="text-sm font-normal text-slate-400">/ 10</span></div>
                <div className="text-xs text-slate-600 mt-1">Part 1 (2&apos;) &amp; Part 2 (5&apos;)</div>
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  const candidateName =
    currentUser.username === 'HN0509190001'
      ? 'Đồng Trung Chính'
      : currentUser.fullName || currentUser.username;
  const scopeStats = getScopeStats(currentSkill);
  const w1Stats = getPartStats('writing', 1);

  return (
    <section className="h-screen w-full flex flex-col bg-white overflow-hidden font-sans select-none">
      <header className="h-11 bg-[#e5e7eb] border-b border-slate-300 px-3 sm:px-5 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-xs sm:text-sm font-bold text-slate-800 truncate">{candidateName}</span>
          <img
            src={avatarUrl}
            alt="Avatar"
            className="w-7 h-7 rounded-full object-cover border border-slate-400 flex-shrink-0"
          />
          <span className="hidden md:inline-block text-[11px] bg-slate-200 text-slate-700 font-semibold px-2 py-0.5 rounded border border-slate-300">
            Đề số {examNumber} (TEST 1)
          </span>
        </div>

        <div
          style={{ clipPath: 'polygon(0 0, 100% 0, 96% 100%, 4% 100%)' }}
          className="bg-gradient-to-b from-[#4fa3e3] to-[#2d87cc] text-white px-8 sm:px-14 h-9 flex items-center justify-center shadow"
        >
          <span className="text-base sm:text-lg font-extrabold tracking-wider font-mono">
            {formatMMSS(skillRemainingSec[currentSkill])}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {currentSkill === 'speaking' ? (
            <button
              type="button"
              onClick={finishExamAndEvaluate}
              className="bg-[#e66775] hover:bg-[#d65261] text-white font-semibold text-xs px-4 py-1.5 rounded-full cursor-pointer"
            >
              KẾT THÚC BÀI THI
            </button>
          ) : currentSkill === 'writing' && currentPart === 2 ? null : currentSkill === 'writing' &&
            currentPart === 1 ? (
            <>
              <span className="w-5 h-5 rounded-full bg-[#e66775] text-white text-xs font-bold inline-flex items-center justify-center">
                ×
              </span>
              <span className="text-xs sm:text-sm font-bold text-slate-700">
                ĐÃ ĐIỀN: <span className="text-slate-900">{w1Stats.answered}/{w1Stats.total}</span> CÂU
              </span>
            </>
          ) : (
            <>
              <span className="w-5 h-5 rounded-full bg-[#e66775] text-white text-xs font-bold inline-flex items-center justify-center">
                ×
              </span>
              <span className="text-xs sm:text-sm font-bold text-slate-700">
                ĐÃ CHỌN: <span className="text-slate-900">{scopeStats.answered}/{scopeStats.total}</span> CÂU
              </span>
            </>
          )}
        </div>
      </header>

      {cheatWarning && (
        <div className="bg-red-600 text-white text-xs font-bold px-4 py-1.5 text-center">
          {cheatWarning}
        </div>
      )}

      <main className="flex-1 overflow-y-auto bg-[#f8fafc] p-4 sm:p-6">
        {currentSkill === 'listening' && (() => {
          const partData = EXAM_DATA.listening.parts[currentPart];
          const audioSt = listeningAudioState[currentPart];
          const isDisabled = audioSt.status !== 'idle';

          return (
            <div className="max-w-5xl mx-auto bg-white border border-slate-200 rounded shadow-2xs p-4 sm:p-6">
              <div className="text-xs font-extrabold text-blue-800 uppercase tracking-wide mb-1">
                {partData.title}
              </div>
              <p className="text-xs sm:text-sm font-bold text-slate-800 mb-3 leading-relaxed">
                {partData.instruction}
              </p>

              <div className="bg-[#231f20] text-white h-10 px-3 flex items-center gap-3 rounded-xs mb-6">
                <button
                  type="button"
                  disabled={isDisabled}
                  onClick={() => playListeningOnce(currentPart)}
                  className="w-7 h-7 flex items-center justify-center text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer hover:text-sky-400"
                  title="Chỉ được bấm nghe 1 lần duy nhất"
                >
                  ▶
                </button>
                <span className="text-xs font-mono">
                  {audioSt.status === 'finished' ? '01:30' : `00:${String(audioSt.sec).padStart(2, '0')}`}
                </span>
                <div className="flex-1 h-1.5 bg-slate-600 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#e66775] transition-all duration-300"
                    style={{ width: `${audioSt.progress}%` }}
                  />
                </div>
                <span className="hidden sm:inline text-xs text-amber-300">
                  {audioSt.status === 'idle'
                    ? 'Nhấn ▶ để nghe (1 lần)'
                    : audioSt.status === 'playing'
                    ? 'Đang phát...'
                    : 'Đã phát xong'}
                </span>
                <span className="text-xs font-mono">01:30</span>
              </div>

              {currentPart === 3 && (
                <>
                  <div className="bg-amber-50/60 border border-slate-300 rounded-lg p-4 sm:p-5 mb-6 text-sm text-slate-800 space-y-2 leading-relaxed">
                    <div className="text-center font-extrabold text-base text-slate-900 underline mb-3">
                      Training session for new sales assistants
                    </div>
                    {partData.summaryLines?.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {partData.questions.map((q) => {
                      const selected = answers[q.id] || '';
                      return (
                        <div
                          key={q.id}
                          className="p-3.5 border border-slate-200 rounded bg-slate-50/70 flex flex-wrap items-center gap-4"
                        >
                          <span className="font-extrabold text-slate-900 text-sm min-w-[28px]">{q.number}.</span>
                          <div className="flex flex-wrap items-center gap-4">
                            {q.textOptions.map((opt) => (
                              <label
                                key={opt.key}
                                className="flex items-center gap-1.5 cursor-pointer text-sm text-slate-800 hover:text-orange-700"
                              >
                                <input
                                  type="radio"
                                  name={q.id}
                                  value={opt.key}
                                  checked={selected === opt.key}
                                  onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                                  className="w-4 h-4 accent-[#ea580c] cursor-pointer"
                                />
                                <span className="font-bold">{opt.key}.</span>
                                <span>{opt.text}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {currentPart !== 3 &&
                partData.questions.map((q) => {
                  const selected = answers[q.id] || '';
                  if (q.isPicture) {
                    return (
                      <div key={q.id} className="mb-7 pb-5 border-b border-slate-200 last:border-none">
                        <div className="font-bold text-slate-900 text-sm sm:text-base mb-4">
                          {q.number}. {q.text.replace(/^\d+\.\s*/, '')}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
                          {['A', 'B', 'C'].map((key) => {
                            const isPicked = selected === key;
                            return (
                              <div
                                key={key}
                                onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: key }))}
                                className="flex flex-col items-center cursor-pointer group"
                              >
                                <div
                                  className={`w-full max-w-[220px] border-2 ${
                                    isPicked
                                      ? 'border-orange-500 ring-2 ring-orange-200 bg-orange-50/30'
                                      : 'border-slate-300 group-hover:border-slate-400 bg-white'
                                  } rounded p-2 shadow-2xs transition`}
                                >
                                  <PictureChoiceSVG questionId={q.id} optionKey={key} />
                                </div>
                                <div className="mt-2.5 flex items-center gap-2">
                                  <span className="font-bold text-sm text-slate-800">{key}</span>
                                  <input
                                    type="radio"
                                    name={q.id}
                                    value={key}
                                    checked={isPicked}
                                    onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: key }))}
                                    onClick={(e) => e.stopPropagation()}
                                    className="w-4 h-4 accent-[#ea580c] cursor-pointer"
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  }
                  return (
                    <div key={q.id} className="mb-5 pb-4 border-b border-slate-200 last:border-none">
                      <div className="font-bold text-slate-900 text-sm mb-2.5">
                        {q.number}. {q.text.replace(/^\d+\.\s*/, '')}
                      </div>
                      <div className="space-y-2 pl-3">
                        {q.textOptions.map((opt) => (
                          <label
                            key={opt.key}
                            className="flex items-center gap-2.5 cursor-pointer text-sm text-slate-700 hover:text-slate-950"
                          >
                            <input
                              type="radio"
                              name={q.id}
                              value={opt.key}
                              checked={selected === opt.key}
                              onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                              className="w-4 h-4 accent-[#ea580c] cursor-pointer"
                            />
                            <span className="font-bold">{opt.key}.</span>
                            <span>{opt.text}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  );
                })}
            </div>
          );
        })()}

        {currentSkill === 'reading' && (() => {
          const partData = EXAM_DATA.reading.parts[currentPart];
          return (
            <div className="max-w-5xl mx-auto bg-white border border-slate-200 rounded shadow-2xs p-4 sm:p-6">
              <h2 className="text-base font-bold text-blue-800 mb-1">{partData.title}</h2>
              <p className="text-xs sm:text-sm text-slate-600 mb-4">{partData.instruction}</p>

              {partData.passage && (
                <div className="bg-slate-50 border border-slate-300 rounded p-4 sm:p-5 text-sm text-slate-800 leading-relaxed mb-6 space-y-3">
                  {partData.passageTitle && (
                    <div className="text-center font-extrabold text-base text-slate-950 uppercase tracking-wide">
                      {partData.passageTitle}
                    </div>
                  )}
                  <div className="whitespace-pre-line">{partData.passage}</div>
                </div>
              )}

              {currentPart === 3 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {partData.questions.map((q) => {
                    const selected = answers[q.id] || '';
                    return (
                      <div key={q.id} className="p-3.5 border border-slate-200 rounded bg-slate-50/70">
                        <div className="font-bold text-slate-900 text-sm mb-2">Question {q.number}.</div>
                        <div className="grid grid-cols-2 gap-2 pl-2">
                          {q.textOptions.map((opt) => (
                            <label
                              key={opt.key}
                              className="flex items-center gap-2 cursor-pointer text-sm text-slate-800 hover:text-orange-700"
                            >
                              <input
                                type="radio"
                                name={q.id}
                                value={opt.key}
                                checked={selected === opt.key}
                                onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                                className="w-4 h-4 accent-[#ea580c] cursor-pointer"
                              />
                              <span className="font-bold">{opt.key}.</span>
                              <span>{opt.text}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                partData.questions.map((q) => {
                  const selected = answers[q.id] || '';
                  return (
                    <div key={q.id} className="mb-6 pb-5 border-b border-slate-200 last:border-none">
                      {q.noticeBox && (
                        <div className="max-w-md bg-amber-50/70 border-2 border-slate-700 p-3.5 mb-3 font-mono text-xs sm:text-sm whitespace-pre-line text-slate-900 shadow-2xs">
                          {q.noticeBox}
                        </div>
                      )}
                      <div className="font-bold text-slate-900 text-sm mb-2.5">
                        {q.number}. {q.text.replace(/^\d+\.\s*/, '')}
                      </div>
                      <div className="space-y-2 pl-3">
                        {q.textOptions.map((opt) => (
                          <label
                            key={opt.key}
                            className="flex items-center gap-2.5 cursor-pointer text-sm text-slate-700 hover:text-slate-950"
                          >
                            <input
                              type="radio"
                              name={q.id}
                              value={opt.key}
                              checked={selected === opt.key}
                              onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                              className="w-4 h-4 accent-[#ea580c] cursor-pointer"
                            />
                            <span className="font-bold">{opt.key}.</span>
                            <span>{opt.text}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          );
        })()}

        {currentSkill === 'writing' && currentPart === 1 && (
          <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded shadow-2xs p-4 sm:p-6 space-y-4">
            <h2 className="text-base font-bold text-blue-800">{EXAM_DATA.writing.parts[1].title}</h2>
            <p className="text-xs sm:text-sm text-slate-600">{EXAM_DATA.writing.parts[1].instruction}</p>
            <div className="space-y-3">
              {EXAM_DATA.writing.parts[1].items.map((item) => (
                <div key={item.id} className="p-4 bg-slate-50 border border-slate-200 rounded space-y-2">
                  <div className="text-sm font-semibold text-slate-900">{item.first}</div>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-slate-800">
                    <span>→ {item.prefix}</span>
                    <input
                      type="text"
                      value={answers[item.id] || ''}
                      spellCheck={false}
                      autoCorrect="off"
                      autoCapitalize="off"
                      autoComplete="off"
                      onChange={(e) => setAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))}
                      className="border-b-2 border-slate-400 focus:border-orange-600 bg-white px-2.5 py-1 text-sm font-medium text-slate-900 outline-none flex-1 min-w-[220px] max-w-md select-text"
                    />
                    <span>{item.suffix}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentSkill === 'writing' && currentPart === 2 && (() => {
          const noteVal = answers['W2_NOTE'] || '';
          const wc = countWords(noteVal);
          const inRange = wc >= 35 && wc <= 45;
          return (
            <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded shadow-2xs p-4 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-blue-800">{EXAM_DATA.writing.parts[2].title}</h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{EXAM_DATA.writing.parts[2].instruction}</p>
                </div>

                <span
                  className={`text-xs font-bold px-3.5 py-1.5 rounded-full border shrink-0 ${
                    inRange
                      ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                      : 'bg-amber-100 text-amber-800 border-amber-300'
                  }`}
                >
                  Số từ: {wc} từ (35 - 45 words)
                </span>
              </div>

              <div className="bg-blue-50/70 border-l-4 border-blue-600 p-4 rounded-r text-sm text-slate-800 space-y-2">
                <div className="font-bold text-blue-950">{EXAM_DATA.writing.parts[2].promptTitle}</div>
                <ul className="list-disc pl-5 space-y-1">
                  {EXAM_DATA.writing.parts[2].promptBullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                <div className="text-xs font-bold text-slate-700 pt-1">Write 35-45 words on your answer sheet.</div>
              </div>

              <div>
                <textarea
                  rows={8}
                  value={noteVal}
                  spellCheck={false}
                  autoCorrect="off"
                  autoCapitalize="off"
                  autoComplete="off"
                  onChange={(e) => setAnswers((prev) => ({ ...prev, W2_NOTE: e.target.value }))}
                  className="w-full border border-slate-300 focus:border-blue-600 rounded p-3.5 text-sm text-slate-900 leading-relaxed outline-none select-text"
                />
              </div>
            </div>
          );
        })()}

        {currentSkill === 'speaking' && (
          <div className="max-w-4xl mx-auto h-full flex flex-col justify-center">
            {speakingPhase === 'notice' && (
              <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-2xs">
                <div className="md:col-span-5 flex flex-col items-center text-center border-b md:border-b-0 md:border-r border-slate-200 pb-6 md:pb-0 md:pr-6">
                  <div className="text-5xl mb-3">🎧</div>
                  <div className="font-extrabold text-sm text-slate-800 uppercase">BẠN ĐEO TAI NGHE ĐỂ LÀM BÀI THI NÓI</div>
                  <div className="text-xs text-slate-600 mt-2">BẠN CÓ 60s ĐỂ CHUẨN BỊ VÀ ĐỌC HƯỚNG DẪN BÊN PHẢI</div>
                  <div className="text-4xl font-extrabold text-red-600 mt-4">{speakingPhaseSec}s</div>
                  <button
                    type="button"
                    onClick={advanceSpeakingPhase}
                    className="mt-4 text-xs bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold px-3.5 py-1.5 rounded cursor-pointer"
                  >
                    Bỏ qua chờ »
                  </button>
                </div>

                <div className="md:col-span-7 space-y-3 text-xs sm:text-sm text-slate-800">
                  <h2 className="text-2xl font-normal text-center text-slate-800 mb-4">LƯU Ý</h2>
                  <p>- BẠN ĐANG TRONG KỸ NĂNG NÓI.</p>
                  <p>- PHẦN THI NÓI BAO GỒM <strong>2 PARTS</strong>:</p>
                  <p className="pl-3">• <strong>Part 1 (2 phút):</strong> Trả lời 4 câu hỏi ngắn tương tác xã hội.</p>
                  <p className="pl-3">• <strong>Part 2 (5 phút):</strong> Trình bày chủ đề theo 3 gợi ý (<strong>1 phút chuẩn bị</strong> + <strong>4 phút nói</strong>).</p>
                  <p>- HỆ THỐNG SẼ TỰ ĐỘNG CHUYỂN GIAI ĐOẠN VÀ THU ÂM BÀI NÓI TUẦN TỰ CHO ĐẾN HẾT.</p>
                </div>
              </div>
            )}

            {speakingPhase === 'p1_live' && (
              <div className="bg-white border border-slate-200 rounded shadow-2xs overflow-hidden">
                <div className="bg-[#9e0b3a] text-white px-4 py-2 flex items-center justify-between">
                  <span className="font-bold text-sm sm:text-base">
                    {p1WaitSec > 0
                      ? `CHUẨN BỊ TRẢ LỜI PART 1 — BẮT ĐẦU SAU ${p1WaitSec}s`
                      : 'BÀI NÓI SỐ 1 ĐANG ĐƯỢC THU ÂM TRỰC TIẾP!'}
                  </span>
                  <span className="font-mono text-sm bg-black/30 px-2.5 py-0.5 rounded">
                    Còn lại: <strong>{speakingPhaseSec}s</strong>
                  </span>
                </div>
                <div className="bg-black h-20 w-full flex items-end justify-center gap-1 px-3 py-2">
                  {waveBars.map((h, i) => (
                    <div
                      key={i}
                      className={`w-1.5 rounded-t transition-all duration-150 ${
                        p1WaitSec > 0 ? 'bg-slate-600 h-3' : 'bg-sky-400'
                      }`}
                      style={{ height: p1WaitSec > 0 ? '14%' : `${h}%` }}
                    />
                  ))}
                </div>
                <div className="bg-[#9e0b3a] text-white px-4 py-1.5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={advanceSpeakingPhase}
                      className="bg-[#e66775] hover:bg-[#d65261] text-white text-xs font-bold px-4 py-1 rounded cursor-pointer"
                    >
                      DỪNG THU
                    </button>
                    <span className="text-[11px] italic text-pink-100">
                      (CHỈ BẤM DỪNG THU KHI ĐÃ HOÀN THÀNH BÀI TRẢ LỜI CỦA MÌNH)
                    </span>
                  </div>
                  {p1WaitSec > 0 && (
                    <span className="text-xs font-bold bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded">
                      Chờ: {p1WaitSec}s
                    </span>
                  )}
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="font-bold text-base text-slate-900">{EXAM_DATA.speaking.part1.title}</h3>
                  <div className="space-y-2.5 text-sm sm:text-base text-slate-800 pl-2">
                    {EXAM_DATA.speaking.part1.questions.map((q, idx) => (
                      <div key={idx} className="font-medium">{q}</div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {(speakingPhase === 'p1_review' || speakingPhase === 'p2_review') && (
              <div className="bg-white border border-slate-200 rounded p-6 space-y-4 shadow-2xs">
                <div className="text-sm font-bold text-slate-800">
                  Bạn đang nghe lại bài nói số {speakingPhase === 'p1_review' ? 1 : 2}{' '}
                  <span className="italic font-normal text-slate-600">
                    (Thời gian nghe lại tối đa: <strong className="text-red-600">{speakingPhaseSec}</strong> giây)
                  </span>
                </div>
                <div className="bg-[#ececec] border border-slate-300 h-24 relative flex items-center justify-center">
                  <div className="w-full h-[1px] bg-rose-500" />
                  <div className="h-full w-[1px] bg-blue-800 absolute left-2/3" />
                </div>
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => replaySpeakingBlob(speakingPhase === 'p1_review' ? 1 : 2)}
                    className="bg-[#10b981] hover:bg-[#059669] text-white text-xs font-bold px-5 py-2 rounded cursor-pointer"
                  >
                    NGHE BÀI THU ÂM
                  </button>
                  <button
                    type="button"
                    onClick={advanceSpeakingPhase}
                    className="bg-[#e66775] hover:bg-[#d65261] text-white text-xs font-bold px-6 py-2 rounded cursor-pointer"
                  >
                    THI TIẾP
                  </button>
                </div>
              </div>
            )}

            {speakingPhase === 'p2_prep' && (
              <div className="bg-white border border-slate-200 rounded shadow-2xs overflow-hidden">
                <div className="bg-slate-700 text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-xs sm:text-sm uppercase">
                    CHỨC NĂNG GHI ÂM ĐANG TẮT • THỜI GIAN CHUẨN BỊ (1 PHÚT)
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs bg-amber-500 text-slate-950 font-extrabold px-3 py-0.5 rounded">
                      Chuẩn bị: <strong>{speakingPhaseSec}s</strong>
                    </span>
                    <button
                      type="button"
                      onClick={advanceSpeakingPhase}
                      className="text-xs bg-white/15 hover:bg-white/25 text-white px-2.5 py-1 rounded cursor-pointer"
                    >
                      Bỏ qua chuẩn bị »
                    </button>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="font-bold text-base text-slate-900">{EXAM_DATA.speaking.part2.title}</h3>
                  <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r space-y-2">
                    <div className="text-xs font-bold uppercase text-amber-800">Topic:</div>
                    <div className="text-base font-bold text-slate-900">{EXAM_DATA.speaking.part2.topic}</div>
                    <div className="text-xs font-bold text-slate-700 pt-1">You should say:</div>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-slate-800">
                      {EXAM_DATA.speaking.part2.prompts.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {speakingPhase === 'p2_record' && (
              <div className="bg-white border border-slate-200 rounded shadow-2xs overflow-hidden">
                <div className="bg-[#9e0b3a] text-white px-4 py-2 flex items-center justify-between">
                  <span className="font-bold text-sm sm:text-base">BÀI NÓI SỐ 2 ĐANG ĐƯỢC THU ÂM TRỰC TIẾP! (4 PHÚT)</span>
                  <span className="font-mono text-sm bg-black/30 px-2.5 py-0.5 rounded">
                    Còn lại: <strong>{speakingPhaseSec}s</strong>
                  </span>
                </div>
                <div className="bg-black h-20 w-full flex items-end justify-center gap-1 px-3 py-2">
                  {waveBars.map((h, i) => (
                    <div key={i} className="w-1.5 bg-sky-400 rounded-t transition-all duration-150" style={{ height: `${h}%` }} />
                  ))}
                </div>
                <div className="bg-[#9e0b3a] text-white px-4 py-1.5 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={advanceSpeakingPhase}
                    className="bg-[#e66775] hover:bg-[#d65261] text-white text-xs font-bold px-4 py-1 rounded cursor-pointer"
                  >
                    DỪNG THU
                  </button>
                  <span className="text-[11px] italic text-pink-100">
                    (CHỈ BẤM DỪNG THU KHI ĐÃ HOÀN THÀNH BÀI TRẢ LỜI CỦA MÌNH)
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="font-bold text-base text-slate-900">{EXAM_DATA.speaking.part2.title}</h3>
                  <div className="bg-slate-50 border border-slate-200 p-4 rounded space-y-2">
                    <div className="text-base font-bold text-slate-900">Topic: {EXAM_DATA.speaking.part2.topic}</div>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-slate-800">
                      {EXAM_DATA.speaking.part2.prompts.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {speakingPhase === 'completed' && (
              <div className="bg-white border border-slate-200 rounded-lg p-8 text-center space-y-5">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  CHÚC MỪNG BẠN ĐÃ HOÀN THÀNH BÀI THI CỦA MÌNH.
                </h2>
                <p className="text-base text-slate-800">
                  NHẤN VÀO NÚT{' '}
                  <button
                    type="button"
                    onClick={finishExamAndEvaluate}
                    className="bg-[#e66775] hover:bg-[#d65261] text-white font-semibold text-xs px-4 py-1.5 rounded-full cursor-pointer"
                  >
                    KẾT THÚC BÀI THI
                  </button>{' '}
                  ĐỂ XEM KẾT QUẢ CHẤM ĐIỂM.
                </p>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="h-[54px] bg-[#e5e7eb] border-t border-slate-300 px-2 sm:px-4 flex items-center justify-between gap-2 overflow-x-auto flex-shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 flex-nowrap">
          <div className="inline-flex items-stretch border border-slate-500 bg-white h-9 rounded-xs overflow-hidden flex-shrink-0">
            <div
              className={`min-w-[68px] px-2 flex flex-col items-center justify-center text-[11px] leading-tight text-white ${
                lockedSkills.listening
                  ? 'bg-slate-400 opacity-75'
                  : currentSkill === 'listening'
                  ? 'bg-[#2f3363]'
                  : 'bg-[#7c7f99]'
              }`}
            >
              <span className="font-bold">Listening</span>
              <span className="text-[10px]">25&apos;</span>
            </div>
            {[1, 2, 3].map((p) => {
              const active = currentSkill === 'listening' && currentPart === p;
              return (
                <button
                  key={p}
                  type="button"
                  disabled={!!lockedSkills.listening}
                  onClick={() => navigateToSkillPart('listening', p)}
                  className={`px-2.5 text-xs border-l border-slate-400 cursor-pointer disabled:cursor-not-allowed ${
                    active ? 'bg-[#e65100] text-white font-bold' : 'bg-gray-50 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Part {p}
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-stretch border border-slate-500 bg-white h-9 rounded-xs overflow-hidden flex-shrink-0">
            <div
              className={`min-w-[68px] px-2 flex flex-col items-center justify-center text-[11px] leading-tight text-white ${
                lockedSkills.reading
                  ? 'bg-slate-400 opacity-75'
                  : currentSkill === 'reading'
                  ? 'bg-[#2f3363]'
                  : 'bg-[#7c7f99]'
              }`}
            >
              <span className="font-bold">Reading</span>
              <span className="text-[10px]">45&apos;</span>
            </div>
            {[1, 2, 3].map((p) => {
              const active = currentSkill === 'reading' && currentPart === p;
              return (
                <button
                  key={p}
                  type="button"
                  disabled={!!lockedSkills.reading}
                  onClick={() => navigateToSkillPart('reading', p)}
                  className={`px-2.5 text-xs border-l border-slate-400 cursor-pointer disabled:cursor-not-allowed ${
                    active ? 'bg-[#e65100] text-white font-bold' : 'bg-gray-50 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Part {p}
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-stretch border border-slate-500 bg-white h-9 rounded-xs overflow-hidden flex-shrink-0">
            <div
              className={`min-w-[68px] px-2 flex flex-col items-center justify-center text-[11px] leading-tight text-white ${
                lockedSkills.writing
                  ? 'bg-slate-400 opacity-75'
                  : currentSkill === 'writing'
                  ? 'bg-[#2f3363]'
                  : 'bg-[#7c7f99]'
              }`}
            >
              <span className="font-bold">Writing</span>
              <span className="text-[10px]">30&apos;</span>
            </div>
            {[1, 2].map((p) => {
              const active = currentSkill === 'writing' && currentPart === p;
              return (
                <button
                  key={p}
                  type="button"
                  disabled={!!lockedSkills.writing}
                  onClick={() => navigateToSkillPart('writing', p)}
                  className={`px-2.5 text-xs border-l border-slate-400 cursor-pointer disabled:cursor-not-allowed ${
                    active ? 'bg-[#e65100] text-white font-bold' : 'bg-gray-50 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Part {p}
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-stretch border border-slate-500 bg-white h-9 rounded-xs overflow-hidden flex-shrink-0">
            <div
              className={`min-w-[68px] px-2 flex flex-col items-center justify-center text-[11px] leading-tight text-white ${
                lockedSkills.speaking
                  ? 'bg-slate-400 opacity-75'
                  : currentSkill === 'speaking'
                  ? 'bg-[#2f3363]'
                  : 'bg-[#7c7f99]'
              }`}
            >
              <span className="font-bold">Speaking</span>
              <span className="text-[10px]">15&apos;</span>
            </div>
            <button
              type="button"
              disabled={!!lockedSkills.speaking}
              onClick={() => navigateToSkillPart('speaking', 1)}
              className={`px-2.5 text-xs border-l border-slate-400 cursor-pointer disabled:cursor-not-allowed ${
                currentSkill === 'speaking'
                  ? 'bg-[#e65100] text-white font-bold'
                  : 'bg-gray-50 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Speaking
            </button>
          </div>

          {currentSkill !== 'speaking' && (
            <button
              type="button"
              onClick={handleNextButtonClick}
              title="Chuyển sang phần tiếp theo"
              className="w-8 h-8 rounded-full bg-[#22b8cf] border-2 border-[#1d4ed8] text-white inline-flex items-center justify-center cursor-pointer flex-shrink-0 hover:scale-105 transition"
            >
              ›
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {currentSkill !== 'speaking' && (
            <button
              type="button"
              onClick={handleSavePart}
              className="bg-[#e66775] hover:bg-[#d65261] text-white font-semibold text-xs px-4 py-1.5 rounded-full cursor-pointer shadow"
            >
              LƯU BÀI
            </button>
          )}
        </div>
      </footer>

      {showSaveToast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50">
          <div className="bg-[#43a047] text-white px-6 py-2.5 rounded shadow-lg flex items-center gap-2.5 text-sm font-semibold">
            <span className="text-lg leading-none">✔</span>
            <span>phần thi đã được lưu!</span>
          </div>
        </div>
      )}

      {modalConfig && (
        <div className="fixed inset-0 bg-black/45 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-6 text-center space-y-4 border border-slate-200">
            <h3 className="text-base font-bold text-[#e66775]">{modalConfig.title}</h3>
            <div className="text-3xl font-extrabold text-[#e66775]">{modalConfig.fraction}</div>
            <p className="text-base font-bold text-slate-900">{modalConfig.question}</p>
            {modalConfig.showLockNote && (
              <p className="text-xs italic text-red-600 font-medium">
                Lưu ý: sau khi chuyển sang kỹ năng tiếp theo, bạn sẽ không được điều chỉnh kỹ năng trước đó nữa.
              </p>
            )}
            <div className="pt-2 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={modalConfig.onConfirm}
                className="bg-[#e66775] hover:bg-[#d65261] text-white text-xs font-bold px-6 py-2 rounded-full cursor-pointer"
              >
                Đồng ý
              </button>
              <button
                type="button"
                onClick={() => setModalConfig(null)}
                className="bg-[#22b8cf] hover:bg-[#15aabf] text-white text-xs font-bold px-6 py-2 rounded-full cursor-pointer"
              >
                Ở lại
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

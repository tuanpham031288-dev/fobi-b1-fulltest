'use client';

import React, { useState, useEffect, useRef } from 'react';
import { TEACHER_ADMIN, INITIAL_ACCOUNTS } from '../data/accounts';

function PictureChoiceSVG({ questionId, optionKey }) {
  if (questionId === 'L1_Q1') {
    if (optionKey === 'A') {
      return (
        <svg viewBox="0 0 140 95" className="w-full h-24">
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
        <svg viewBox="0 0 140 95" className="w-full h-24">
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
      <svg viewBox="0 0 140 95" className="w-full h-24">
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
        <svg viewBox="0 0 140 95" className="w-full h-24">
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
        <svg viewBox="0 0 140 95" className="w-full h-24">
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
      <svg viewBox="0 0 140 95" className="w-full h-24">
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
        <svg viewBox="0 0 140 95" className="w-full h-24">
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
        <svg viewBox="0 0 140 95" className="w-full h-24">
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
      <svg viewBox="0 0 140 95" className="w-full h-24">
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
        <svg viewBox="0 0 140 95" className="w-full h-24">
          <rect width="140" height="95" fill="#f1f5f9" />
          <rect x="24" y="18" width="92" height="52" rx="2" fill="#1e293b" stroke="#475569" strokeWidth="2" />
          <line x1="70" y1="70" x2="70" y2="80" stroke="#475569" strokeWidth="4" />
          <line x1="48" y1="80" x2="92" y2="80" stroke="#475569" strokeWidth="3" />
        </svg>
      );
    }
    if (optionKey === 'B') {
      return (
        <svg viewBox="0 0 140 95" className="w-full h-24">
          <rect width="140" height="95" fill="#e2e8f0" />
          <rect x="44" y="18" width="52" height="54" fill="#ffffff" stroke="#64748b" strokeWidth="2" />
          <line x1="70" y1="18" x2="70" y2="72" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="24" y="14" width="24" height="66" fill="#1e293b" />
          <rect x="92" y="14" width="24" height="66" fill="#1e293b" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 140 95" className="w-full h-24">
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
        <svg viewBox="0 0 140 95" className="w-full h-24">
          <rect width="140" height="95" fill="#fef3c7" />
          <circle cx="70" cy="34" r="12" fill="#fed7aa" />
          <path d="M46,80 Q70,50 94,80 Z" fill="#1d4ed8" />
          <text x="70" y="15" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#78350f">POLICE</text>
        </svg>
      );
    }
    if (optionKey === 'B') {
      return (
        <svg viewBox="0 0 140 95" className="w-full h-24">
          <rect width="140" height="95" fill="#dcfce7" />
          <circle cx="70" cy="34" r="12" fill="#fed7aa" />
          <path d="M46,80 Q70,50 94,80 Z" fill="#ffffff" stroke="#94a3b8" />
          <text x="70" y="15" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#166534">DOCTOR</text>
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 140 95" className="w-full h-24">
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
        <svg viewBox="0 0 140 95" className="w-full h-24">
          <rect width="140" height="95" fill="#fff7ed" />
          <polygon points="52,26 88,26 82,76 58,76" fill="#fb923c" stroke="#9a3412" strokeWidth="2" />
          <line x1="76" y1="12" x2="66" y2="54" stroke="#dc2626" strokeWidth="3" />
          <text x="70" y="89" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#9a3412">ORANGE JUICE</text>
        </svg>
      );
    }
    if (optionKey === 'B') {
      return (
        <svg viewBox="0 0 140 95" className="w-full h-24">
          <rect width="140" height="95" fill="#f8fafc" />
          <rect x="50" y="34" width="36" height="36" rx="4" fill="#78350f" stroke="#451a03" strokeWidth="2" />
          <path d="M86,42 Q98,42 98,52 Q98,62 86,62" fill="none" stroke="#451a03" strokeWidth="3" />
          <text x="70" y="88" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#451a03">HOT CHOCOLATE</text>
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 140 95" className="w-full h-24">
        <rect width="140" height="95" fill="#f0f9ff" />
        <rect x="56" y="24" width="28" height="50" rx="6" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
        <text x="70" y="89" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0369a1">WATER</text>
      </svg>
    );
  }

  if (optionKey === 'A') {
    return (
      <svg viewBox="0 0 140 95" className="w-full h-24">
        <rect width="140" height="95" fill="#fdf2f8" />
        <rect x="42" y="20" width="56" height="52" rx="3" fill="#be185d" stroke="#831843" strokeWidth="2" />
        <rect x="48" y="24" width="46" height="44" fill="#fce7f3" />
        <text x="70" y="88" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#831843">BOOK</text>
      </svg>
    );
  }
  if (optionKey === 'B') {
    return (
      <svg viewBox="0 0 140 95" className="w-full h-24">
        <rect width="140" height="95" fill="#f0fdf4" />
        <path d="M35,34 Q70,22 105,34 L98,48 Q70,38 42,48 Z" fill="#16a34a" />
        <rect x="48" y="42" width="14" height="32" fill="#15803d" />
        <rect x="78" y="42" width="14" height="32" fill="#22c55e" />
        <text x="70" y="88" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#166534">SCARF</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 140 95" className="w-full h-24">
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
          { id: 'L1_Q1', text: '1. What does the girl like about her town?', answer: 'B', isPicture: true },
          { id: 'L1_Q2', text: '2. What would the girl like to buy?', answer: 'C', isPicture: true },
          { id: 'L1_Q3', text: '3. What will the weather be like at the weekend?', answer: 'B', isPicture: true },
          { id: 'L1_Q4', text: '4. What did the boy dislike about the hotel room he stayed in?', answer: 'B', isPicture: true },
          { id: 'L1_Q5', text: "5. Who came to talk to the girl's class at school?", answer: 'C', isPicture: true },
          { id: 'L1_Q6', text: '6. Which drink did the boy and girl have during their school trip?', answer: 'A', isPicture: true },
          { id: 'L1_Q7', text: '7. Which birthday present will the girl buy for her sister?', answer: 'C', isPicture: true },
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
            first: '1. Travelling by cars is safer than travelling by motorbike',
            prefix: 'Travelling by motorbike is',
            suffix: 'travelling by cars',
            sample: 'not as safe as',
          },
          {
            id: 'W1_Q2',
            first: '2. I started learning English when I was in Grade 3',
            prefix: 'I have',
            suffix: 'Grade 3',
            sample: 'learnt English since I was in',
          },
          {
            id: 'W1_Q3',
            first: '3. They have a daughter. She is a doctor',
            prefix: 'They have',
            suffix: 'doctor',
            sample: 'a daughter who is a',
          },
          {
            id: 'W1_Q4',
            first: '4. People use public transport a lot in my country',
            prefix: 'Public transport',
            suffix: 'in my country',
            sample: 'is used a lot',
          },
          {
            id: 'W1_Q5',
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
          setCamStatus

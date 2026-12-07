'use client';

import React, { useState, useEffect, useRef } from 'react';

const MEDIA_CONFIG = {
  imageBase: '/images',
  audioBase: '/audio',
  googleSheetWebhookUrl: '',
  customAudioUrls: {
    '01': { 1: '', 2: '', 3: '' },
    '02': { 1: '', 2: '', 3: '' },
    '03': { 1: '', 2: '', 3: '' },
  },
};

const STORAGE_KEY_SUBMISSIONS = 'fobi_b1_exam_submissions_v1';

function getSingleQuestionImageCandidates(examNumber, qNumber) {
  const folder = examNumber === '01' ? MEDIA_CONFIG.imageBase : `/images/test${Number(examNumber)}`;
  const base = folder.replace(/\/+$/, '');
  return [
    `${base}/q${qNumber}.png`,
    `${base}/q${qNumber}.jpg`,
    `${base}/q${qNumber}.webp`,
    `${base}/part1_q${qNumber}.png`,
    `${base}/part1_q${qNumber}.jpg`,
  ];
}

function getAudioCandidates(examNumber, part) {
  const custom = MEDIA_CONFIG.customAudioUrls?.[examNumber]?.[part];
  if (custom && custom.trim()) return [custom.trim()];
  const folder = examNumber === '01' ? MEDIA_CONFIG.audioBase : `/audio/test${Number(examNumber)}`;
  const base = folder.replace(/\/+$/, '');
  return [
    `${base}/${encodeURIComponent(`Part ${part}.mp3`)}`,
    `${base}/Part${part}.mp3`,
    `${base}/part${part}.mp3`,
    `${base}/listening_part${part}.mp3`,
    `${base}/audio_part${part}.mp3`,
    `${base}/${encodeURIComponent(`Part ${part}.wav`)}`,
    `${base}/part${part}.wav`,
    `${base}/part${part}.m4a`,
  ];
}

const TEACHER_ACCOUNT = {
  username: 'admin',
  password: 'admin',
  fullName: 'Thầy Tuấn (Giáo viên FOBI)',
  sbd: 'ADMIN',
  role: 'teacher',
};

const STUDENT_ACCOUNTS = [
  // --- 20 TÀI KHOẢN CHÍNH THỨC ---
  { username: 'HN0509190001', password: '592247', fullName: 'Học viên 01', sbd: 'HY20001', group: 'Chính thức' },
  { username: 'HN0509190002', password: '481920', fullName: 'Học viên 02', sbd: 'HY20002', group: 'Chính thức' },
  { username: 'HN0509190003', password: '739104', fullName: 'Học viên 03', sbd: 'HY20003', group: 'Chính thức' },
  { username: 'HN0509190004', password: '618392', fullName: 'Học viên 04', sbd: 'HY20004', group: 'Chính thức' },
  { username: 'HN0509190005', password: '840215', fullName: 'Học viên 05', sbd: 'HY20005', group: 'Chính thức' },
  { username: 'HN0509190006', password: '295741', fullName: 'Học viên 06', sbd: 'HY20006', group: 'Chính thức' },
  { username: 'HN0509190007', password: '904163', fullName: 'Học viên 07', sbd: 'HY20007', group: 'Chính thức' },
  { username: 'HN0509190008', password: '357829', fullName: 'Học viên 08', sbd: 'HY20008', group: 'Chính thức' },
  { username: 'HN0509190009', password: '162948', fullName: 'Học viên 09', sbd: 'HY20009', group: 'Chính thức' },
  { username: 'HN0509190010', password: '684031', fullName: 'Học viên 10', sbd: 'HY20010', group: 'Chính thức' },
  { username: 'HN0509190011', password: '519472', fullName: 'Học viên 11', sbd: 'HY20011', group: 'Chính thức' },
  { username: 'HN0509190012', password: '827364', fullName: 'Học viên 12', sbd: 'HY20012', group: 'Chính thức' },
  { username: 'HN0509190013', password: '493810', fullName: 'Học viên 13', sbd: 'HY20013', group: 'Chính thức' },
  { username: 'HN0509190014', password: '706259', fullName: 'Học viên 14', sbd: 'HY20014', group: 'Chính thức' },
  { username: 'HN0509190015', password: '931584', fullName: 'Học viên 15', sbd: 'HY20015', group: 'Chính thức' },
  { username: 'HN0509190016', password: '248607', fullName: 'Học viên 16', sbd: 'HY20016', group: 'Chính thức' },
  { username: 'HN0509190017', password: '675193', fullName: 'Học viên 17', sbd: 'HY20017', group: 'Chính thức' },
  { username: 'HN0509190018', password: '814026', fullName: 'Học viên 18', sbd: 'HY20018', group: 'Chính thức' },
  { username: 'HN0509190019', password: '390745', fullName: 'Học viên 19', sbd: 'HY20019', group: 'Chính thức' },
  { username: 'HN0509190020', password: '562819', fullName: 'Học viên 20', sbd: 'HY20020', group: 'Chính thức' },

  // --- 30 TÀI KHOẢN DỰ PHÒNG ---
  { username: 'HN0509190021', password: '147258', fullName: 'Dự phòng 01', sbd: 'HY20021', group: 'Dự phòng' },
  { username: 'HN0509190022', password: '258369', fullName: 'Dự phòng 02', sbd: 'HY20022', group: 'Dự phòng' },
  { username: 'HN0509190023', password: '369147', fullName: 'Dự phòng 03', sbd: 'HY20023', group: 'Dự phòng' },
  { username: 'HN0509190024', password: '741852', fullName: 'Dự phòng 04', sbd: 'HY20024', group: 'Dự phòng' },
  { username: 'HN0509190025', password: '852963', fullName: 'Dự phòng 05', sbd: 'HY20025', group: 'Dự phòng' },
  { username: 'HN0509190026', password: '963741', fullName: 'Dự phòng 06', sbd: 'HY20026', group: 'Dự phòng' },
  { username: 'HN0509190027', password: '159357', fullName: 'Dự phòng 07', sbd: 'HY20027', group: 'Dự phòng' },
  { username: 'HN0509190028', password: '357951', fullName: 'Dự phòng 08', sbd: 'HY20028', group: 'Dự phòng' },
  { username: 'HN0509190029', password: '456789', fullName: 'Dự phòng 09', sbd: 'HY20029', group: 'Dự phòng' },
  { username: 'HN0509190030', password: '987654', fullName: 'Dự phòng 10', sbd: 'HY20030', group: 'Dự phòng' },
  { username: 'HN0509190031', password: '123789', fullName: 'Dự phòng 11', sbd: 'HY20031', group: 'Dự phòng' },
  { username: 'HN0509190032', password: '789123', fullName: 'Dự phòng 12', sbd: 'HY20032', group: 'Dự phòng' },
  { username: 'HN0509190033', password: '246810', fullName: 'Dự phòng 13', sbd: 'HY20033', group: 'Dự phòng' },
  { username: 'HN0509190034', password: '135790', fullName: 'Dự phòng 14', sbd: 'HY20034', group: 'Dự phòng' },
  { username: 'HN0509190035', password: '864209', fullName: 'Dự phòng 15', sbd: 'HY20035', group: 'Dự phòng' },
  { username: 'HN0509190036', password: '975318', fullName: 'Dự phòng 16', sbd: 'HY20036', group: 'Dự phòng' },
  { username: 'HN0509190037', password: '314159', fullName: 'Dự phòng 17', sbd: 'HY20037', group: 'Dự phòng' },
  { username: 'HN0509190038', password: '271828', fullName: 'Dự phòng 18', sbd: 'HY20038', group: 'Dự phòng' },
  { username: 'HN0509190039', password: '161803', fullName: 'Dự phòng 19', sbd: 'HY20039', group: 'Dự phòng' },
  { username: 'HN0509190040', password: '414213', fullName: 'Dự phòng 20', sbd: 'HY20040', group: 'Dự phòng' },
  { username: 'HN0509190041', password: '732050', fullName: 'Dự phòng 21', sbd: 'HY20041', group: 'Dự phòng' },
  { username: 'HN0509190042', password: '236067', fullName: 'Dự phòng 22', sbd: 'HY20042', group: 'Dự phòng' },
  { username: 'HN0509190043', password: '645751', fullName: 'Dự phòng 23', sbd: 'HY20043', group: 'Dự phòng' },
  { username: 'HN0509190044', password: '828427', fullName: 'Dự phòng 24', sbd: 'HY20044', group: 'Dự phòng' },
  { username: 'HN0509190045', password: '192837', fullName: 'Dự phòng 25', sbd: 'HY20045', group: 'Dự phòng' },
  { username: 'HN0509190046', password: '465564', fullName: 'Dự phòng 26', sbd: 'HY20046', group: 'Dự phòng' },
  { username: 'HN0509190047', password: '738291', fullName: 'Dự phòng 27', sbd: 'HY20047', group: 'Dự phòng' },
  { username: 'HN0509190048', password: '918273', fullName: 'Dự phòng 28', sbd: 'HY20048', group: 'Dự phòng' },
  { username: 'HN0509190049', password: '647382', fullName: 'Dự phòng 29', sbd: 'HY20049', group: 'Dự phòng' },
  { username: 'HN0509190050', password: '509182', fullName: 'Dự phòng 30', sbd: 'HY20050', group: 'Dự phòng' },
];

const EXAM_DATA = {
  listening: {
    durationSec: 25 * 60,
    parts: {
      1: {
        title: 'LISTENING PART 1 (Questions 1 - 7)',
        instruction:
          'There are seven questions in this part. For each question, there are three pictures and a short recording. Choose the correct picture A, B or C.',
        script: `1. Which coat did the girl buy?
Girl: I bought a nice coat yesterday.
Boy: That one you tried on the other day? The long one with a nice belt?
Girl: I wasn't sure about the buttons on that one. They were very big and looked a bit strange. The new one's got a belt, but it's not a long coat like the other, and the buttons are much smaller. It has a fur collar, too, to keep my neck warm in the winter.
Boy: Don't worry, it's not real fur. That other coat just had a collar like a jacket.

2. Which musical instrument would the boy prefer to learn?
Girl: I'm thinking of starting drum lessons.
Boy: Really? I thought you wanted to learn the piano like me.
Girl: I do, but I think it'll be too difficult.
Boy: It takes time to become good at any musical instrument. But I found it fairly easy, and now I'm pretty good at it. It's time to have lessons on something else.
Girl: You could come to drum lessons with me!
Boy: My parents wouldn't be pleased if I practised at home though. I think the guitar would make a better option, so I'm going for that.

3. What does the girl miss about her old apartment?
Boy: How's your new apartment?
Girl: Fine, I've got no complaints about my new bedroom. The one I had before was tiny. The view's not so good now though. We're not so high up, and you can only see it through the windows. It was so nice to be able to sit outside with a drink and look down at what was going on in the street below. There was no big fire in the living room at the old place though, so where we are now is much warmer.

4. Which sport does the boy not do anymore?
Boy: Ooh, I'm real tired.
Girl: I'm not surprised if you've had a basketball match today like you usually do on Saturdays.
Boy: I've given that up actually. I joined the table tennis club a few weeks ago, which I love, and I couldn't carry on doing both. I just don't have time.
Girl: That's a shame. You were pretty good.
Boy: Maybe, but don't forget that I'm a member of the school hockey team too, so I have practice and matches with them every week as well. Although I missed the last game due to illness.

5. Who has won the school poetry competition?
Girl: Richard Ellis has won the school poetry competition.
Boy: Who?
Girl: Richard Ellis, you know, in Mrs Greenwood's class.
Boy: Oh, is he the one with short dark hair who always wears a shirt and tie for school, even though he doesn't need to?
Girl: I've never seen him wear anything else. I don't know why he doesn't just wear a sweatshirt and jeans like us. His hair's a bit like mine though, it comes right down to his shoulders.
Boy: I know who you mean, and it's quite light actually.
Girl: That's him.

6. Which programme is on TV next?
Announcer: There's a great evening's entertainment to look forward to. A new series of nature documentaries starts tonight, and the first programme is all about a year in the life of a family of giraffes. That's coming up just after Larry Lane brings us his chat show in a minute or two. His guests tonight include the actor Vincent Malbury, and explorer Katerina Lindstrom. Immediately after the news, there's a concert of classical music to enjoy, brought to you live from the National Theatre.

7. What present is the girl going to buy for her mum's birthday?
Girl: We need to decide what to buy Mum for her birthday.
Boy: I thought you'd got her a necklace.
Girl: I saw a lovely one in the jeweller's, and was going to get that, but then Dad said he'd already bought one for her.
Boy: There's that book she wants that she was telling us about yesterday. One of us could get that, and the other could get her some flowers. She always loves those.
Girl: My dance class is near the bookshop, so it'll be easy for me to call in there.
Boy: Okay.`,
        questions: [
          {
            id: 'L1_Q1',
            number: 1,
            text: 'Which coat did the girl buy?',
            answer: 'B',
            options: ['A', 'B', 'C'],
            explanation:
              'Hình B (Áo khoác ngắn có thắt lưng, cúc nhỏ và cổ lông): Cô gái không mua chiếc áo dáng dài cúc to (A) mà chọn chiếc áo ngắn hơn, có thắt lưng, cúc nhỏ hơn và có cổ lông giữ ấm cổ ("not a long coat like the other, and the buttons are much smaller. It has a fur collar").',
          },
          {
            id: 'L1_Q2',
            number: 2,
            text: 'Which musical instrument would the boy prefer to learn?',
            answer: 'C',
            options: ['A', 'B', 'C'],
            explanation:
              'Hình C (Đàn guitar): Bạn nam đã chơi piano giỏi (A) và từ chối học trống (B) vì bố mẹ không thích tiếng ồn ở nhà, nên chọn học guitar ("I think the guitar would make a better option, so I\'m going for that").',
          },
          {
            id: 'L1_Q3',
            number: 3,
            text: 'What does the girl miss about her old apartment?',
            answer: 'B',
            options: ['A', 'B', 'C'],
            explanation:
              'Hình B (Ban công nhìn xuống phố): Căn hộ mới ấm áp nhờ lò sưởi (A) và phòng ngủ rộng hơn (C), nhưng cô gái nhớ ban công căn hộ cũ nơi có thể ngồi uống nước nhìn xuống đường phố ("sit outside with a drink and look down at what was going on in the street below").',
          },
          {
            id: 'L1_Q4',
            number: 4,
            text: 'Which sport does the boy not do anymore?',
            answer: 'A',
            options: ['A', 'B', 'C'],
            explanation:
              'Hình A (Bóng rổ): Khi bạn nữ hỏi hôm nay có đấu bóng rổ không, bạn nam đáp đã bỏ môn đó ("I\'ve given that up actually") vì mới tham gia CLB bóng bàn (C) và vẫn chơi khúc côn cầu (B).',
          },
          {
            id: 'L1_Q5',
            number: 5,
            text: 'Who has won the school poetry competition?',
            answer: 'A',
            options: ['A', 'B', 'C'],
            explanation:
              'Hình A (Bạn nam tóc dài ngang vai, mặc áo sơ mi và đeo cà vạt): Người thắng giải là Richard Ellis — luôn mặc sơ mi & cà vạt đi học (loại B mặc áo nỉ quần jeans) và có mái tóc dài ngang vai (loại C tóc ngắn).',
          },
          {
            id: 'L1_Q6',
            number: 6,
            text: 'Which programme is on TV next?',
            answer: 'B',
            options: ['A', 'B', 'C'],
            explanation:
              'Hình B (Chương trình trò chuyện - chat show): Phim tài liệu về hươu cao cổ (A) sẽ chiếu ngay sau chương trình trò chuyện của Larry Lane sắp lên sóng trong 1–2 phút tới ("coming up just after Larry Lane brings us his chat show in a minute or two").',
          },
          {
            id: 'L1_Q7',
            number: 7,
            text: "What present is the girl going to buy for her mum's birthday?",
            answer: 'C',
            options: ['A', 'B', 'C'],
            explanation:
              'Hình C (Quyển sách): Bố đã mua vòng cổ (B), bạn nam sẽ mua hoa (A), còn bạn nữ tiện đường đi học nhảy qua hiệu sách nên sẽ mua quyển sách mẹ thích ("My dance class is near the bookshop, so it\'ll be easy for me to call in there").',
          },
        ],
      },
      2: {
        title: 'LISTENING PART 2 (Questions 8 - 13)',
        instruction:
          'You will listen to a news report about two environmental projects. For each question, choose the correct answer.',
        script: `Today we're looking at the world's deserts. Nearly 30% of the world's land is desert. While the ice in cold deserts, such as the Arctic and Antarctica, is melting, hot deserts like the Gobi Desert and the Sahara are actually getting bigger every year. Fortunately, some countries are working hard to stop this. One famous example is the Great Green Wall in China. This huge tree-planting project was started in 1978 in order to stop the Gobi Desert from growing toward the cities of northern China. Today, the forest wall has around 66 billion trees, and by 2050, it is expected to have 100 billion trees. Inspired by China, a similar project is happening around the Sahara Desert. Twenty African countries are working together to build a giant wall of trees across the continent to stop the desert from destroying people's homes and farms. When finished, this green forest belt will be about 15 kilometres wide and an amazing 7,775 kilometres long.`,
        questions: [
          {
            id: 'L2_Q8',
            number: 8,
            text: "What percentage of the Earth's land is desert?",
            answer: 'C',
            textOptions: [
              { key: 'A', text: 'Nearly 33%.' },
              { key: 'B', text: 'Nearly 13%.' },
              { key: 'C', text: 'Nearly 30%.' },
            ],
            explanation: 'Gần 30% diện tích đất liền trên Trái Đất là sa mạc ("Nearly 30% of the world\'s land is desert").',
          },
          {
            id: 'L2_Q9',
            number: 9,
            text: 'Why did the Chinese start planning The Green Wall?',
            answer: 'C',
            textOptions: [
              { key: 'A', text: 'To stop soil erosion in the cities' },
              { key: 'B', text: 'To prevent floods in the cities' },
              { key: 'C', text: 'To stop the desert growing towards the cities' },
            ],
            explanation: 'Ngăn chặn sa mạc Gobi mở rộng tiến về phía các thành phố miền Bắc Trung Quốc ("stop the Gobi Desert from growing toward the cities of northern China").',
          },
          {
            id: 'L2_Q10',
            number: 10,
            text: 'How many trees are there in the wall now?',
            answer: 'B',
            textOptions: [
              { key: 'A', text: '45 billion.' },
              { key: 'B', text: '66 billion.' },
              { key: 'C', text: '100 billion.' },
            ],
            explanation: 'Hiện tại bức tường rừng này có khoảng 66 tỷ cây xanh ("Today, the forest wall has around 66 billion trees"; 100 tỷ là mục tiêu đến năm 2050).',
          },
          {
            id: 'L2_Q11',
            number: 11,
            text: 'How many countries are working together on the wall in Africa?',
            answer: 'C',
            textOptions: [
              { key: 'A', text: '12' },
              { key: 'B', text: '22' },
              { key: 'C', text: '20' },
            ],
            explanation: 'Có 20 quốc gia châu Phi cùng tham gia dự án ("Twenty African countries are working together").',
          },
          {
            id: 'L2_Q12',
            number: 12,
            text: 'What will the new forest stop the desert doing?',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'Degrading land' },
              { key: 'B', text: 'Destroying homes and farms' },
              { key: 'C', text: 'From spreading' },
            ],
            explanation: 'Cánh rừng mới sẽ ngăn sa mạc phá hủy nhà cửa và trang trại ("to stop the desert from destroying people\'s homes and farms").',
          },
          {
            id: 'L2_Q13',
            number: 13,
            text: 'How big will the forest across the Sahara be?',
            answer: 'A',
            textOptions: [
              { key: 'A', text: 'About 15km wide and 7775 km long' },
              { key: 'B', text: 'About 15km wide and 7715 km long' },
              { key: 'C', text: 'About 50km wide and 7715 km long' },
            ],
            explanation: 'Dải rừng rộng khoảng 15 km và dài 7.775 km ("about 15 kilometres wide and an amazing 7,775 kilometres long").',
          },
        ],
      },
      3: {
        title: 'LISTENING PART 3 (Questions 14 - 20)',
        instruction:
          'You will hear a part of training session for people who are going to work as sale assistants in a large shop. For each question, choose the correct answer.',
        script: `Morning everyone! Thanks for attending this training session at our new department store. My name's Mandy Hickets, that's H-I-C-K-E-T-S, and I'm your training manager. I'll tell you a bit about how the store's organised. The top floor's where the stockroom is. That's where everything's kept before it goes out onto the shelves. The first floor's mainly clothing, and the ground floor, where you'll work, is where we sell things like makeup and electrical items.
Most of you are part-time staff, which means you'll work from Monday to Saturday, either in the mornings or the afternoons. Your rest day is Thursday. I know that some of you live out of town. There's a regular train service, as I'm sure you already know, but we also operate a bus service for those nearby. There's no charge for this. I believe you've already ordered your uniforms and you'll be able to collect those at the end of today's session. When you arrive on your first day, please go to the office, where you'll pick up your ID card. Let's get on with the training. If you drive to work, you can use the staff car park, though there is a small weekly fee for this. Finally, as a member of staff, you'll receive a 20% discount on most items in the store. However, please note that this cannot be used to buy things on sale.`,
        noteCardTitle: 'TRAINING SESSION FOR NEW SALES ASSISTANTS',
        noteCardLines: [
          '• The training manager is called Mandy (14) .................. .',
          '• New assistants will work on the (15) .................. floor.',
          '• Part-time workers have a rest day on (16) .................. every week.',
          "• Workers who live in the town can use the store's (17) .................. service for free,",
          '• but they have to pay a (18) .................. fee for car parking.',
          '• Each staff will get a discount which is (19) .................. %',
          '• cannot be used to (20) ..................',
        ],
        questions: [
          {
            id: 'L3_Q14',
            number: 14,
            text: 'The training manager is called Mandy (14) ...',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'Heckets' },
              { key: 'B', text: 'Hickets' },
              { key: 'C', text: 'Hickers' },
            ],
            explanation: 'Người quản lý đánh vần tên mình là H-I-C-K-E-T-S ("My name\'s Mandy Hickets, that\'s H-I-C-K-E-T-S").',
          },
          {
            id: 'L3_Q15',
            number: 15,
            text: 'New assistants will work on the (15) ... floor.',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'First' },
              { key: 'B', text: 'Ground' },
              { key: 'C', text: 'Top' },
            ],
            explanation: 'Nhân viên mới sẽ làm việc ở tầng trệt ("and the ground floor, where you\'ll work").',
          },
          {
            id: 'L3_Q16',
            number: 16,
            text: 'Part-time workers have a rest day on (16) ... every week.',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'Tuesday' },
              { key: 'B', text: 'Thursday' },
              { key: 'C', text: 'Friday' },
            ],
            explanation: 'Ngày nghỉ cố định hàng tuần là thứ Năm ("Your rest day is Thursday").',
          },
          {
            id: 'L3_Q17',
            number: 17,
            text: "Workers who live in the town can use the store's (17) ... service for free.",
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'Train' },
              { key: 'B', text: 'Bus' },
              { key: 'C', text: 'Car park' },
            ],
            explanation: 'Cửa hàng có dịch vụ xe buýt miễn phí cho người ở gần ("we also operate a bus service for those nearby. There\'s no charge for this").',
          },
          {
            id: 'L3_Q18',
            number: 18,
            text: 'They have to pay a (18) ... fee for car parking.',
            answer: 'C',
            textOptions: [
              { key: 'A', text: 'Daily' },
              { key: 'B', text: 'Monthly' },
              { key: 'C', text: 'Weekly' },
            ],
            explanation: 'Nhân viên đi ô tô phải trả một khoản phí gửi xe hàng tuần ("there is a small weekly fee for this").',
          },
          {
            id: 'L3_Q19',
            number: 19,
            text: 'Each staff will get a discount which is (19) ...%',
            answer: 'C',
            textOptions: [
              { key: 'A', text: '25%' },
              { key: 'B', text: '30%' },
              { key: 'C', text: '20%' },
            ],
            explanation: 'Mức giảm giá dành cho nhân viên cửa hàng là 20% ("you\'ll receive a 20% discount on most items").',
          },
          {
            id: 'L3_Q20',
            number: 20,
            text: 'The discount cannot be used to (20) ...',
            answer: 'C',
            textOptions: [
              { key: 'A', text: 'Buy food' },
              { key: 'B', text: 'Have hair cut' },
              { key: 'C', text: 'Buy things on sale' },
            ],
            explanation: 'Thẻ giảm giá nhân viên không áp dụng cho các mặt hàng đang giảm giá ("this cannot be used to buy things on sale").',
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
        instruction: 'Look at the text in each question. What does it say? Choose A, B or C.',
        questions: [
          {
            id: 'R1_Q1',
            number: 1,
            noticeBox: 'CUSTOMER NOTICE\nThis lift is to be used for emergency purposes only',
            text: 'What does this notice say?',
            answer: 'C',
            textOptions: [
              { key: 'A', text: 'Customers are never allowed to use this lift.' },
              { key: 'B', text: 'Only staff can use this lift for emergency reasons.' },
              { key: 'C', text: 'You may use this lift if there is an emergency.' },
            ],
            explanation:
              'Biển báo ghi "This lift is to be used for emergency purposes only" (Thang máy này chỉ được sử dụng cho mục đích khẩn cấp), đồng nghĩa với việc khách hàng được phép dùng nếu có tình huống khẩn cấp.',
          },
          {
            id: 'R1_Q2',
            number: 2,
            noticeBox:
              "To Sarah\nI saw that English book you wanted in the library, so I borrowed it for you.\nI'm not going to be in our lesson this afternoon, so I've given it to John.\nLily",
            text: "What does Lily's message mean?",
            answer: 'B',
            textOptions: [
              { key: 'A', text: "This afternoon English lesson's cancelled." },
              { key: 'B', text: 'John is going to give Sarah a book today.' },
              { key: 'C', text: 'Lily needs the English book this afternoon.' },
            ],
            explanation:
              'Lily đã mượn cuốn sách tiếng Anh từ thư viện giúp Sarah nhưng chiều nay Lily không đi học nên đã đưa sách cho John ("I\'m not going to be in our lesson this afternoon, so I\'ve given it to John") để John đưa lại cho Sarah.',
          },
          {
            id: 'R1_Q3',
            number: 3,
            noticeBox:
              "Sorry, I can't make it to band practice until 7. Go ahead and start without me.\nSam",
            text: 'What is Sam telling the band?',
            answer: 'C',
            textOptions: [
              { key: 'A', text: 'Band practice is going to start later than planned.' },
              { key: 'B', text: 'Sam wants to change the time of band practice.' },
              { key: 'C', text: 'Sam is going to be late for band practice.' },
            ],
            explanation:
              'Sam nhắn phải đến 7 giờ mới tới buổi tập nhạc được và bảo cả nhóm cứ bắt đầu trước không cần đợi ("Sorry, I can\'t make it to band practice until 7. Go ahead and start without me").',
          },
          {
            id: 'R1_Q4',
            number: 4,
            noticeBox: 'ATTENTION CYCLISTS\nPlease step off your bikes\nUse the pedestrian crossing',
            text: 'What must cyclists do?',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'Pedestrians should be careful of bicycles.' },
              { key: 'B', text: 'Cyclists must cross the road on foot.' },
              { key: 'C', text: 'Cyclists should put their bikes at the pedestrian crossing.' },
            ],
            explanation:
              'Biển báo yêu cầu người đi xe đạp xuống xe ("Please step off your bikes") và đi qua lối dành cho người đi bộ ("Use the pedestrian crossing"), tức là phải dắt bộ qua đường.',
          },
          {
            id: 'R1_Q5',
            number: 5,
            noticeBox: 'Bag containing wallet and photos found in shop\nCall the manager on: 0321 0110',
            text: 'What does this notice tell you?',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'The manager wants to know who found the bag in the shop.' },
              { key: 'B', text: 'Someone has left a bag with a wallet and some photos in a shop.' },
              { key: 'C', text: 'The owner of a lost bag has left their contact number in a shop.' },
            ],
            explanation:
              'Thông báo ghi "Bag containing wallet and photos found in shop" (Tìm thấy một chiếc túi bên trong có ví và ảnh tại cửa hàng), nghĩa là có khách hàng đã bỏ quên chiếc túi này ở cửa hàng.',
          },
        ],
      },
      2: {
        title: 'READING PART 2 (Questions 6 - 10)',
        instruction: 'Read the text below. For each question, mark the correct letter A, B, C or D on your answer sheet.',
        passage: `How do you feel about nature? After spending hours indoors, do you often like going outside for a walk? Or if you work for hours at your office desk, do you feel better when you take a break and visit your local park? Most people think that nature is good for us; it is good for our bodies and good for our brains. However, humans are spending more time inside and less time outside. For example, the number of visitors to Canada's national parks is getting lower every year. And in countries such as the USA, only 10% of teenagers spend time outside every day. Many doctors feel that this is a problem in the twenty - century, and that is making our physical health worse.

As a result, some doctors are studying the connection between nature and health: one example of this is the work Dr Matilda van den Bosch in Sweden. The doctor gave people a maths test. During their test, their heart rate was faster. After the test, one group of people sat in a 3D-virtual-reality room for fifteen minutes with pictures and sounds of nature. Their heart rates were slower than people in the other group.

The virtual contact with nature helped them feel more relaxed. Another good example of how nature is good for health comes from Canada. In Toronto, researchers studied about 31,000 people living in cities. Overall, they found that healthier people lived near parks.

Because of studies like these, some countries and cities want nature to be part of people's everyday life. In Dubai, for example, there are plans for a new shopping mall with a large garden so shoppers can relax outside with trees, plants and water. In some countries, such as Switzerland, "forest schools" are popular, schoolchildren study their subjects in the forests and do lots of exercise outside. And South Korea is another good example: it has new forests near its cities and around 13 million people visit these forests every year. So, after building cities so long, it's now time to start rebuilding nature.`,
        questions: [
          {
            id: 'R2_Q6',
            number: 6,
            text: 'What is the best title for the article?',
            answer: 'A',
            textOptions: [
              { key: 'A', text: 'Making nature part of city life.' },
              { key: 'B', text: 'Nature is good for you.' },
              { key: 'C', text: 'How much time we spend outdoors.' },
              { key: 'D', text: 'Studies by doctors.' },
            ],
            explanation:
              'Toàn bài nêu thực trạng con người ngày càng ít ra ngoài trời và các giải pháp đưa thiên nhiên vào không gian đô thị hiện đại (trung tâm thương mại có vườn lớn ở Dubai, trường học trong rừng ở Thụy Sĩ, rừng gần thành phố ở Hàn Quốc).',
          },
          {
            id: 'R2_Q7',
            number: 7,
            text: 'What is the main change in how people spend their time?',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'People are going to more national parks now.' },
              { key: 'B', text: 'People are spending less time outdoors.' },
              { key: 'C', text: 'People are spending less time with their family.' },
              { key: 'D', text: 'People are spending more time using social media.' },
            ],
            explanation:
              'Đoạn 1 nêu rõ: "However, humans are spending more time inside and less time outside." (Con người đang dành nhiều thời gian ở trong nhà hơn và ít thời gian ở ngoài trời hơn).',
          },
          {
            id: 'R2_Q8',
            number: 8,
            text: 'As for some doctors, what is the connection between health and nature?',
            answer: 'A',
            textOptions: [
              { key: 'A', text: 'Nature makes people more relaxed and healthier.' },
              { key: 'B', text: "Nature is bad for people's health." },
              { key: 'C', text: "Nature makes people's heart rate faster." },
              { key: 'D', text: 'Nature helps people more concentrated.' },
            ],
            explanation:
              'Đoạn 2 dẫn chứng thí nghiệm của Tiến sĩ Matilda van den Bosch cho thấy tiếp xúc với thiên nhiên giúp nhịp tim chậm lại, thư giãn hơn ("helped them feel more relaxed") và nghiên cứu ở Toronto cho thấy người sống gần công viên khỏe mạnh hơn.',
          },
          {
            id: 'R2_Q9',
            number: 9,
            text: 'In Toronto, where did healthier people live?',
            answer: 'A',
            textOptions: [
              { key: 'A', text: 'Near parks.' },
              { key: 'B', text: 'Near gardens.' },
              { key: 'C', text: 'In communities with many trees.' },
              { key: 'D', text: 'In cities.' },
            ],
            explanation:
              'Thông tin cuối đoạn 2: "In Toronto, researchers studied about 31,000 people living in cities. Overall, they found that healthier people lived near parks."',
          },
          {
            id: 'R2_Q10',
            number: 10,
            text: 'What are they going to build in Dubai?',
            answer: 'B',
            textOptions: [
              { key: 'A', text: 'New forests for people to relax in.' },
              { key: 'B', text: 'A new shopping centre with lots of trees and plants outside.' },
              { key: 'C', text: 'A forest school for children.' },
              { key: 'D', text: 'A new shopping centre with an outdoor gym.' },
            ],
            explanation:
              'Đoạn 3 nêu kế hoạch ở Dubai: "there are plans for a new shopping mall with a large garden so shoppers can relax outside with trees, plants and water."',
          },
        ],
      },
      3: {
        title: 'READING PART 3 (Questions 11 - 20)',
        instruction: 'Read the text below, choose the correct word for each space. For each question, mark the correct letter A, B, C or D on your answer sheet.',
        passageTitle: 'SAVED BY DOLPHIN',
        passage: `I've always loved the sea, and I started surfing when I was five years old. I live near the beach in California, (11).......... I try to get out on the waves every day.

Two months ago, I went surfing alone. It was a warm, windy day with some good waves. I was resting on my board and watching a group of bottlenose dolphins playing in the surf a short distance away, when suddenly a great white shark (12)....... It was huge, but it moved so fast that I didn't see it coming.

The shark tried to bite me, but it couldn't get its teeth around me and the board. It tore a big chunk out of the board, (13)...... I wasn't hurt that time. Then the shark came at me again. This time, it bit my leg and pulled me (14).....my surfboard. I stayed calm even though I knew the next bite was probably seconds away. But the next bite never came. I looked up and saw the bottlenose dolphins swimming around me. (15)....... formed a circle around me and my surfboard, so the shark couldn't get near me. I was amazed. It was like something out of a film.

I knew a lot of stories about dolphins helping humans, but I never really believed them (16)..... it happened to me. Dolphins are very intelligent and they knew what to do to help me stay safe. They stayed close to me until I (17)..... to get back on my board and catch a wave back to the shore, where I collapsed with relief. Someone who was at the beach called an ambulance, and I was (18)......to hospital.

Six weeks (19)....... I was back on my surfboard. I won't give up my favourite activity. I'm not angry with the shark. I know I was in his home. An he was protecting (20)........ I'll always be grateful to the dolphins. They saved my life.`,
        questions: [
          {
            id: 'R3_Q11',
            number: 11,
            text: 'Gap 11',
            answer: 'D',
            textOptions: [{ key: 'A', text: 'though' }, { key: 'B', text: 'even' }, { key: 'C', text: 'because' }, { key: 'D', text: 'so' }],
            explanation: 'Liên từ chỉ kết quả (vì vậy): Tôi sống gần bãi biển ở California, vì vậy tôi cố gắng ra lướt sóng mỗi ngày.',
          },
          {
            id: 'R3_Q12',
            number: 12,
            text: 'Gap 12',
            answer: 'B',
            textOptions: [{ key: 'A', text: 'was appearing' }, { key: 'B', text: 'appeared' }, { key: 'C', text: 'happened' }, { key: 'D', text: 'was happening' }],
            explanation: 'Hành động đang diễn ra ở quá khứ (was resting... and watching) thì một hành động khác bất ngờ xen vào (when suddenly...) chia ở thì quá khứ đơn: appeared (xuất hiện).',
          },
          {
            id: 'R3_Q13',
            number: 13,
            text: 'Gap 13',
            answer: 'D',
            textOptions: [{ key: 'A', text: 'as' }, { key: 'B', text: 'however' }, { key: 'C', text: 'for' }, { key: 'D', text: 'but' }],
            explanation: 'Liên từ chỉ sự đối lập (nhưng): Con cá mập cắn vỡ một mảng lớn của ván lướt sóng, nhưng lần đó tôi không bị thương.',
          },
          {
            id: 'R3_Q14',
            number: 14,
            text: 'Gap 14',
            answer: 'B',
            textOptions: [{ key: 'A', text: 'over' }, { key: 'B', text: 'off' }, { key: 'C', text: 'along' }, { key: 'D', text: 'down' }],
            explanation: 'Cụm động từ pull someone off something: kéo ai đó ngã văng ra khỏi bề mặt vật gì (kéo tôi văng khỏi tấm ván lướt sóng).',
          },
          {
            id: 'R3_Q15',
            number: 15,
            text: 'Gap 15',
            answer: 'A',
            textOptions: [{ key: 'A', text: 'they' }, { key: 'B', text: 'it' }, { key: 'C', text: 'we' }, { key: 'D', text: 'them' }],
            explanation: 'Đại từ nhân xưng làm chủ ngữ thay thế cho danh từ số nhiều the bottlenose dolphins ở câu trước.',
          },
          {
            id: 'R3_Q16',
            number: 16,
            text: 'Gap 16',
            answer: 'A',
            textOptions: [{ key: 'A', text: 'until' }, { key: 'B', text: 'since' }, { key: 'C', text: 'when' }, { key: 'D', text: 'for' }],
            explanation: 'Cấu trúc never/not ... until: chưa bao giờ thực sự tin cho đến khi chuyện đó xảy ra với chính mình.',
          },
          {
            id: 'R3_Q17',
            number: 17,
            text: 'Gap 17',
            answer: 'D',
            textOptions: [{ key: 'A', text: 'succeeded' }, { key: 'B', text: 'could' }, { key: 'C', text: 'went' }, { key: 'D', text: 'managed' }],
            explanation: 'Cấu trúc manage to V (xoay xở, cố gắng làm được việc gì khó khăn). Loại succeeded vì phải đi với giới từ in + V-ing; loại could vì không đi với to.',
          },
          {
            id: 'R3_Q18',
            number: 18,
            text: 'Gap 18',
            answer: 'D',
            textOptions: [{ key: 'A', text: 'took' }, { key: 'B', text: 'drove' }, { key: 'C', text: 'drive' }, { key: 'D', text: 'taken' }],
            explanation: 'Câu bị động ở thì quá khứ đơn (was + V3/ed): tôi được đưa tới bệnh viện (was taken to hospital).',
          },
          {
            id: 'R3_Q19',
            number: 19,
            text: 'Gap 19',
            answer: 'A',
            textOptions: [{ key: 'A', text: 'later' }, { key: 'B', text: 'before' }, { key: 'C', text: 'then' }, { key: 'D', text: 'after' }],
            explanation: 'Khoảng thời gian + later: sáu tuần sau đó (Six weeks later).',
          },
          {
            id: 'R3_Q20',
            number: 20,
            text: 'Gap 20',
            answer: 'D',
            textOptions: [{ key: 'A', text: 'them' }, { key: 'B', text: 'him' }, { key: 'C', text: 'me' }, { key: 'D', text: 'it' }],
            explanation: 'Đại từ tân ngữ thay thế cho danh từ số ít không đếm được his home (lãnh thổ/ngôi nhà của con cá mập) ở câu liền trước.',
          },
        ],
      },
    },
  },
  writing: {
    durationSec: 25 * 60,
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
            starterLine: 'Travelling by motorbike is ………………………..……….. travelling by cars',
            sample: 'not as safe as',
            acceptedAnswers: ['not as safe as', 'not so safe as', 'less safe than'],
            fullAnswer: 'Travelling by motorbike is not as safe as / less safe than travelling by cars.',
            grammarNote:
              'Chủ điểm ngữ pháp: So sánh hơn (safer than) chuyển sang so sánh không bằng (not as/so + adj + as) hoặc so sánh kém hơn (less + adj + than).',
          },
          {
            id: 'W1_Q2',
            number: 2,
            first: '2. I started learning English when I was in Grade 3',
            starterLine: 'I have …………………………………………… Grade 3',
            sample: 'learnt English since I was in',
            acceptedAnswers: [
              'learnt english since i was in',
              'learned english since i was in',
              'been learning english since i was in',
            ],
            fullAnswer: 'I have learnt / learned / been learning English since I was in Grade 3.',
            grammarNote:
              'Chủ điểm ngữ pháp: Chuyển đổi từ thì Quá khứ đơn (started + V-ing + when...) sang thì Hiện tại hoàn thành (have/has + V3/ed + since...).',
          },
          {
            id: 'W1_Q3',
            number: 3,
            first: '3. They have a daughter. She is a doctor',
            starterLine: 'They have ………………………………………….. doctor',
            sample: 'a daughter who is a',
            acceptedAnswers: ['a daughter who is a', 'a daughter that is a'],
            fullAnswer: 'They have a daughter who is a doctor.',
            grammarNote:
              'Chủ điểm ngữ pháp: Mệnh đề quan hệ xác định dùng đại từ quan hệ who thay thế cho danh từ chỉ người (a daughter).',
          },
          {
            id: 'W1_Q4',
            number: 4,
            first: '4. People use public transport a lot in my country',
            starterLine: 'Public transport …………………………………… in my country',
            sample: 'is used a lot',
            acceptedAnswers: ['is used a lot'],
            fullAnswer: 'Public transport is used a lot in my country.',
            grammarNote: 'Chủ điểm ngữ pháp: Câu bị động thì Hiện tại đơn (S + am/is/are + V3/ed).',
          },
          {
            id: 'W1_Q5',
            number: 5,
            first: "5. Don't sit outside in the sun for a long time, or you will get sunburnt.",
            starterLine: 'If you ………………………………………………….., you will get sunburnt.',
            sample: 'sit outside in the sun for a long time',
            acceptedAnswers: [
              'sit outside in the sun for a long time',
              'sit outside in the sun for a long time,',
            ],
            fullAnswer: 'If you sit outside in the sun for a long time, you will get sunburnt.',
            grammarNote:
              'Chủ điểm ngữ pháp: Câu điều kiện loại 1 (If + S + V(s/es), S + will + V-inf) diễn tả mệnh lệnh/cảnh báo thay cho cấu trúc Don\'t V..., or....',
          },
        ],
      },
      2: {
        title: 'WRITING PART 2 (Short Note: 35 - 45 words)',
        instruction: 'Write 35 - 45 words on your answer sheet.',
        promptTitle:
          'You were not able to meet your friend yesterday to go on a picnic together. In your note, you should:',
        promptBullets: [
          'Apologise for not meeting your friend.',
          'Explain why you could not meet your friend.',
          'Suggest when to meet next.',
        ],
        sampleAnswers: [
          {
            label: 'Bài mẫu tham khảo 1 (41 từ)',
            text: "Hi Peter,\nI'm really sorry I couldn't meet you for our picnic yesterday. My motorbike broke down on the way, and I had to take it to the repair shop. Are you free this Sunday morning? Let's go then!\nBest,",
          },
          {
            label: 'Bài mẫu tham khảo 2 (39 từ)',
            text: "Dear Ann,\nI'm so sorry for missing our picnic yesterday. I suddenly had a bad headache and had to stay in bed all day. How about meeting this Saturday afternoon at the park instead? Let me know!\nYours,",
          },
        ],
      },
    },
  },
  speaking: {
    part1Questions: [
      {
        q: '1. How do you usually spend your free time?',
        sample:
          'In my free time, I usually enjoy relaxing at home by listening to music or watching English movies to improve my listening skills. On weekends, I often hang out with my close friends at a local coffee shop or take a walk in the park to get some fresh air.',
      },
      {
        q: '2. How often do you do exercise?',
        sample:
          'I try to exercise at least three or four times a week. Usually, I go jogging for about thirty minutes in the early morning before work because it helps me feel energetic and stay focused throughout the day.',
      },
      {
        q: '3. Are you reading any good books at the moment?',
        sample:
          'Yes, I am currently reading a self-help book called Atomic Habits. It gives very practical advice on how to build good daily routines and break bad habits. I usually read a few pages every night before going to bed.',
      },
      {
        q: '4. Where are you planning to go this year?',
        sample:
          "This summer, I'm planning to take a short trip to Da Nang with my family. We want to spend a few days relaxing on the beach, enjoying fresh seafood, and visiting Ba Na Hills together.",
      },
    ],
    part2Topic: 'Talk about an effective activity to keep fit.',
    part2Prompts: [
      'What it is',
      'Why it is effective',
      'How you like it',
    ],
    part2Sample: `Today, I would like to talk about jogging, which is one of the most effective activities to keep fit.

Jogging is simply running at a slow, steady pace, and I usually do it in the park near my house every morning for about thirty minutes. I think it is extremely effective for several reasons. First, it helps burn calories, strengthen muscles, and improve heart health. Second, it doesn't require any expensive equipment or gym membership—all you need is a good pair of running shoes.

Personally, I really love this activity because it not only keeps me in shape but also helps me reduce stress after busy working days. Breathing in the fresh morning air makes me feel refreshed and full of energy. I definitely plan to keep up this habit in the future.`,
  },
};

const SKILL_ORDER = ['listening', 'reading', 'writing', 'speaking'];
const SKILL_PARTS = { listening: 3, reading: 3, writing: 2, speaking: 1 };

function countWords(text) {
  const cleaned = (text || '').trim();
  return cleaned ? cleaned.split(/\s+/).length : 0;
}

function formatMMSS(sec) {
  const safe = Number.isFinite(sec) && sec > 0 ? Math.floor(sec) : 0;
  return `${String(Math.floor(safe / 60)).padStart(2, '0')} : ${String(safe % 60).padStart(2, '0')}`;
}

function ListeningSinglePictureBlock({ examNumber, qNumber, options, selectedValue, onSelect }) {
  const candidates = getSingleQuestionImageCandidates(examNumber, qNumber);
  const [candIdx, setCandIdx] = useState(0);

  useEffect(() => {
    setCandIdx(0);
  }, [examNumber, qNumber]);

  const exhausted = candIdx >= candidates.length;
  const currentSrc = candidates[candIdx] || '';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '720px' }}>
      <div
        style={{
          width: '100%',
          backgroundColor: '#ffffff',
          border: '1px solid #cbd5e1',
          borderRadius: '6px',
          padding: '8px',
          boxSizing: 'border-box',
        }}
      >
        {!exhausted ? (
          <img
            src={currentSrc}
            alt={`Question ${qNumber}`}
            onError={() => setCandIdx((i) => i + 1)}
            style={{ width: '100%', maxHeight: '220px', objectFit: 'contain', display: 'block', margin: '0 auto' }}
          />
        ) : (
          <div style={{ height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', fontSize: '12px', fontWeight: 700 }}>
            Chưa nạp file ảnh cho câu {qNumber}
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
        {options.map((opt) => {
          const active = selectedValue === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onSelect(opt)}
              style={{
                border: active ? '2px solid #f97316' : '1px solid #cbd5e1',
                backgroundColor: active ? '#fff7ed' : '#ffffff',
                borderRadius: '6px',
                padding: '10px 14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '14px',
                fontWeight: 700,
                color: '#0f172a',
                cursor: 'pointer',
              }}
            >
              <span>{opt}</span>
              <input type="radio" readOnly checked={active} style={{ cursor: 'pointer' }} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SplitPaneLayout({ left, right, initialLeftPct = 46 }) {
  const containerRef = useRef(null);
  const [leftPct, setLeftPct] = useState(initialLeftPct);
  const draggingRef = useRef(false);

  useEffect(() => {
    const onMove = (e) => {
      if (!draggingRef.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      if (!rect.width) return;
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      setLeftPct(Math.min(72, Math.max(25, pct)));
    };
    const onUp = () => {
      draggingRef.current = false;
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        display: 'flex',
        height: '100%',
        minHeight: '420px',
        backgroundColor: '#ffffff',
        border: '1px solid #cbd5e1',
        borderRadius: '6px',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: `${leftPct}%`,
          overflowY: 'auto',
          padding: '18px',
          boxSizing: 'border-box',
          backgroundColor: '#f8fafc',
        }}
      >
        {left}
      </div>

      <div
        title="Kéo thanh trượt để điều chỉnh độ rộng hai bên"
        onMouseDown={() => {
          draggingRef.current = true;
        }}
        style={{
          width: '10px',
          backgroundColor: '#cbd5e1',
          cursor: 'col-resize',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          userSelect: 'none',
        }}
      >
        <div style={{ width: '2px', height: '38px', backgroundColor: '#64748b', borderRadius: '2px' }} />
      </div>

      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '18px',
          boxSizing: 'border-box',
          backgroundColor: '#ffffff',
        }}
      >
        {right}
      </div>
    </div>
  );
}

function LiveRecordingWaveStrip({ active }) {
  const [bars, setBars] = useState([28, 65, 88, 42, 95, 58, 32, 74, 92, 48, 66, 26, 80, 54, 38, 70, 84, 44, 60, 34, 78, 52, 40, 68]);
  const analyserRef = useRef(null);
  const micStreamRef = useRef(null);
  const audioCtxRef = useRef(null);

  useEffect(() => {
    if (!active) {
      if (micStreamRef.current) {
        micStreamRef.current.getTracks().forEach((t) => t.stop());
        micStreamRef.current = null;
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
      analyserRef.current = null;
      return;
    }

    let cancelled = false;
    if (typeof navigator !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
      navigator.mediaDevices
        .getUserMedia({ audio: true, video: false })
        .then((stream) => {
          if (cancelled) {
            stream.getTracks().forEach((t) => t.stop());
            return;
          }
          micStreamRef.current = stream;
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return;
          const ctx = new AudioCtx();
          audioCtxRef.current = ctx;
          const src = ctx.createMediaStreamSource(stream);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 64;
          src.connect(analyser);
          analyserRef.current = analyser;
        })
        .catch(() => {});
    }

    const timer = window.setInterval(() => {
      if (analyserRef.current) {
        const dataArr = new Uint8Array(analyserRef.current.frequencyBinCount);
        analyserRef.current.getByteFrequencyData(dataArr);
        setBars((prev) =>
          prev.map((_, i) => {
            const val = dataArr[i % dataArr.length] || 0;
            return Math.max(15, Math.min(100, Math.round((val / 255) * 100) + (i % 4) * 8));
          })
        );
      } else {
        setBars((prev) =>
          prev.map((_, idx) => {
            const wave = Math.abs(Math.sin(Date.now() / 150 + idx * 0.65));
            const jitter = ((idx * 19 + Math.floor(Date.now() / 85)) % 40) / 100;
            return Math.max(16, Math.min(98, Math.round((wave * 0.65 + jitter * 0.35) * 100)));
          })
        );
      }
    }, 105);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [active]);

  return (
    <div
      style={{
        backgroundColor: '#050505',
        height: '44px',
        padding: '4px 14px',
        display: 'flex',
        alignItems: 'flex-end',
        gap: '4px',
        borderBottom: '1px solid #262626',
      }}
    >
      {bars.map((h, i) => (
        <span
          key={i}
          style={{
            display: 'inline-block',
            width: '5px',
            height: `${Math.max(4, Math.round((h / 100) * 34))}px`,
            backgroundColor: '#22d3ee',
            borderRadius: '1px',
            transition: 'height 85ms linear',
          }}
        />
      ))}
    </div>
  );
}

function PlaybackReviewBar({ speechNum, reviewSec, onContinue }) {
  const [paused, setPaused] = useState(false);
  const progressPct = Math.max(8, Math.min(92, Math.round(((20 - reviewSec) / 20) * 100)));

  return (
    <div style={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '6px', padding: '24px', boxShadow: '0 4px 12px rgba(15,23,42,0.06)' }}>
      <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a', marginBottom: '10px' }}>
        Bạn đang nghe lại bài nói số {speechNum}{' '}
        <span style={{ fontStyle: 'italic', fontWeight: 500, color: '#334155' }}>
          (Thời gian nghe lại tối đa: 20 giây trước khi tiếp tục phần thi tiếp theo • Còn {reviewSec}s)
        </span>
      </div>

      <div
        style={{
          position: 'relative',
          height: '92px',
          backgroundColor: '#e2e8f0',
          border: '1px solid #cbd5e1',
          borderRadius: '4px',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <div style={{ width: '100%', height: '1.5px', backgroundColor: '#f87171' }} />
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${progressPct}%`,
            width: '2px',
            backgroundColor: '#0284c7',
          }}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '14px' }}>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          style={{
            backgroundColor: '#25a59a',
            color: '#ffffff',
            border: 'none',
            fontWeight: 700,
            fontSize: '12px',
            padding: '8px 18px',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          {paused ? 'NGHE TIẾP' : 'TẠM DỪNG NGHE'}
        </button>
        <button
          type="button"
          onClick={onContinue}
          style={{
            backgroundColor: '#e85d75',
            color: '#ffffff',
            border: 'none',
            fontWeight: 700,
            fontSize: '12px',
            padding: '8px 18px',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          THI TIẾP
        </button>
      </div>
    </div>
  );
}

export default function FobiB1ExamPage() {
  const [accounts] = useState(STUDENT_ACCOUNTS);
  const [currentUser, setCurrentUser] = useState(null);
  const [examNumber, setExamNumber] = useState('01');
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');

  const [screen, setScreen] = useState('login');
  const [currentSkill, setCurrentSkill] = useState('listening');
  const [currentPart, setCurrentPart] = useState(1);
  const [lockedSkills, setLockedSkills] = useState({});
  const [skillRemainingSec, setSkillRemainingSec] = useState({
    listening: 25 * 60,
    reading: 45 * 60,
    writing: 25 * 60,
    speaking: 14 * 60,
  });

  const [answers, setAnswers] = useState({});
  const [audioPlayedParts, setAudioPlayedParts] = useState({});
  const [audioStatusMsg, setAudioStatusMsg] = useState('');
  const audioRef = useRef(null);

  const [spkStage, setSpkStage] = useState('intro_60s');
  const [spkSec, setSpkSec] = useState(60);

  const [saveToast, setSaveToast] = useState(false);
  const [modalConfig, setModalConfig] = useState(null);
  const [resultData, setResultData] = useState(null);
  const [reviewTab, setReviewTab] = useState('listening');

  // Chống chụp màn hình / cảnh báo vi phạm khi thi
  const [antiCheatWarning, setAntiCheatWarning] = useState(null);
  const [violationCount, setViolationCount] = useState(0);
  const [antiCheatLogs, setAntiCheatLogs] = useState([]);
  const lastViolationAtRef = useRef(0);

  // Dữ liệu quản lý cho Giáo viên (admin)
  const [submissions, setSubmissions] = useState([]);
  const [adminTab, setAdminTab] = useState('submissions');
  const [adminAccountFilter, setAdminAccountFilter] = useState('all');
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [copiedAccountsToast, setCopiedAccountsToast] = useState(false);

  const videoRef = useRef(null);
  const [webcamStream, setWebcamStream] = useState(null);
  const [mediaNote, setMediaNote] = useState('');
  const [micTesting, setMicTesting] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY_SUBMISSIONS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSubmissions(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const triggerAntiCheatAlert = (reason) => {
    if (screen !== 'exam' || currentUser?.role === 'teacher') return;
    const now = Date.now();
    if (now - lastViolationAtRef.current < 900) return;
    lastViolationAtRef.current = now;

    const timeStr = new Date().toLocaleTimeString('vi-VN', { hour12: false });
    const entry = `${timeStr} — ${reason} (${currentSkill.toUpperCase()} Part ${currentPart})`;
    setViolationCount((c) => c + 1);
    setAntiCheatLogs((prev) => [entry, ...prev]);
    setAntiCheatWarning({
      reason,
      timeStr,
    });
  };

  useEffect(() => {
    if (screen !== 'exam' || currentUser?.role === 'teacher') return;

    const onKeyDown = (e) => {
      const key = (e.key || '').toLowerCase();
      const isPrintScreen = e.key === 'PrintScreen' || e.keyCode === 44;
      const isSnipCombo = (e.metaKey || e.ctrlKey) && e.shiftKey && (key === 's' || key === 'x');
      const isPrintSave = (e.metaKey || e.ctrlKey) && (key === 'p' || key === 's' || key === 'u');
      const isDevTools =
        e.key === 'F12' ||
        ((e.metaKey || e.ctrlKey) && e.shiftKey && (key === 'i' || key === 'j' || key === 'c'));

      if (isPrintScreen || isSnipCombo) {
        e.preventDefault();
        triggerAntiCheatAlert('Phát hiện thao tác chụp màn hình (PrintScreen / Snipping)');
      } else if (isPrintSave) {
        e.preventDefault();
        triggerAntiCheatAlert(`Phát hiện thao tác in/lưu trang (${key.toUpperCase()})`);
      } else if (isDevTools) {
        e.preventDefault();
        triggerAntiCheatAlert('Phát hiện mở công cụ kiểm tra mã nguồn (DevTools)');
      }
    };

    const onKeyUp = (e) => {
      if (e.key === 'PrintScreen' || e.keyCode === 44) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText('Cảnh báo: Chụp màn hình bài thi FOBI B1 không được phép.').catch(() => {});
        }
        triggerAntiCheatAlert('Phát hiện phím chụp màn hình PrintScreen');
      }
    };

    const onContextMenu = (e) => {
      e.preventDefault();
      triggerAntiCheatAlert('Nhấp chuột phải khi đang làm bài');
    };

    const onCopyOrCut = (e) => {
      e.preventDefault();
      triggerAntiCheatAlert(`Thao tác ${e.type.toUpperCase()} nội dung đề thi`);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        triggerAntiCheatAlert('Rời khỏi tab trình duyệt hoặc thu nhỏ cửa sổ thi');
      }
    };

    const onWindowBlur = () => {
      triggerAntiCheatAlert('Cửa sổ thi mất tiêu điểm (mở ứng dụng khác / công cụ chụp)');
    };

    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('keyup', onKeyUp, true);
    document.addEventListener('contextmenu', onContextMenu, true);
    document.addEventListener('copy', onCopyOrCut, true);
    document.addEventListener('cut', onCopyOrCut, true);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('blur', onWindowBlur);

    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('keyup', onKeyUp, true);
      document.removeEventListener('contextmenu', onContextMenu, true);
      document.removeEventListener('copy', onCopyOrCut, true);
      document.removeEventListener('cut', onCopyOrCut, true);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('blur', onWindowBlur);
    };
  }, [screen, currentUser, currentSkill, currentPart]);

  const persistSubmission = (record) => {
    setSubmissions((prev) => {
      const next = [record, ...prev];
      try {
        window.localStorage.setItem(STORAGE_KEY_SUBMISSIONS, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });

    if (MEDIA_CONFIG.googleSheetWebhookUrl && MEDIA_CONFIG.googleSheetWebhookUrl.trim()) {
      fetch(MEDIA_CONFIG.googleSheetWebhookUrl.trim(), {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
      }).catch(() => {});
    }
  };

  const resetSpeakingFlow = () => {
    setSpkStage('intro_60s');
    setSpkSec(60);
  };

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  useEffect(() => {
    stopAudio();
    setAudioStatusMsg('');
  }, [currentSkill, currentPart, screen]);

  const handlePlayListeningAudio = async (partNum) => {
    if (audioPlayedParts[partNum]) return;
    const candidates = getAudioCandidates(examNumber, partNum);
    setAudioPlayedParts((p) => ({ ...p, [partNum]: true }));

    if (!audioRef.current) return;

    for (let i = 0; i < candidates.length; i += 1) {
      const candidateUrl = candidates[i];
      audioRef.current.src = candidateUrl;
      try {
        await audioRef.current.play();
        setAudioStatusMsg(`Đang phát: ${decodeURIComponent(candidateUrl)}`);
        return;
      } catch {
        // Thử đường dẫn kế tiếp
      }
    }

    setAudioStatusMsg(`Đã đánh dấu phát 1 lần (chưa phát được file âm thanh Part ${partNum})`);
  };

  const stopCamera = () => {
    if (webcamStream) {
      webcamStream.getTracks().forEach((tr) => tr.stop());
      setWebcamStream(null);
    }
  };

  const isRewriteCorrect = (item, rawInput) => {
    const val = (rawInput || '').trim().replace(/\.+$/, '').toLowerCase();
    if (!val) return false;
    return item.acceptedAnswers.some((acc) => acc.replace(/\.+$/, '').toLowerCase() === val);
  };

  const computeAndOpenResult = () => {
    stopCamera();
    stopAudio();
    setAntiCheatWarning(null);

    let lCorrect = 0;
    let lTotal = 0;
    Object.values(EXAM_DATA.listening.parts).forEach((p) => {
      p.questions.forEach((q) => {
        lTotal += 1;
        if (answers[q.id] === q.answer) lCorrect += 1;
      });
    });

    let rCorrect = 0;
    let rTotal = 0;
    Object.values(EXAM_DATA.reading.parts).forEach((p) => {
      p.questions.forEach((q) => {
        rTotal += 1;
        if (answers[q.id] === q.answer) rCorrect += 1;
      });
    });

    let w1Correct = 0;
    EXAM_DATA.writing.parts[1].items.forEach((item) => {
      if (isRewriteCorrect(item, answers[item.id])) w1Correct += 1;
    });

    const w1Score = w1Correct * 2;
    const words = countWords(answers['W2_NOTE'] || '');
    const w2Score = words >= 35 && words <= 45 ? 18 : words > 0 ? 12 : 0;
    const writingScoreNum = w1Score + w2Score;

    const listeningScoreNum = lCorrect * 1;
    const readingScoreNum = rCorrect * 1.5;
    const speakingScoreNum = 14;
    const totalScoreNum = listeningScoreNum + readingScoreNum + writingScoreNum + speakingScoreNum;

    const computed = {
      listeningScore: listeningScoreNum.toFixed(1),
      lCorrect,
      lTotal,
      readingScore: readingScoreNum.toFixed(1),
      rCorrect,
      rTotal,
      w1Score: w1Score.toFixed(1),
      w2Score: w2Score.toFixed(1),
      writingScore: writingScoreNum.toFixed(1),
      w1Correct,
      words,
      speakingScore: speakingScoreNum.toFixed(1),
      totalScore: totalScoreNum.toFixed(1),
    };

    if (currentUser && currentUser.role !== 'teacher') {
      persistSubmission({
        id: `${Date.now()}_${currentUser.username}`,
        submittedAt: new Date().toLocaleString('vi-VN'),
        examNumber,
        username: currentUser.username,
        fullName: currentUser.fullName,
        sbd: currentUser.sbd,
        group: currentUser.group || 'Học viên',
        scores: computed,
        answers: { ...answers },
        violationCount,
        antiCheatLogs: [...antiCheatLogs],
      });
    }

    setResultData(computed);
    setReviewTab('listening');
    setScreen('result');
  };

  useEffect(() => {
    if (screen !== 'exam') return;
    const id = window.setInterval(() => {
      setSkillRemainingSec((prev) => {
        const cur = prev[currentSkill] ?? 0;
        if (cur > 1) return { ...prev, [currentSkill]: cur - 1 };
        return { ...prev, [currentSkill]: 0 };
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [screen, currentSkill]);

  useEffect(() => {
    if (screen !== 'exam') return;
    if ((skillRemainingSec[currentSkill] ?? 0) > 0) return;
    setLockedSkills((lk) => ({ ...lk, [currentSkill]: true }));
    const idx = SKILL_ORDER.indexOf(currentSkill);
    if (idx >= 0 && idx < SKILL_ORDER.length - 1) {
      const next = SKILL_ORDER[idx + 1];
      setCurrentSkill(next);
      setCurrentPart(1);
      if (next === 'speaking') resetSpeakingFlow();
    } else {
      computeAndOpenResult();
    }
  }, [screen, currentSkill, skillRemainingSec]);

  useEffect(() => {
    if (screen !== 'exam' || currentSkill !== 'speaking' || spkStage === 'done') return;
    const t = window.setInterval(() => {
      setSpkSec((s) => (s > 1 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [screen, currentSkill, spkStage]);

  const advanceSpeakingStage = (explicitNextStage) => {
    const order = ['intro_60s', 'prep_10s', 'rec_1', 'review_1', 'prep_2', 'rec_2', 'review_2', 'done'];
    const durations = {
      intro_60s: 60,
      prep_10s: 10,
      rec_1: 120,
      review_1: 20,
      prep_2: 60,
      rec_2: 300,
      review_2: 20,
      done: 0,
    };
    const nextStage = explicitNextStage || order[Math.min(order.length - 1, order.indexOf(spkStage) + 1)];
    setSpkStage(nextStage);
    setSpkSec(durations[nextStage] ?? 0);
  };

  useEffect(() => {
    if (screen !== 'exam' || currentSkill !== 'speaking' || spkStage === 'done') return;
    if (spkSec > 0) return;
    advanceSpeakingStage();
  }, [screen, currentSkill, spkStage, spkSec]);

  const handleToggleCamera = async () => {
    if (webcamStream) {
      stopCamera();
      setMediaNote('Đã tắt camera.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      setWebcamStream(stream);
      if (videoRef.current) videoRef.current.srcObject = stream;
      setMediaNote('Camera đã bật.');
    } catch {
      setMediaNote('Chưa cấp quyền camera trên trình duyệt (vẫn có thể bắt đầu thi).');
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const u = usernameInput.trim();
    const p = passwordInput.trim();
    if (u === TEACHER_ACCOUNT.username && p === TEACHER_ACCOUNT.password) {
      setCurrentUser(TEACHER_ACCOUNT);
      setLoginError('');
      setAdminTab('submissions');
      setScreen('admin');
      return;
    }
    const found = accounts.find((a) => a.username === u && a.password === p);
    if (found) {
      setCurrentUser({ ...found, role: 'student' });
      setLoginError('');
      setScreen('pretest');
    } else {
      setLoginError('Sai tài khoản hoặc mật khẩu. Vui lòng kiểm tra lại tài khoản chính thức / dự phòng.');
    }
  };

  const getPartStats = (skill, part) => {
    if (skill === 'listening' || skill === 'reading') {
      const qs = EXAM_DATA[skill].parts[part].questions;
      return { answered: qs.filter((q) => Boolean(answers[q.id])).length, total: qs.length };
    }
    if (skill === 'writing') {
      if (part === 1) {
        const items = EXAM_DATA.writing.parts[1].items;
        return { answered: items.filter((i) => (answers[i.id] || '').trim().length > 0).length, total: items.length };
      }
      return { answered: (answers['W2_NOTE'] || '').trim().length > 0 ? 1 : 0, total: 1 };
    }
    return { answered: 0, total: 0 };
  };

  const getSkillStats = (skill) => {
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

  const goToSkillPart = (targetSkill, targetPart) => {
    if (lockedSkills[targetSkill]) return;
    const curIdx = SKILL_ORDER.indexOf(currentSkill);
    const tgtIdx = SKILL_ORDER.indexOf(targetSkill);
    if (tgtIdx < curIdx) return;

    if (targetSkill === currentSkill) {
      setCurrentPart(targetPart);
      return;
    }

    const st = getSkillStats(currentSkill);
    setModalConfig({
      title: st.answered < st.total ? 'Bạn chưa trả lời hết câu hỏi của phần thi này' : 'Xác nhận chuyển kỹ năng',
      fraction: `${st.answered}/${st.total}`,
      question: `Chuyển sang kỹ năng ${targetSkill.toUpperCase()}?`,
      lockWarning: true,
      onConfirm: () => {
        const nextLocked = { ...lockedSkills };
        for (let i = 0; i < tgtIdx; i += 1) nextLocked[SKILL_ORDER[i]] = true;
        setLockedSkills(nextLocked);
        setCurrentSkill(targetSkill);
        setCurrentPart(targetPart);
        if (targetSkill === 'speaking') resetSpeakingFlow();
        setModalConfig(null);
      },
    });
  };

  const handleNextStep = () => {
    if (currentSkill === 'speaking') return;
    const maxParts = SKILL_PARTS[currentSkill];
    if (currentPart < maxParts) {
      const st = getPartStats(currentSkill, currentPart);
      if (st.answered < st.total) {
        setModalConfig({
          title: `Bạn chưa trả lời hết câu hỏi của Part ${currentPart}`,
          fraction: `${st.answered}/${st.total}`,
          question: `Bạn có muốn chuyển sang Part ${currentPart + 1}?`,
          lockWarning: false,
          onConfirm: () => {
            setCurrentPart(currentPart + 1);
            setModalConfig(null);
          },
        });
      } else {
        setCurrentPart(currentPart + 1);
      }
      return;
    }

    const nextIdx = SKILL_ORDER.indexOf(currentSkill) + 1;
    if (nextIdx < SKILL_ORDER.length) {
      const nextSkill = SKILL_ORDER[nextIdx];
      const st = getSkillStats(currentSkill);
      setModalConfig({
        title: st.answered < st.total ? 'Bạn chưa trả lời hết câu hỏi của phần thi này' : 'Hoàn thành kỹ năng',
        fraction: `${st.answered}/${st.total}`,
        question: `Chuyển sang kỹ năng ${nextSkill.toUpperCase()}?`,
        lockWarning: true,
        onConfirm: () => {
          setLockedSkills((prev) => ({ ...prev, [currentSkill]: true }));
          setCurrentSkill(nextSkill);
          setCurrentPart(1);
          if (nextSkill === 'speaking') resetSpeakingFlow();
          setModalConfig(null);
        },
      });
    }
  };

  const handleCopyAccountsList = () => {
    const listToCopy = accounts.filter((a) =>
      adminAccountFilter === 'all' ? true : a.group === adminAccountFilter
    );
    const text = listToCopy
      .map((a, idx) => `${idx + 1}. [${a.group}] SBD: ${a.sbd} | TK: ${a.username} | MK: ${a.password}`)
      .join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedAccountsToast(true);
    window.setTimeout(() => setCopiedAccountsToast(false), 2000);
  };

  const handleClearAllSubmissions = () => {
    setSubmissions([]);
    setSelectedSubmission(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY_SUBMISSIONS);
    } catch {
      // ignore
    }
  };

  const bgGradient = 'linear-gradient(135deg, #1d64a6 0%, #3a4f9f 50%, #5b3b8c 100%)';

  if (!currentUser || screen === 'login') {
    return (
      <section
        style={{
          minHeight: '100vh',
          width: '100%',
          background: bgGradient,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '28px 36px',
          boxSizing: 'border-box',
          color: '#ffffff',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
          <div
            style={{
              backgroundColor: 'rgba(255,255,255,0.16)',
              border: '1px solid rgba(255,255,255,0.28)',
              borderRadius: '8px',
              padding: '8px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '12px',
            }}
          >
            <span style={{ color: '#dbeafe' }}>Chế độ luyện tập Vercel:</span>
            <select
              value={examNumber}
              onChange={(e) => setExamNumber(e.target.value)}
              style={{
                backgroundColor: '#0f172a',
                color: '#fcd34d',
                fontWeight: 700,
                padding: '4px 8px',
                borderRadius: '4px',
                border: '1px solid rgba(255,255,255,0.25)',
                cursor: 'pointer',
              }}
            >
              <option value="01">Đề luyện tập số 01 (TEST 1 Chuẩn)</option>
              <option value="02">Đề luyện tập số 02</option>
              <option value="03">Đề luyện tập số 03</option>
            </select>
          </div>
        </div>

        <div
          style={{
            maxWidth: '900px',
            width: '100%',
            margin: '0 auto',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '48px',
            padding: '24px 0',
          }}
        >
          <div style={{ flex: '1 1 280px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <svg viewBox="0 0 120 80" style={{ width: '96px', height: '64px', marginBottom: '8px' }}>
              <polygon points="60,8 78,24 60,40 42,24" fill="#ffffff" />
              <polygon points="39,28 57,44 39,60 21,44" fill="#ffffff" opacity="0.9" />
              <polygon points="81,28 99,44 81,60 63,44" fill="#ffffff" opacity="0.9" />
            </svg>
            <div style={{ fontSize: '32px', fontWeight: 300, letterSpacing: '6px', color: '#ffffff' }}>FOBI</div>
            <div style={{ fontSize: '20px', fontWeight: 300, color: '#dbeafe', marginTop: '4px' }}>
              Language Testing System
            </div>
          </div>

          <form
            onSubmit={handleLogin}
            style={{
              flex: '1 1 320px',
              maxWidth: '400px',
              backgroundColor: 'rgba(44, 62, 117, 0.85)',
              padding: '32px',
              borderRadius: '8px',
              border: '1px solid rgba(255,255,255,0.2)',
              boxShadow: '0 20px 35px rgba(0,0,0,0.25)',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            <input
              type="text"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              placeholder="Nhập tài khoản"
              required
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                borderBottom: '1px solid rgba(191,219,254,0.7)',
                padding: '10px 4px',
                color: '#ffffff',
                fontSize: '14px',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="Nhập mật khẩu"
              required
              style={{
                width: '100%',
                background: 'transparent',
                border: 'none',
                borderBottom: '1px solid rgba(191,219,254,0.7)',
                padding: '10px 4px',
                color: '#ffffff',
                fontSize: '14px',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
            {loginError && (
              <div style={{ backgroundColor: '#e11d48', color: '#ffffff', fontSize: '12px', padding: '8px 12px', borderRadius: '4px' }}>
                {loginError}
              </div>
            )}
            <button
              type="submit"
              style={{
                width: '100%',
                backgroundColor: '#10b981',
                color: '#ffffff',
                fontWeight: 700,
                padding: '12px',
                border: 'none',
                borderRadius: '999px',
                fontSize: '14px',
                cursor: 'pointer',
                letterSpacing: '0.5px',
              }}
            >
              ĐĂNG NHẬP
            </button>
          </form>
        </div>

        <div
          style={{
            maxWidth: '960px',
            width: '100%',
            margin: '0 auto',
            borderTop: '1px solid rgba(255,255,255,0.25)',
            paddingTop: '12px',
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '12px',
            color: 'rgba(219,234,254,0.85)',
          }}
        >
          <span>Copyright FOBI, All rights reserved</span>
          <span>© 2014 - 2026 • Luyện thi B1 NNKC</span>
        </div>
      </section>
    );
  }

  // BẢNG QUẢN TRỊ CHO GIÁO VIÊN (admin)
  if (screen === 'admin') {
    const submittedUsernames = new Set(submissions.map((s) => s.username));
    const filteredAccounts = accounts.filter((a) =>
      adminAccountFilter === 'all' ? true : a.group === adminAccountFilter
    );

    return (
      <section style={{ minHeight: '100vh', width: '100%', backgroundColor: '#f1f5f9', padding: '24px 20px', boxSizing: 'border-box', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ backgroundColor: '#0f172a', color: '#ffffff', borderRadius: '10px', padding: '18px 24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
            <div>
              <h1 style={{ margin: 0, fontSize: '20px', color: '#fcd34d' }}>
                Bảng Quản Trị Giáo Viên — {currentUser.fullName}
              </h1>
              <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#cbd5e1' }}>
                Tổng 50 tài khoản (20 Chính thức + 30 Dự phòng) • Đã có <strong>{submissions.length}</strong> lượt nộp bài
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              {submissions.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearAllSubmissions}
                  style={{ backgroundColor: '#dc2626', color: '#ffffff', border: 'none', fontSize: '12px', fontWeight: 700, padding: '8px 14px', borderRadius: '6px', cursor: 'pointer' }}
                >
                  Xóa lịch sử bài nộp
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setCurrentUser(null);
                  setSelectedSubmission(null);
                  setScreen('login');
                }}
                style={{ backgroundColor: '#334155', color: '#ffffff', border: 'none', fontSize: '12px', fontWeight: 700, padding: '8px 14px', borderRadius: '6px', cursor: 'pointer' }}
              >
                Đăng xuất
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setAdminTab('submissions')}
              style={{
                padding: '10px 18px',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                backgroundColor: adminTab === 'submissions' ? '#1d4ed8' : '#ffffff',
                color: adminTab === 'submissions' ? '#ffffff' : '#1e293b',
                fontWeight: 700,
                fontSize: '13px',
                cursor: 'pointer',
              }}
            >
              Bài nộp &amp; Kiểm tra bài làm ({submissions.length})
            </button>
            <button
              type="button"
              onClick={() => setAdminTab('accounts')}
              style={{
                padding: '10px 18px',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                backgroundColor: adminTab === 'accounts' ? '#1d4ed8' : '#ffffff',
                color: adminTab === 'accounts' ? '#ffffff' : '#1e293b',
                fontWeight: 700,
                fontSize: '13px',
                cursor: 'pointer',
              }}
            >
              Danh sách 50 Tài khoản (20 Chính thức + 30 Dự phòng)
            </button>
          </div>

          {adminTab === 'submissions' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', border: '1px solid #e2e8f0', padding: '18px', overflowX: 'auto' }}>
                {submissions.length === 0 ? (
                  <div style={{ padding: '24px', textAlign: 'center', color: '#64748b', fontSize: '14px' }}>
                    Chưa có thí sinh nào nộp bài trên trình duyệt này. Khi học viên hoàn thành và bấm <strong>KẾT THÚC BÀI THI</strong>, bài làm và điểm số sẽ hiện tại đây.
                  </div>
                ) : (
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                    <thead>
                      <tr style={{ backgroundColor: '#f8fafc', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>
                        <th style={{ padding: '10px' }}>Thời gian</th>
                        <th style={{ padding: '10px' }}>Tài khoản</th>
                        <th style={{ padding: '10px' }}>SBD / Nhóm</th>
                        <th style={{ padding: '10px' }}>L</th>
                        <th style={{ padding: '10px' }}>R</th>
                        <th style={{ padding: '10px' }}>W</th>
                        <th style={{ padding: '10px' }}>S</th>
                        <th style={{ padding: '10px' }}>Tổng</th>
                        <th style={{ padding: '10px' }}>Vi phạm</th>
                        <th style={{ padding: '10px' }}>Thao tác</th>
                      </tr>
                    </thead>
                    <tbody>
                      {submissions.map((sub) => (
                        <tr key={sub.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                          <td style={{ padding: '10px', color: '#475569' }}>{sub.submittedAt}</td>
                          <td style={{ padding: '10px', fontWeight: 700, color: '#0f172a' }}>{sub.username}</td>
                          <td style={{ padding: '10px' }}>
                            {sub.sbd} <span style={{ fontSize: '11px', color: '#64748b' }}>({sub.group})</span>
                          </td>
                          <td style={{ padding: '10px' }}>{sub.scores.listeningScore}</td>
                          <td style={{ padding: '10px' }}>{sub.scores.readingScore}</td>
                          <td style={{ padding: '10px' }}>{sub.scores.writingScore}</td>
                          <td style={{ padding: '10px' }}>{sub.scores.speakingScore}</td>
                          <td style={{ padding: '10px', fontWeight: 800, color: '#1d4ed8' }}>{sub.scores.totalScore}/100</td>
                          <td style={{ padding: '10px', color: sub.violationCount > 0 ? '#dc2626' : '#16a34a', fontWeight: 700 }}>
                            {sub.violationCount || 0}
                          </td>
                          <td style={{ padding: '10px' }}>
                            <button
                              type="button"
                              onClick={() => setSelectedSubmission(sub)}
                              style={{ backgroundColor: '#0ea5e9', color: '#ffffff', border: 'none', borderRadius: '5px', padding: '6px 12px', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
                            >
                              Check bài làm
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>

              {selectedSubmission && (
                <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', border: '2px solid #0ea5e9', padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                    <h3 style={{ margin: 0, fontSize: '16px', color: '#0f172a' }}>
                      Chi tiết bài làm — {selectedSubmission.username} ({selectedSubmission.sbd}) • Đề {selectedSubmission.examNumber}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSelectedSubmission(null)}
                      style={{ backgroundColor: '#e2e8f0', color: '#1e293b', border: 'none', borderRadius: '5px', padding: '5px 12px', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
                    >
                      Đóng
                    </button>
                  </div>

                  <div style={{ marginBottom: '14px', padding: '12px', backgroundColor: selectedSubmission.violationCount > 0 ? '#fef2f2' : '#f0fdf4', borderRadius: '6px', fontSize: '13px' }}>
                    <strong>Cảnh báo chống chụp / rời tab:</strong> {selectedSubmission.violationCount || 0} lần
                    {Array.isArray(selectedSubmission.antiCheatLogs) && selectedSubmission.antiCheatLogs.length > 0 && (
                      <ul style={{ margin: '6px 0 0 0', paddingLeft: '20px', color: '#991b1b' }}>
                        {selectedSubmission.antiCheatLogs.map((lg, i) => (
                          <li key={i}>{lg}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div style={{ marginBottom: '14px' }}>
                    <div style={{ fontWeight: 700, fontSize: '14px', color: '#b45309', marginBottom: '8px' }}>
                      Writing Part 1 (5 câu viết lại câu):
                    </div>
                    {EXAM_DATA.writing.parts[1].items.map((item) => {
                      const stuAns = (selectedSubmission.answers?.[item.id] || '').trim();
                      const ok = isRewriteCorrect(item, stuAns);
                      return (
                        <div key={item.id} style={{ padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '6px', marginBottom: '8px', fontSize: '13px' }}>
                          <div><strong>{item.first}</strong></div>
                          <div>Bài thí sinh: <strong style={{ color: ok ? '#15803d' : '#dc2626' }}>{stuAns || '(Trống)'}</strong> {ok ? '✓' : '✗'}</div>
                          <div style={{ color: '#475569' }}>Đáp án chuẩn: {item.fullAnswer}</div>
                        </div>
                      );
                    })}
                  </div>

                  <div>
                    <div style={{ fontWeight: 700, fontSize: '14px', color: '#b45309', marginBottom: '6px' }}>
                      Writing Part 2 (Short Note — {countWords(selectedSubmission.answers?.['W2_NOTE'] || '')} từ):
                    </div>
                    <div style={{ padding: '12px', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '6px', whiteSpace: 'pre-wrap', fontSize: '13.5px' }}>
                      {(selectedSubmission.answers?.['W2_NOTE'] || '').trim() || '(Chưa nhập Short Note)'}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {adminTab === 'accounts' && (
            <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', border: '1px solid #e2e8f0', padding: '18px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {[
                    { key: 'all', label: 'Tất cả (50)' },
                    { key: 'Chính thức', label: 'Chính thức (20)' },
                    { key: 'Dự phòng', label: 'Dự phòng (30)' },
                  ].map((f) => (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setAdminAccountFilter(f.key)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '6px',
                        border: '1px solid #cbd5e1',
                        backgroundColor: adminAccountFilter === f.key ? '#0f172a' : '#f8fafc',
                        color: adminAccountFilter === f.key ? '#ffffff' : '#334155',
                        fontSize: '12px',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleCopyAccountsList}
                  style={{ backgroundColor: '#10b981', color: '#ffffff', border: 'none', borderRadius: '6px', padding: '7px 14px', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}
                >
                  {copiedAccountsToast ? '✓ Đã sao chép danh sách!' : 'Sao chép danh sách TK & MK'}
                </button>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f8fafc', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>
                      <th style={{ padding: '9px' }}>STT</th>
                      <th style={{ padding: '9px' }}>Nhóm</th>
                      <th style={{ padding: '9px' }}>SBD</th>
                      <th style={{ padding: '9px' }}>Tài khoản</th>
                      <th style={{ padding: '9px' }}>Mật khẩu</th>
                      <th style={{ padding: '9px' }}>Trạng thái thi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAccounts.map((acc, idx) => {
                      const hasSubmitted = submittedUsernames.has(acc.username);
                      return (
                        <tr key={acc.username} style={{ borderBottom: '1px solid #f1f5f9' }}>
                          <td style={{ padding: '9px' }}>{idx + 1}</td>
                          <td style={{ padding: '9px' }}>
                            <span
                              style={{
                                fontSize: '11px',
                                fontWeight: 700,
                                padding: '2px 8px',
                                borderRadius: '999px',
                                backgroundColor: acc.group === 'Chính thức' ? '#dbeafe' : '#fef3c7',
                                color: acc.group === 'Chính thức' ? '#1d4ed8' : '#92400e',
                              }}
                            >
                              {acc.group}
                            </span>
                          </td>
                          <td style={{ padding: '9px', fontWeight: 600 }}>{acc.sbd}</td>
                          <td style={{ padding: '9px', fontFamily: 'monospace', fontWeight: 700 }}>{acc.username}</td>
                          <td style={{ padding: '9px', fontFamily: 'monospace' }}>{acc.password}</td>
                          <td style={{ padding: '9px', fontWeight: 700, color: hasSubmitted ? '#16a34a' : '#64748b' }}>
                            {hasSubmitted ? '✓ Đã nộp bài' : 'Chưa nộp'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  if (screen === 'pretest') {
    return (
      <section
        style={{
          minHeight: '100vh',
          width: '100%',
          background: bgGradient,
          padding: '32px',
          boxSizing: 'border-box',
          color: '#ffffff',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            maxWidth: '960px',
            width: '100%',
            margin: '0 auto',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '32px',
            alignItems: 'center',
          }}
        >
          <div style={{ flex: '1 1 280px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div
              style={{
                width: '112px',
                height: '112px',
                borderRadius: '50%',
                overflow: 'hidden',
                border: '2px solid rgba(255,255,255,0.6)',
                backgroundColor: '#1e293b',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <video ref={videoRef} autoPlay playsInline muted style={{ width: '100%', height: '100%', objectFit: 'cover', display: webcamStream ? 'block' : 'none' }} />
              {!webcamStream && <span style={{ fontSize: '18px', fontWeight: 700, color: '#bae6fd' }}>{currentUser.sbd}</span>}
            </div>
            <div>
              <button
                type="button"
                onClick={handleToggleCamera}
                style={{
                  backgroundColor: '#10b981',
                  color: '#ffffff',
                  border: 'none',
                  fontSize: '12px',
                  fontWeight: 700,
                  padding: '7px 14px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                {webcamStream ? 'TẮT CAMERA' : 'BẬT CAMERA'}
              </button>
            </div>
            <div style={{ fontSize: '14px', lineHeight: 1.7 }}>
              <div>Thí sinh: <strong>{currentUser.username}</strong> ({currentUser.group})</div>
              <div>SBD: <strong>{currentUser.sbd}</strong></div>
            </div>
            {mediaNote && <div style={{ fontSize: '12px', color: '#fde68a' }}>{mediaNote}</div>}
            <div style={{ display: 'flex', gap: '12px', paddingTop: '8px' }}>
              <button
                type="button"
                onClick={() => {
                  stopCamera();
                  setCurrentUser(null);
                  setScreen('login');
                }}
                style={{
                  background: 'transparent',
                  border: '1px solid #fbbf24',
                  color: '#fcd34d',
                  fontSize: '12px',
                  fontWeight: 700,
                  padding: '9px 20px',
                  borderRadius: '999px',
                  cursor: 'pointer',
                }}
              >
                ĐĂNG XUẤT
              </button>
              <button
                type="button"
                onClick={() => {
                  stopCamera();
                  setViolationCount(0);
                  setAntiCheatLogs([]);
                  setAntiCheatWarning(null);
                  setLockedSkills({});
                  setCurrentSkill('listening');
                  setCurrentPart(1);
                  setScreen('exam');
                }}
                style={{
                  backgroundColor: '#0ea5e9',
                  border: 'none',
                  color: '#ffffff',
                  fontSize: '12px',
                  fontWeight: 700,
                  padding: '9px 24px',
                  borderRadius: '999px',
                  cursor: 'pointer',
                }}
              >
                BẮT ĐẦU THI
              </button>
            </div>
          </div>

          <div
            style={{
              flex: '1 1 420px',
              backgroundColor: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '8px',
              padding: '24px',
              fontSize: '13px',
              lineHeight: 1.7,
            }}
          >
            <h3 style={{ margin: '0 0 8px 0', color: '#fcd34d', textDecoration: 'underline' }}>1. CẤU TRÚC BÀI THI (TEST 1)</h3>
            <ul style={{ margin: '0 0 16px 0', paddingLeft: '20px' }}>
              <li><strong>Listening (25&apos;):</strong> 20 câu (1đ/câu = 20 điểm, mỗi Part nghe 1 lần)</li>
              <li><strong>Reading (45&apos;):</strong> 20 câu (1.5đ/câu = 30 điểm)</li>
              <li><strong>Writing (25&apos;):</strong> Viết lại câu 5 câu (2đ/câu = 10 điểm) + Short Note (20 điểm) = 30 điểm</li>
              <li><strong>Speaking:</strong> Part 1 (2&apos;) + Part 2 (5&apos;) — Tổng 20 điểm</li>
            </ul>
            <h3 style={{ margin: '0 0 8px 0', color: '#fca5a5', textDecoration: 'underline' }}>2. QUY ĐỊNH CHỐNG GIAN LẬN / CHỤP MÀN HÌNH</h3>
            <p style={{ margin: '0 0 14px 0', color: '#fee2e2' }}>
              Không chụp màn hình, không sao chép đề, không chuyển tab hoặc mở ứng dụng khác trong suốt quá trình làm bài. Mọi thao tác vi phạm đều được hệ thống cảnh báo và ghi nhận lại.
            </p>
            <h3 style={{ margin: '0 0 8px 0', color: '#fcd34d', textDecoration: 'underline' }}>3. KIỂM TRA MICRO</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button
                type="button"
                onClick={() => setMicTesting((m) => !m)}
                style={{
                  backgroundColor: '#f59e0b',
                  border: 'none',
                  color: '#ffffff',
                  fontSize: '12px',
                  fontWeight: 700,
                  padding: '7px 16px',
                  borderRadius: '999px',
                  cursor: 'pointer',
                }}
              >
                {micTesting ? 'Dừng kiểm tra' : 'Thu âm thử'}
              </button>
              <span style={{ fontSize: '12px', color: '#dbeafe' }}>
                {micTesting ? 'Đang kiểm tra mức tín hiệu micro...' : 'Nhấn nút để kiểm tra micro trước khi vào phòng thi.'}
              </span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (screen === 'result' && resultData) {
    const cards = [
      { label: 'LISTENING', score: `${resultData.listeningScore}/20`, sub: `1đ/câu • Đúng ${resultData.lCorrect}/${resultData.lTotal} câu`, color: '#2563eb' },
      { label: 'READING', score: `${resultData.readingScore}/30`, sub: `1.5đ/câu • Đúng ${resultData.rCorrect}/${resultData.rTotal} câu`, color: '#4f46e5' },
      { label: 'WRITING', score: `${resultData.writingScore}/30`, sub: `Viết lại câu: ${resultData.w1Score}/10 (${resultData.w1Correct}/5) • Note: ${resultData.w2Score}/20 (${resultData.words} từ)`, color: '#d97706' },
      { label: 'SPEAKING', score: `${resultData.speakingScore}/20`, sub: 'Tổng điểm phần nói: 20 điểm', color: '#059669' },
    ];

    const reviewTabs = [
      { id: 'listening', label: 'Đáp án & Giải thích Listening (20 câu)' },
      { id: 'reading', label: 'Đáp án & Giải thích Reading (20 câu)' },
      { id: 'writing', label: 'Đáp án & Bài mẫu Writing' },
      { id: 'speaking', label: 'Bài mẫu gợi ý Speaking' },
    ];

    return (
      <section style={{ minHeight: '100vh', width: '100%', backgroundColor: '#f1f5f9', padding: '28px 20px', boxSizing: 'border-box', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        <div style={{ maxWidth: '1040px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', border: '1px solid #e2e8f0', padding: '20px 24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
            <div>
              <h1 style={{ margin: 0, fontSize: '20px', color: '#0f172a' }}>
                Kết Quả Bài Thi — Đề số {examNumber} (Tổng: {resultData.totalScore}/100)
              </h1>
              <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#64748b' }}>
                Thí sinh: <strong>{currentUser.username}</strong> ({currentUser.sbd}) • Cảnh báo vi phạm: <strong style={{ color: violationCount > 0 ? '#dc2626' : '#16a34a' }}>{violationCount}</strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setAudioPlayedParts({});
                setViolationCount(0);
                setAntiCheatLogs([]);
                setResultData(null);
                setScreen('login');
              }}
              style={{ backgroundColor: '#1e293b', color: '#ffffff', border: 'none', fontSize: '12px', fontWeight: 700, padding: '10px 16px', borderRadius: '6px', cursor: 'pointer' }}
            >
              Làm lại từ đầu
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            {cards.map((c) => (
              <div key={c.label} style={{ backgroundColor: '#ffffff', borderRadius: '10px', padding: '20px', borderTop: `4px solid ${c.color}`, boxShadow: '0 2px 6px rgba(0,0,0,0.05)' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#64748b' }}>{c.label}</div>
                <div style={{ fontSize: '28px', fontWeight: 800, color: c.color, margin: '8px 0 6px 0' }}>{c.score}</div>
                <div style={{ fontSize: '12px', color: '#475569', lineHeight: 1.5 }}>{c.sub}</div>
              </div>
            ))}
          </div>

          <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 2px 6px rgba(0,0,0,0.04)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
              {reviewTabs.map((t) => {
                const active = reviewTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setReviewTab(t.id)}
                    style={{
                      padding: '13px 18px',
                      border: 'none',
                      borderBottom: active ? '3px solid #2563eb' : '3px solid transparent',
                      backgroundColor: active ? '#ffffff' : 'transparent',
                      color: active ? '#1d4ed8' : '#475569',
                      fontWeight: active ? 700 : 600,
                      fontSize: '13px',
                      cursor: 'pointer',
                    }}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {reviewTab === 'listening' &&
                Object.entries(EXAM_DATA.listening.parts).map(([partKey, partObj]) => (
                  <div key={partKey} style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '18px' }}>
                    <h3 style={{ margin: '0 0 12px 0', fontSize: '15px', color: '#1e40af' }}>{partObj.title}</h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {partObj.questions.map((q) => {
                        const userAns = answers[q.id] || 'Chưa chọn';
                        const isOk = userAns === q.answer;
                        const correctLabel = q.textOptions
                          ? `${q.answer}. ${q.textOptions.find((o) => o.key === q.answer)?.text || ''}`
                          : q.answer;
                        return (
                          <div
                            key={q.id}
                            style={{
                              backgroundColor: isOk ? '#f0fdf4' : '#fef2f2',
                              border: `1px solid ${isOk ? '#bbf7d0' : '#fecaca'}`,
                              borderRadius: '6px',
                              padding: '12px 14px',
                              fontSize: '13.5px',
                            }}
                          >
                            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '8px', marginBottom: '6px' }}>
                              <strong style={{ color: '#0f172a' }}>
                                Câu {q.number}: {q.text}
                              </strong>
                              <span
                                style={{
                                  fontSize: '12px',
                                  fontWeight: 700,
                                  padding: '2px 8px',
                                  borderRadius: '999px',
                                  backgroundColor: isOk ? '#16a34a' : '#dc2626',
                                  color: '#ffffff',
                                }}
                              >
                                {isOk ? '✓ Đúng (+1đ)' : '✗ Sai (0đ)'}
                              </span>
                            </div>
                            <div style={{ marginBottom: '4px', color: '#334155' }}>
                              Bạn chọn: <strong>{userAns}</strong> • Đáp án đúng: <strong style={{ color: '#15803d' }}>{correctLabel}</strong>
                            </div>
                            <div style={{ color: '#1e293b', lineHeight: 1.55 }}>
                              <strong>Giải thích:</strong> {q.explanation}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {partObj.script && (
                      <details style={{ marginTop: '14px', backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '6px', padding: '10px 14px' }}>
                        <summary style={{ cursor: 'pointer', fontWeight: 700, fontSize: '13px', color: '#0f172a' }}>
                          Xem Audio Script (Tapescript) — Part {partKey}
                        </summary>
                        <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit', fontSize: '13px', color: '#334155', lineHeight: 1.65, margin: '10px 0 0 0' }}>
                          {partObj.script}
                        </pre>
                      </details>
                    )}
                  </div>
                ))}

              {reviewTab === 'reading' &&
                Object.entries(EXAM_DATA.reading.parts).map(([partKey, partObj]) => (
                  <div key={partKey} style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '18px' }}>
                    <h3 style={{ margin: '0 0 12px 0', fontSize: '15px', color: '#4338ca' }}>{partObj.title}</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {partObj.questions.map((q) => {
                        const userAns = answers[q.id] || 'Chưa chọn';
                        const isOk = userAns === q.answer;
                        const correctOpt = q.textOptions.find((o) => o.key === q.answer);
                        return (
                          <div
                            key={q.id}
                            style={{
                              backgroundColor: isOk ? '#f0fdf4' : '#fef2f2',
                              border: `1px solid ${isOk ? '#bbf7d0' : '#fecaca'}`,
                              borderRadius: '6px',
                              padding: '12px 14px',
                              fontSize: '13.5px',
                            }}
                          >
                            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '8px', marginBottom: '6px' }}>
                              <strong style={{ color: '#0f172a' }}>
                                Câu {q.number}: {q.text}
                              </strong>
                              <span
                                style={{
                                  fontSize: '12px',
                                  fontWeight: 700,
                                  padding: '2px 8px',
                                  borderRadius: '999px',
                                  backgroundColor: isOk ? '#16a34a' : '#dc2626',
                                  color: '#ffffff',
                                }}
                              >
                                {isOk ? '✓ Đúng (+1.5đ)' : '✗ Sai (0đ)'}
                              </span>
                            </div>
                            <div style={{ marginBottom: '4px', color: '#334155' }}>
                              Bạn chọn: <strong>{userAns}</strong> • Đáp án đúng:{' '}
                              <strong style={{ color: '#15803d' }}>
                                {q.answer}. {correctOpt?.text}
                              </strong>
                            </div>
                            <div style={{ color: '#1e293b', lineHeight: 1.55 }}>
                              <strong>Giải thích:</strong> {q.explanation}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}

              {reviewTab === 'writing' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '18px' }}>
                    <h3 style={{ margin: '0 0 12px 0', fontSize: '15px', color: '#b45309' }}>
                      Part 1: Viết lại câu (2 điểm/câu • Tổng 10 điểm)
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {EXAM_DATA.writing.parts[1].items.map((item) => {
                        const userVal = (answers[item.id] || '').trim();
                        const isOk = isRewriteCorrect(item, userVal);
                        return (
                          <div
                            key={item.id}
                            style={{
                              backgroundColor: isOk ? '#f0fdf4' : '#fffbeb',
                              border: `1px solid ${isOk ? '#bbf7d0' : '#fde68a'}`,
                              borderRadius: '6px',
                              padding: '12px 14px',
                              fontSize: '13.5px',
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                              <strong style={{ color: '#0f172a' }}>{item.first}</strong>
                              <span
                                style={{
                                  fontSize: '12px',
                                  fontWeight: 700,
                                  padding: '2px 8px',
                                  borderRadius: '999px',
                                  backgroundColor: isOk ? '#16a34a' : '#d97706',
                                  color: '#ffffff',
                                }}
                              >
                                {isOk ? '✓ Đúng (+2đ)' : 'Cần đối chiếu (0đ)'}
                              </span>
                            </div>
                            <div style={{ color: '#475569', marginBottom: '4px' }}>{item.starterLine}</div>
                            <div style={{ color: '#334155', marginBottom: '4px' }}>
                              Bài làm của bạn: <strong>{userVal || '(Bỏ trống)'}</strong>
                            </div>
                            <div style={{ color: '#15803d', fontWeight: 700, marginBottom: '4px' }}>
                              Đáp án chuẩn: {item.fullAnswer}
                            </div>
                            <div style={{ color: '#1e293b' }}>{item.grammarNote}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '18px' }}>
                    <h3 style={{ margin: '0 0 10px 0', fontSize: '15px', color: '#b45309' }}>
                      Part 2: Viết ghi chú ngắn (Short Note: 35–45 words • Tổng 20 điểm)
                    </h3>
                    <div style={{ backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '6px', padding: '12px', marginBottom: '12px', fontSize: '13.5px' }}>
                      <div style={{ fontWeight: 700, marginBottom: '4px' }}>
                        Bài làm của bạn ({resultData.words} từ):
                      </div>
                      <div style={{ whiteSpace: 'pre-wrap', color: '#0f172a' }}>
                        {(answers['W2_NOTE'] || '').trim() || '(Thí sinh chưa nhập bài viết)'}
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
                      {EXAM_DATA.writing.parts[2].sampleAnswers.map((s, idx) => (
                        <div key={idx} style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '6px', padding: '12px 14px', fontSize: '13.5px' }}>
                          <div style={{ fontWeight: 700, color: '#166534', marginBottom: '6px' }}>{s.label}</div>
                          <div style={{ whiteSpace: 'pre-line', color: '#1e293b', lineHeight: 1.6 }}>{s.text}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {reviewTab === 'speaking' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '18px' }}>
                    <h3 style={{ margin: '0 0 12px 0', fontSize: '15px', color: '#047857' }}>
                      Part 1: Phỏng vấn tương tác (2 phút) — Bài mẫu gợi ý trình độ B1
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {EXAM_DATA.speaking.part1Questions.map((item, idx) => (
                        <div key={idx} style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '12px 14px', fontSize: '13.5px' }}>
                          <div style={{ fontWeight: 700, color: '#0f172a', marginBottom: '4px' }}>{item.q}</div>
                          <div style={{ color: '#1e293b', lineHeight: 1.6 }}>
                            <strong>Gợi ý trả lời:</strong> {item.sample}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '18px' }}>
                    <h3 style={{ margin: '0 0 8px 0', fontSize: '15px', color: '#047857' }}>
                      Part 2: Nói độc thoại theo chủ đề (5 phút) — Bài mẫu gợi ý trình độ B1
                    </h3>
                    <div style={{ fontWeight: 700, fontSize: '14px', color: '#0f172a', marginBottom: '6px' }}>
                      Đề bài: {EXAM_DATA.speaking.part2Topic} ({EXAM_DATA.speaking.part2Prompts.join(' / ')})
                    </div>
                    <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '6px', padding: '14px', whiteSpace: 'pre-line', fontSize: '13.5px', color: '#1e293b', lineHeight: 1.65 }}>
                      {EXAM_DATA.speaking.part2Sample}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const skillStats = getSkillStats(currentSkill);
  const w1Stats = getPartStats('writing', 1);

  return (
    <section
      style={{
        height: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#ffffff',
        overflow: 'hidden',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        position: 'relative',
      }}
    >
      <audio ref={audioRef} preload="none" />

      <header style={{ height: '46px', backgroundColor: '#e5e7eb', borderBottom: '1px solid #cbd5e1', padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#1e293b' }}>{currentUser.username} ({currentUser.sbd})</span>
          <span style={{ fontSize: '11px', backgroundColor: '#e2e8f0', color: '#334155', fontWeight: 600, padding: '2px 8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}>
            Đề {examNumber} (TEST 1)
          </span>
          {violationCount > 0 && (
            <span style={{ fontSize: '11px', backgroundColor: '#fee2e2', color: '#b91c1c', fontWeight: 700, padding: '2px 8px', borderRadius: '999px', border: '1px solid #fca5a5' }}>
              ⚠ Cảnh báo: {violationCount}
            </span>
          )}
        </div>

        <div
          style={{
            clipPath: 'polygon(0 0, 100% 0, 96% 100%, 4% 100%)',
            background: 'linear-gradient(180deg, #4fa3e3 0%, #2d87cc 100%)',
            color: '#ffffff',
            padding: '0 36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{ fontSize: '17px', fontWeight: 800, letterSpacing: '1px', fontFamily: 'monospace' }}>
            {formatMMSS(skillRemainingSec[currentSkill])}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {currentSkill === 'speaking' ? (
            <button
              type="button"
              onClick={computeAndOpenResult}
              style={{ backgroundColor: '#e85d75', color: '#ffffff', border: 'none', fontWeight: 700, fontSize: '12px', padding: '6px 16px', borderRadius: '999px', cursor: 'pointer' }}
            >
              KẾT THÚC BÀI THI
            </button>
          ) : currentSkill === 'writing' && currentPart === 2 ? null : currentSkill === 'writing' && currentPart === 1 ? (
            <span style={{ fontSize: '13px', fontWeight: 700, color: '#334155' }}>
              ĐÃ LÀM: <strong>{w1Stats.answered}/{w1Stats.total}</strong> CÂU
            </span>
          ) : (
            <span style={{ fontSize: '13px', fontWeight: 700, color: '#334155' }}>
              ĐÃ CHỌN: <strong>{skillStats.answered}/{skillStats.total}</strong> CÂU
            </span>
          )}
        </div>
      </header>

      <main
        style={{
          flex: 1,
          overflowY: (currentSkill === 'reading' && currentPart >= 2) || (currentSkill === 'listening' && currentPart === 3) ? 'hidden' : 'auto',
          backgroundColor: '#f8fafc',
          padding: '16px 20px',
          filter: antiCheatWarning ? 'blur(8px)' : 'none',
          transition: 'filter 120ms ease',
        }}
      >
        {currentSkill === 'listening' && (() => {
          const partData = EXAM_DATA.listening.parts[currentPart];
          const playedOnce = Boolean(audioPlayedParts[currentPart]);

          const audioBar = (
            <div style={{ backgroundColor: '#231f20', color: '#ffffff', minHeight: '42px', padding: '6px 12px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px', borderRadius: '4px', marginBottom: '16px', fontSize: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button
                  type="button"
                  disabled={playedOnce}
                  onClick={() => handlePlayListeningAudio(currentPart)}
                  style={{
                    backgroundColor: playedOnce ? '#475569' : '#0ea5e9',
                    color: '#ffffff',
                    border: 'none',
                    fontWeight: 700,
                    padding: '6px 14px',
                    borderRadius: '4px',
                    cursor: playedOnce ? 'not-allowed' : 'pointer',
                  }}
                >
                  {playedOnce ? 'Đã phát (1 lần)' : '▶ Phát Audio'}
                </button>
                {audioStatusMsg && <span style={{ color: '#93c5fd' }}>{audioStatusMsg}</span>}
              </div>
              <span style={{ color: '#fcd34d' }}>Audio chỉ phát 1 lần cho mỗi Part</span>
            </div>
          );

          if (currentPart === 3) {
            return (
              <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '14px 18px', marginBottom: '12px', flexShrink: 0 }}>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#1e40af', textTransform: 'uppercase', marginBottom: '4px' }}>{partData.title}</div>
                  <p style={{ fontSize: '13px', fontWeight: 700, color: '#1e293b', margin: '0 0 10px 0' }}>{partData.instruction}</p>
                  <div style={{ backgroundColor: '#231f20', color: '#ffffff', minHeight: '40px', padding: '6px 12px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px', borderRadius: '4px', fontSize: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <button
                        type="button"
                        disabled={playedOnce}
                        onClick={() => handlePlayListeningAudio(currentPart)}
                        style={{
                          backgroundColor: playedOnce ? '#475569' : '#0ea5e9',
                          color: '#ffffff',
                          border: 'none',
                          fontWeight: 700,
                          padding: '6px 14px',
                          borderRadius: '4px',
                          cursor: playedOnce ? 'not-allowed' : 'pointer',
                        }}
                      >
                        {playedOnce ? 'Đã phát (1 lần)' : '▶ Phát Audio'}
                      </button>
                      {audioStatusMsg && <span style={{ color: '#93c5fd' }}>{audioStatusMsg}</span>}
                    </div>
                    <span style={{ color: '#fcd34d' }}>Audio chỉ phát 1 lần cho mỗi Part</span>
                  </div>
                </div>

                <div style={{ flex: 1, minHeight: 0 }}>
                  <SplitPaneLayout
                    initialLeftPct={46}
                    left={
                      <div style={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '6px', padding: '16px' }}>
                        <div style={{ fontWeight: 800, fontSize: '13px', color: '#0f172a', marginBottom: '12px', paddingBottom: '8px', borderBottom: '1px solid #e2e8f0' }}>
                          {partData.noteCardTitle}
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', color: '#1e293b', lineHeight: 1.6 }}>
                          {partData.noteCardLines.map((line, idx) => (
                            <div key={idx}>{line}</div>
                          ))}
                        </div>
                      </div>
                    }
                    right={
                      <div>
                        {partData.questions.map((q) => {
                          const selected = answers[q.id] || '';
                          return (
                            <div key={q.id} style={{ marginBottom: '16px', paddingBottom: '14px', borderBottom: '1px solid #e2e8f0' }}>
                              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                                {q.textOptions.map((opt) => {
                                  const active = selected === opt.key;
                                  return (
                                    <label
                                      key={opt.key}
                                      style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '7px',
                                        fontSize: '13px',
                                        color: '#1e293b',
                                        cursor: 'pointer',
                                        border: active ? '1.5px solid #2563eb' : '1px solid #cbd5e1',
                                        backgroundColor: active ? '#eff6ff' : '#f8fafc',
                                        borderRadius: '5px',
                                        padding: '8px 10px',
                                      }}
                                    >
                                      <input
                                        type="radio"
                                        name={q.id}
                                        value={opt.key}
                                        checked={active}
                                        onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                                      />
                                      <strong>{opt.key}.</strong>
                                      <span>{opt.text}</span>
                                    </label>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    }
                  />
                </div>
              </div>
            );
          }

          return (
            <div style={{ maxWidth: '920px', margin: '0 auto', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '20px' }}>
              <div style={{ fontSize: '12px', fontWeight: 800, color: '#1e40af', textTransform: 'uppercase', marginBottom: '4px' }}>{partData.title}</div>
              <p style={{ fontSize: '13px', fontWeight: 700, color: '#1e293b', margin: '0 0 12px 0' }}>{partData.instruction}</p>
              {audioBar}
              {partData.questions.map((q) => {
                const selected = answers[q.id] || '';
                if (q.options) {
                  return (
                    <div key={q.id} style={{ marginBottom: '22px', paddingBottom: '18px', borderBottom: '1px solid #e2e8f0' }}>
                      <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '14px', marginBottom: '10px' }}>
                        {q.number}. {q.text}
                      </div>
                      <ListeningSinglePictureBlock
                        examNumber={examNumber}
                        qNumber={q.number}
                        options={q.options}
                        selectedValue={selected}
                        onSelect={(opt) => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                      />
                    </div>
                  );
                }

                return (
                  <div key={q.id} style={{ marginBottom: '16px', paddingBottom: '14px', borderBottom: '1px solid #e2e8f0' }}>
                    <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '14px', marginBottom: '8px' }}>
                      {q.number}. {q.text}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingLeft: '12px' }}>
                      {q.textOptions.map((opt) => (
                        <label key={opt.key} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#334155', cursor: 'pointer' }}>
                          <input
                            type="radio"
                            name={q.id}
                            value={opt.key}
                            checked={selected === opt.key}
                            onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                          />
                          <strong>{opt.key}.</strong>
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
          const readingQuestions = partData.questions.map((q) => {
            const selected = answers[q.id] || '';
            return (
              <div key={q.id} style={{ marginBottom: '16px', paddingBottom: '14px', borderBottom: '1px solid #e2e8f0' }}>
                {q.noticeBox && (
                  <div style={{ maxWidth: '420px', backgroundColor: '#fffbeb', border: '2px solid #334155', padding: '12px', marginBottom: '10px', fontFamily: 'monospace', fontSize: '12px', whiteSpace: 'pre-line', color: '#0f172a' }}>
                    {q.noticeBox}
                  </div>
                )}
                <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '14px', marginBottom: '8px' }}>
                  {q.number}. {q.text}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingLeft: '12px' }}>
                  {q.textOptions.map((opt) => (
                    <label key={opt.key} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#334155', cursor: 'pointer' }}>
                      <input
                        type="radio"
                        name={q.id}
                        value={opt.key}
                        checked={selected === opt.key}
                        onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                      />
                      <strong>{opt.key}.</strong>
                      <span>{opt.text}</span>
                    </label>
                  ))}
                </div>
              </div>
            );
          });

          if (currentPart >= 2) {
            return (
              <SplitPaneLayout
                initialLeftPct={50}
                left={
                  <div>
                    <h2 style={{ margin: '0 0 4px 0', fontSize: '16px', color: '#1e40af' }}>{partData.title}</h2>
                    <p style={{ margin: '0 0 14px 0', fontSize: '13px', color: '#475569' }}>{partData.instruction}</p>
                    {partData.passageTitle && (
                      <div style={{ textAlign: 'center', fontWeight: 800, fontSize: '16px', color: '#020617', marginBottom: '10px' }}>{partData.passageTitle}</div>
                    )}
                    <div style={{ whiteSpace: 'pre-line', fontSize: '14px', color: '#1e293b', lineHeight: 1.7 }}>
                      {partData.passage}
                    </div>
                  </div>
                }
                right={<div>{readingQuestions}</div>}
              />
            );
          }

          return (
            <div style={{ maxWidth: '920px', margin: '0 auto', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '20px' }}>
              <h2 style={{ margin: '0 0 4px 0', fontSize: '16px', color: '#1e40af' }}>{partData.title}</h2>
              <p style={{ margin: '0 0 16px 0', fontSize: '13px', color: '#475569' }}>{partData.instruction}</p>
              {readingQuestions}
            </div>
          );
        })()}

        {currentSkill === 'writing' && currentPart === 1 && (
          <div style={{ maxWidth: '900px', margin: '0 auto', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '22px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <h2 style={{ margin: '0 0 4px 0', fontSize: '16px', color: '#1e40af' }}>{EXAM_DATA.writing.parts[1].title}</h2>
              <p style={{ margin: 0, fontSize: '13px', color: '#475569' }}>{EXAM_DATA.writing.parts[1].instruction}</p>
            </div>
            {EXAM_DATA.writing.parts[1].items.map((item) => (
              <div key={item.id} style={{ paddingBottom: '14px', borderBottom: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ fontSize: '14px', fontWeight: 500, color: '#1e293b' }}>{item.first}</div>
                <div style={{ fontSize: '14px', color: '#334155' }}>{item.starterLine}</div>
                <div style={{ fontSize: '12px', color: '#64748b', fontWeight: 600, marginTop: '2px' }}>Answer</div>
                <input
                  type="text"
                  value={answers[item.id] || ''}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))}
                  style={{
                    width: '100%',
                    maxWidth: '540px',
                    border: '1px solid #cbd5e1',
                    borderRadius: '3px',
                    backgroundColor: '#ffffff',
                    padding: '8px 12px',
                    fontSize: '14px',
                    color: '#0f172a',
                    outline: 'none',
                    boxSizing: 'border-box',
                    userSelect: 'text',
                    WebkitUserSelect: 'text',
                  }}
                />
              </div>
            ))}
          </div>
        )}

        {currentSkill === 'writing' && currentPart === 2 && (() => {
          const text = answers['W2_NOTE'] || '';
          const wc = countWords(text);
          const valid = wc >= 35 && wc <= 45;
          return (
            <div style={{ maxWidth: '840px', margin: '0 auto', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                <h2 style={{ margin: 0, fontSize: '16px', color: '#1e40af' }}>{EXAM_DATA.writing.parts[2].title}</h2>
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    padding: '5px 12px',
                    borderRadius: '999px',
                    backgroundColor: valid ? '#d1fae5' : '#fef3c7',
                    color: valid ? '#065f46' : '#92400e',
                    border: valid ? '1px solid #6ee7b7' : '1px solid #fcd34d',
                  }}
                >
                  Số từ: {wc} từ (35 - 45 words)
                </span>
              </div>
              <div style={{ backgroundColor: '#eff6ff', borderLeft: '4px solid #2563eb', padding: '14px', borderRadius: '0 6px 6px 0', fontSize: '14px', color: '#1e293b' }}>
                <div style={{ fontWeight: 700, color: '#172554', marginBottom: '6px' }}>{EXAM_DATA.writing.parts[2].promptTitle}</div>
                <ul style={{ margin: 0, paddingLeft: '20px' }}>
                  {EXAM_DATA.writing.parts[2].promptBullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
              <textarea
                rows={8}
                value={text}
                onChange={(e) => setAnswers((prev) => ({ ...prev, W2_NOTE: e.target.value }))}
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  border: '1px solid #cbd5e1',
                  borderRadius: '6px',
                  padding: '12px',
                  fontSize: '14px',
                  color: '#0f172a',
                  outline: 'none',
                  userSelect: 'text',
                  WebkitUserSelect: 'text',
                }}
              />
            </div>
          );
        })()}

        {currentSkill === 'speaking' && (
          <div style={{ maxWidth: '880px', margin: '0 auto', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            {spkStage === 'intro_60s' && (
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '6px', padding: '32px', display: 'flex', flexWrap: 'wrap', gap: '28px', alignItems: 'center', boxShadow: '0 4px 12px rgba(15,23,42,0.06)' }}>
                <div style={{ flex: '1 1 260px', textAlign: 'center', borderRight: '1px solid #e2e8f0', paddingRight: '24px' }}>
                  <div
                    style={{
                      width: '86px',
                      height: '86px',
                      margin: '0 auto 12px auto',
                      borderRadius: '50%',
                      backgroundColor: '#e0f2fe',
                      border: '2px solid #0284c7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '42px',
                    }}
                  >
                    🎧
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '12px', color: '#0f172a', letterSpacing: '0.2px' }}>
                    BẠN ĐEO TAI NGHE ĐỂ LÀM BÀI THI NÓI
                  </div>
                  <div style={{ fontSize: '12px', color: '#1e293b', marginTop: '8px', lineHeight: 1.45 }}>
                    BẠN CÓ 60s ĐỂ CHUẨN BỊ VÀ ĐỌC HƯỚNG DẪN BÊN PHẢI
                  </div>
                  <div style={{ fontSize: '42px', fontWeight: 700, color: '#ef4444', marginTop: '10px', fontFamily: 'monospace' }}>
                    {spkSec}s
                  </div>
                  <button
                    type="button"
                    onClick={() => advanceSpeakingStage('prep_10s')}
                    style={{ marginTop: '10px', fontSize: '11px', backgroundColor: '#e2e8f0', border: 'none', color: '#1e293b', fontWeight: 700, padding: '5px 12px', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    Bỏ qua 60s chuẩn bị »
                  </button>
                </div>

                <div style={{ flex: '1 1 380px', fontSize: '13px', color: '#1e293b', lineHeight: 1.7 }}>
                  <h2 style={{ margin: '0 0 12px 0', fontSize: '26px', fontWeight: 400, color: '#0f172a', borderBottom: '1px solid #e2e8f0', paddingBottom: '8px' }}>
                    LƯU Ý
                  </h2>
                  <p style={{ margin: '6px 0' }}>- BẠN ĐANG TRONG KỸ NĂNG NÓI.</p>
                  <p style={{ margin: '6px 0' }}>- PHẦN THI NÓI BAO GỒM 2 PHẦN (PART 1: 2 PHÚT &amp; PART 2: 5 PHÚT).</p>
                  <p style={{ margin: '6px 0' }}>- HỆ THỐNG SẼ TỰ ĐỘNG ĐẾM NGƯỢC CHUẨN BỊ VÀ THU ÂM BÀI NÓI CỦA THÍ SINH TUẦN TỰ CHO ĐẾN HẾT.</p>
                  <p style={{ margin: '6px 0' }}>- TRONG QUÁ TRÌNH LÀM BÀI NÓI, KHÔNG THAO TÁC VỚI HỆ THỐNG BẰNG CHUỘT VÀ BÀN PHÍM.</p>
                </div>
              </div>
            )}

            {spkStage === 'prep_10s' && (
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '6px', padding: '44px 24px', textAlign: 'center', boxShadow: '0 4px 12px rgba(15,23,42,0.06)' }}>
                <div style={{ fontSize: '34px', fontWeight: 800, color: '#0f172a', letterSpacing: '0.5px' }}>
                  THÍ SINH CÓ 10s ĐỂ CHUẨN BỊ
                </div>
                <div style={{ fontSize: '46px', fontWeight: 700, color: '#ef4444', marginTop: '14px', fontFamily: 'monospace' }}>
                  {spkSec}s
                </div>
                <button
                  type="button"
                  onClick={() => advanceSpeakingStage('rec_1')}
                  style={{ marginTop: '16px', fontSize: '11px', backgroundColor: '#e2e8f0', border: 'none', color: '#1e293b', fontWeight: 700, padding: '5px 14px', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Bắt đầu thu âm ngay »
                </button>
              </div>
            )}

            {spkStage === 'rec_1' && (
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '4px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(15,23,42,0.06)' }}>
                <div style={{ backgroundColor: '#9e0b3a', color: '#ffffff', padding: '7px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', fontWeight: 700 }}>
                  <span>BÀI NÓI SỐ 1 ĐANG ĐƯỢC THU ÂM TRỰC TIẾP!</span>
                  <span style={{ fontFamily: 'monospace' }}>{spkSec}s</span>
                </div>

                <LiveRecordingWaveStrip active />

                <div style={{ backgroundColor: '#9e0b3a', color: '#ffffff', padding: '6px 14px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', fontSize: '11px' }}>
                  <button
                    type="button"
                    onClick={() => advanceSpeakingStage('review_1')}
                    style={{ backgroundColor: '#c84b65', color: '#ffffff', border: 'none', fontWeight: 700, fontSize: '11px', padding: '4px 12px', borderRadius: '3px', cursor: 'pointer' }}
                  >
                    DỪNG THU
                  </button>
                  <span style={{ fontWeight: 600 }}>(CHỈ BẤM DỪNG THU KHI ĐÃ HOÀN THÀNH BÀI TRẢ LỜI CỦA MÌNH)</span>
                </div>

                <div style={{ padding: '20px 24px', fontSize: '13px', color: '#1e293b', lineHeight: 1.7 }}>
                  <div style={{ fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>1. Part 1 (2 phút)</div>
                  {EXAM_DATA.speaking.part1Questions.map((item, idx) => (
                    <div key={idx} style={{ paddingLeft: '8px' }}>{item.q}</div>
                  ))}
                </div>
              </div>
            )}

            {spkStage === 'review_1' && (
              <PlaybackReviewBar speechNum={1} reviewSec={spkSec} onContinue={() => advanceSpeakingStage('prep_2')} />
            )}

            {spkStage === 'prep_2' && (
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '6px', padding: '32px', boxShadow: '0 4px 12px rgba(15,23,42,0.06)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a' }}>CHUẨN BỊ BÀI NÓI SỐ 2 (PART 2 - 5 PHÚT)</span>
                  <span style={{ fontSize: '28px', fontWeight: 800, color: '#ef4444', fontFamily: 'monospace' }}>{spkSec}s</span>
                </div>
                <div style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '16px', fontSize: '14px', color: '#1e293b' }}>
                  <div style={{ fontWeight: 700, marginBottom: '8px' }}>{EXAM_DATA.speaking.part2Topic}</div>
                  <ul style={{ margin: 0, paddingLeft: '20px', lineHeight: 1.7 }}>
                    {EXAM_DATA.speaking.part2Prompts.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => advanceSpeakingStage('rec_2')}
                  style={{ marginTop: '14px', backgroundColor: '#25a59a', color: '#ffffff', border: 'none', fontWeight: 700, fontSize: '12px', padding: '8px 18px', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Bắt đầu thu âm Bài nói số 2 »
                </button>
              </div>
            )}

            {spkStage === 'rec_2' && (
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '4px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(15,23,42,0.06)' }}>
                <div style={{ backgroundColor: '#9e0b3a', color: '#ffffff', padding: '7px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', fontWeight: 700 }}>
                  <span>BÀI NÓI SỐ 2 ĐANG ĐƯỢC THU ÂM TRỰC TIẾP!</span>
                  <span style={{ fontFamily: 'monospace' }}>{spkSec}s</span>
                </div>

                <LiveRecordingWaveStrip active />

                <div style={{ backgroundColor: '#9e0b3a', color: '#ffffff', padding: '6px 14px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', fontSize: '11px' }}>
                  <button
                    type="button"
                    onClick={() => advanceSpeakingStage('review_2')}
                    style={{ backgroundColor: '#c84b65', color: '#ffffff', border: 'none', fontWeight: 700, fontSize: '11px', padding: '4px 12px', borderRadius: '3px', cursor: 'pointer' }}
                  >
                    DỪNG THU
                  </button>
                  <span style={{ fontWeight: 600 }}>(CHỈ BẤM DỪNG THU KHI ĐÃ HOÀN THÀNH BÀI TRẢ LỜI CỦA MÌNH)</span>
                </div>

                <div style={{ padding: '20px 24px', fontSize: '13px', color: '#1e293b', lineHeight: 1.7 }}>
                  <div style={{ fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>2. Part 2 (5 phút)</div>
                  <div style={{ fontWeight: 600, marginBottom: '6px' }}>{EXAM_DATA.speaking.part2Topic}</div>
                  <ul style={{ margin: 0, paddingLeft: '20px' }}>
                    {EXAM_DATA.speaking.part2Prompts.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {spkStage === 'review_2' && (
              <PlaybackReviewBar speechNum={2} reviewSec={spkSec} onContinue={() => advanceSpeakingStage('done')} />
            )}

            {spkStage === 'done' && (
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '6px', padding: '40px 24px', textAlign: 'center', boxShadow: '0 4px 12px rgba(15,23,42,0.06)' }}>
                <div style={{ fontSize: '20px', fontWeight: 700, color: '#0f172a', marginBottom: '12px' }}>
                  CHÚC MỪNG BẠN ĐÃ HOÀN THÀNH BÀI THI CỦA MÌNH.
                </div>
                <div style={{ fontSize: '15px', fontWeight: 600, color: '#1e293b', marginBottom: '20px' }}>
                  NHẤN VÀO NÚT{' '}
                  <button
                    type="button"
                    onClick={computeAndOpenResult}
                    style={{ backgroundColor: '#e85d75', color: '#ffffff', border: 'none', fontWeight: 700, fontSize: '12px', padding: '5px 12px', borderRadius: '4px', cursor: 'pointer', verticalAlign: 'middle' }}
                  >
                    KẾT THÚC BÀI THI
                  </button>{' '}
                  PHÍA TRÊN BÊN PHẢI ĐỂ KẾT THÚC.
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <footer style={{ height: '54px', backgroundColor: '#e5e7eb', borderTop: '1px solid #cbd5e1', padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', overflowX: 'auto', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'nowrap' }}>
          {SKILL_ORDER.map((sk) => {
            const partsCount = SKILL_PARTS[sk];
            const isLocked = Boolean(lockedSkills[sk]);
            const isCurSkill = currentSkill === sk;
            return (
              <div key={sk} style={{ display: 'inline-flex', alignItems: 'stretch', border: '1px solid #64748b', backgroundColor: '#ffffff', height: '36px', borderRadius: '3px', overflow: 'hidden', flexShrink: 0 }}>
                <div
                  style={{
                    minWidth: '68px',
                    padding: '0 8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '11px',
                    fontWeight: 700,
                    textTransform: 'capitalize',
                    color: '#ffffff',
                    backgroundColor: isLocked ? '#94a3b8' : isCurSkill ? '#2f3363' : '#7c7f99',
                  }}
                >
                  {sk}
                </div>
                {Array.from({ length: partsCount }, (_, idx) => idx + 1).map((p) => {
                  const active = isCurSkill && currentPart === p;
                  return (
                    <button
                      key={p}
                      type="button"
                      disabled={isLocked}
                      onClick={() => goToSkillPart(sk, p)}
                      style={{
                        padding: '0 10px',
                        fontSize: '12px',
                        border: 'none',
                        borderLeft: '1px solid #94a3b8',
                        cursor: isLocked ? 'not-allowed' : 'pointer',
                        backgroundColor: active ? '#e65100' : '#f9fafb',
                        color: active ? '#ffffff' : '#374151',
                        fontWeight: active ? 700 : 400,
                      }}
                    >
                      {sk === 'speaking' ? 'Speaking' : `Part ${p}`}
                    </button>
                  );
                })}
              </div>
            );
          })}

          {currentSkill !== 'speaking' && (
            <button
              type="button"
              onClick={handleNextStep}
              style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#22b8cf', border: '2px solid #1d4ed8', color: '#ffffff', fontWeight: 700, fontSize: '16px', cursor: 'pointer', flexShrink: 0 }}
            >
              ›
            </button>
          )}
        </div>

        {currentSkill !== 'speaking' && (
          <button
            type="button"
            onClick={() => {
              setSaveToast(true);
              window.setTimeout(() => setSaveToast(false), 1800);
            }}
            style={{ backgroundColor: '#e85d75', color: '#ffffff', border: 'none', fontWeight: 700, fontSize: '12px', padding: '7px 16px', borderRadius: '999px', cursor: 'pointer', flexShrink: 0 }}
          >
            LƯU BÀI
          </button>
        )}
      </footer>

      {antiCheatWarning && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(127, 29, 29, 0.82)',
            zIndex: 70,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              border: '3px solid #dc2626',
              borderRadius: '10px',
              maxWidth: '460px',
              width: '100%',
              padding: '24px',
              textAlign: 'center',
              boxShadow: '0 24px 40px rgba(0,0,0,0.35)',
            }}
          >
            <div style={{ fontSize: '18px', fontWeight: 800, color: '#dc2626', marginBottom: '10px' }}>
              ⚠ CẢNH BÁO VI PHẠM QUY CHẾ THI
            </div>
            <p style={{ margin: '0 0 8px 0', fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>
              {antiCheatWarning.reason}
            </p>
            <p style={{ margin: '0 0 14px 0', fontSize: '13px', color: '#475569', lineHeight: 1.55 }}>
              Hệ thống không cho phép chụp màn hình, sao chép hoặc rời tab khi làm bài. Lần vi phạm thứ <strong>{violationCount}</strong> lúc <strong>{antiCheatWarning.timeStr}</strong> đã được ghi nhận cho giáo viên.
            </p>
            <button
              type="button"
              onClick={() => setAntiCheatWarning(null)}
              style={{
                backgroundColor: '#dc2626',
                color: '#ffffff',
                border: 'none',
                borderRadius: '999px',
                padding: '9px 24px',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Tôi đã hiểu &amp; quay lại làm bài
            </button>
          </div>
        </div>
      )}

      {saveToast && (
        <div style={{ position: 'fixed', top: '64px', left: '50%', transform: 'translateX(-50%)', zIndex: 50, backgroundColor: '#43a047', color: '#ffffff', padding: '8px 20px', borderRadius: '4px', fontSize: '13px', fontWeight: 700 }}>
          ✔ Phần thi đã được lưu!
        </div>
      )}

      {modalConfig && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.45)', zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', maxWidth: '420px', width: '100%', padding: '24px', textAlign: 'center', boxShadow: '0 20px 30px rgba(0,0,0,0.2)' }}>
            <h3 style={{ margin: '0 0 12px 0', fontSize: '16px', color: '#e85d75' }}>{modalConfig.title}</h3>
            <div style={{ fontSize: '28px', fontWeight: 800, color: '#e85d75', marginBottom: '12px' }}>{modalConfig.fraction}</div>
            <p style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>{modalConfig.question}</p>
            {modalConfig.lockWarning && (
              <p style={{ margin: '0 0 16px 0', fontSize: '12px', fontStyle: 'italic', color: '#dc2626' }}>
                Lưu ý: sau khi chuyển sang kỹ năng tiếp theo, bạn sẽ không quay lại kỹ năng trước đó được nữa.
              </p>
            )}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
              <button
                type="button"
                onClick={modalConfig.onConfirm}
                style={{ backgroundColor: '#e85d75', color: '#ffffff', border: 'none', fontSize: '12px', fontWeight: 700, padding: '8px 24px', borderRadius: '999px', cursor: 'pointer' }}
              >
                Đồng ý
              </button>
              <button
                type="button"
                onClick={() => setModalConfig(null)}
                style={{ backgroundColor: '#22b8cf', color: '#ffffff', border: 'none', fontSize: '12px', fontWeight: 700, padding: '8px 24px', borderRadius: '999px', cursor: 'pointer' }}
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

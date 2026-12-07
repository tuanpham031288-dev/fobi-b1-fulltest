export const TEST1_DATA = {
  testId: 'TEST-01',
  testTitle: 'TEST 1 — B1 NNKC FULL SIMULATION',
  listening: {
    durationSec: 1500, // 25 phút
    part1: {
      audioUrl: '/audio/part1.mp3',
      questions: [
        {
          id: 1,
          question: 'Which coat did the girl buy?',
          correct: 'B',
          options: [
            { key: 'A', img: '/images/q1a.png', caption: 'Long belted coat with large buttons' },
            { key: 'B', img: '/images/q1b.png', caption: 'Short belted coat with small buttons & fur collar' },
            { key: 'C', img: '/images/q1c.png', caption: 'Short coat with fur collar, no belt' }
          ],
          explanation: 'The girl bought a coat with a belt, but unlike the long coat she tried on earlier (which had very big buttons), the new one is not a long coat, has much smaller buttons, and features a fur collar.',
          script: 'Girl: I bought a nice coat yesterday... The new one’s got a belt, but it’s not a long coat like the other, and the buttons are much smaller. It has a fur collar, too, to keep my neck warm in the winter.'
        },
        {
          id: 2,
          question: 'Which musical instrument would the boy prefer to learn?',
          correct: 'C',
          options: [
            { key: 'A', img: '/images/q2a.png', caption: 'Grand Piano' },
            { key: 'B', img: '/images/q2b.png', caption: 'Drum Kit' },
            { key: 'C', img: '/images/q2c.png', caption: 'Acoustic Guitar' }
          ],
          explanation: 'The boy already plays the piano well and decides against drums because his parents wouldn’t be pleased if he practiced at home. He chooses the guitar instead.',
          script: 'Boy: My parents wouldn’t be pleased if I practised at home though. I think the guitar would make a better option, so I’m going for that.'
        },
        {
          id: 3,
          question: 'What does the girl miss about her old apartment?',
          correct: 'B',
          options: [
            { key: 'A', img: '/images/q3a.png', caption: 'A big fireplace in the living room' },
            { key: 'B', img: '/images/q3b.png', caption: 'Balcony view looking down at the street' },
            { key: 'C', img: '/images/q3c.png', caption: 'A large bedroom with a study desk' }
          ],
          explanation: 'She says "The view’s not so good now though" and misses being able to sit outside with a drink and look down at the street below.',
          script: 'Girl: The view’s not so good now though. We’re not so high up, and you can only see it through the windows. It was so nice to be able to sit outside with a drink and look down at what was going on in the street below.'
        },
        {
          id: 4,
          question: 'Which sport does the boy not do anymore?',
          correct: 'A',
          options: [
            { key: 'A', img: '/images/q4a.png', caption: 'Basketball' },
            { key: 'B', img: '/images/q4b.png', caption: 'Field Hockey' },
            { key: 'C', img: '/images/q4c.png', caption: 'Table Tennis' }
          ],
          explanation: 'When asked if he had a basketball match today, the boy replies, "I’ve given that up actually" because he joined the table tennis club and still plays school hockey.',
          script: 'Girl: I’m not surprised if you’ve had a basketball match today like you usually do on Saturdays. Boy: I’ve given that up actually. I joined the table tennis club a few weeks ago...'
        },
        {
          id: 5,
          question: 'Who has won the school poetry competition?',
          correct: 'C',
          options: [
            { key: 'A', img: '/images/q5a.png', caption: 'Long-haired boy in shirt and tie' },
            { key: 'B', img: '/images/q5b.png', caption: 'Boy in sweatshirt and jeans' },
            { key: 'C', img: '/images/q5c.png', caption: 'Short dark-haired boy in shirt and tie' }
          ],
          explanation: 'Richard Ellis is identified as the boy with short dark hair who always wears a shirt and tie to school.',
          script: 'Boy: Oh, is he the one with short dark hair who always wears a shirt and tie for school, even though he doesn’t need to? Girl: I’ve never seen him wear anything else.'
        },
        {
          id: 6,
          question: 'Which programme is on TV next?',
          correct: 'B',
          options: [
            { key: 'A', img: '/images/q6a.png', caption: 'Wildlife documentary on giraffes' },
            { key: 'B', img: '/images/q6b.png', caption: 'Larry Lane’s chat show' },
            { key: 'C', img: '/images/q6c.png', caption: 'Classical music concert' }
          ],
          explanation: 'The nature documentary comes up just after Larry Lane brings us his chat show in a minute or two.',
          script: 'Announcer: A new series of nature documentaries starts tonight... That’s coming up just after Larry Lane brings us his chat show in a minute or two.'
        },
        {
          id: 7,
          question: 'What present is the girl going to buy for her mum’s birthday?',
          correct: 'C',
          options: [
            { key: 'A', img: '/images/q7a.png', caption: 'A bouquet of flowers' },
            { key: 'B', img: '/images/q7b.png', caption: 'A pearl necklace' },
            { key: 'C', img: '/images/q7c.png', caption: 'A novel / book' }
          ],
          explanation: 'Dad already bought a necklace, and the boy will buy flowers. Since the girl’s dance class is near the bookshop, she will buy the book.',
          script: 'Boy: There’s that book she wants that she was telling us about yesterday... Girl: My dance class is near the bookshop, so it’ll be easy for me to call in there.'
        }
      ]
    },
    part2: {
      audioUrl: '/audio/part2.mp3',
      instruction: 'You will listen to a news report about two environmental projects. For each question, click the correct answer.',
      script: 'Today we’re looking at the world’s deserts. Nearly 30% of the world’s land is desert. While the ice in cold deserts, such as the Arctic and Antarctica, is melting, hot deserts like the Gobi Desert and the Sahara are actually getting bigger every year. Fortunately, some countries are working hard to stop this. One famous example is the Great Green Wall in China. This huge tree-planting project was started in 1978 in order to stop the Gobi Desert from growing toward the cities of northern China. Today, the forest wall has around 66 billion trees, and by 2050, it is expected to have 100 billion trees. Inspired by China, a similar project is happening around the Sahara Desert. Twenty African countries are working together to build a giant wall of trees across the continent to stop the desert from destroying people’s homes and farms. When finished, this green forest belt will be about 15 kilometres wide and an amazing 7,775 kilometres long.',
      questions: [
        {
          id: 8,
          question: 'What percentage of the Earth’s land is desert?',
          options: ['A. Nearly 33%.', 'B. Nearly 13%.', 'C. Nearly 30%.'],
          correct: 'C',
          explanation: 'Gần 30% diện tích đất liền trên Trái Đất là sa mạc ("Nearly 30% of the world’s land is desert").'
        },
        {
          id: 9,
          question: 'Why did the Chinese start planning The Green Wall?',
          options: ['A. To stop soil erosion in the cities', 'B. To prevent floods in the cities', 'C. To stop the desert growing towards the cities'],
          correct: 'C',
          explanation: 'Ngăn chặn sa mạc Gobi mở rộng tiến về phía các thành phố miền Bắc Trung Quốc ("stop the Gobi Desert from growing toward the cities of northern China").'
        },
        {
          id: 10,
          question: 'How many trees are there in the wall now?',
          options: ['A. 45 billion.', 'B. 66 billion.', 'C. 100 billion.'],
          correct: 'B',
          explanation: 'Hiện tại bức tường rừng này có khoảng 66 tỷ cây xanh ("Today, the forest wall has around 66 billion trees").'
        },
        {
          id: 11,
          question: 'How many countries are working together on the wall in Africa?',
          options: ['A. 12', 'B. 22', 'C. 20'],
          correct: 'C',
          explanation: 'Có 20 quốc gia châu Phi cùng tham gia dự án ("Twenty African countries are working together").'
        },
        {
          id: 12,
          question: 'What will the new forest stop the desert doing?',
          options: ['A. Degrading land', 'B. Destroying homes and farms', 'C. From spreading'],
          correct: 'B',
          explanation: 'Cánh rừng mới sẽ ngăn sa mạc phá hủy nhà cửa và trang trại ("stop the desert from destroying people’s homes and farms").'
        },
        {
          id: 13,
          question: 'How big will the forest across the Sahara be?',
          options: ['A. About 15km wide and 7775 km long', 'B. About 15km wide and 7715 km long', 'C. About 50km wide and 7715 km long'],
          correct: 'A',
          explanation: 'Dải rừng rộng khoảng 15 km và dài 7.775 km ("about 15 kilometres wide and an amazing 7,775 kilometres long").'
        }
      ]
    },
    part3: {
      audioUrl: '/audio/part3.mp3',
      instruction: 'You will hear a part of a training session for people who are going to work as sales assistants in a large shop. For each question, click the correct answer.',
      summaryPassage: `Training session for new sales assistants\n\n• The training manager is called Mandy (14) ..........................\n• New assistants will work on the (15) .......................... floor.\n• Part-time workers have a rest day on (16) .......................... every week.\n• Workers who live in the town can use the store’s (17) .......................... service for free, but they have to pay a (18) .......................... fee for car parking.\n• Each staff will get a discount which is (19) .......................... % and it cannot be used to (20) ..........................`,
      script: 'Morning everyone! Thanks for attending this training session at our new department store. My name’s Mandy Hickets, that’s H-I-C-K-E-T-S, and I’m your training manager... The first floor’s mainly clothing, and the ground floor, where you’ll work, is where we sell things like makeup and electrical items. Most of you are part-time staff... Your rest day is Thursday... we also operate a bus service for those nearby. There’s no charge for this. There’s also a staff car park, though you’ll need to pay a small monthly fee for this. All staff get 25% discount on certain items and services... I’m afraid there are no discounts on food, however.',
      questions: [
        {
          id: 14,
          question: 'Gap (14) — The training manager is called Mandy .........',
          options: ['A. Heckets', 'B. Hickets', 'C. Hickers'],
          correct: 'B',
          explanation: 'Người quản lý đánh vần tên mình là H-I-C-K-E-T-S ("My name’s Mandy Hickets").'
        },
        {
          id: 15,
          question: 'Gap (15) — New assistants will work on the ......... floor.',
          options: ['A. First', 'B. Ground', 'C. Top'],
          correct: 'B',
          explanation: 'Nhân viên mới sẽ làm việc ở tầng trệt ("and the ground floor, where you’ll work").'
        },
        {
          id: 16,
          question: 'Gap (16) — Part-time workers have a rest day on .........',
          options: ['A. Tuesday', 'B. Thursday', 'C. Friday'],
          correct: 'B',
          explanation: 'Ngày nghỉ cố định hàng tuần của nhân viên bán thời gian là thứ Năm ("Your rest day is Thursday").'
        },
        {
          id: 17,
          question: 'Gap (17) — Free ......... service for workers living nearby.',
          options: ['A. Train', 'B. Bus', 'C. Car park'],
          correct: 'B',
          explanation: 'Cửa hàng vận hành tuyến xe buýt miễn phí ("operate a bus service for those nearby. There’s no charge for this").'
        },
        {
          id: 18,
          question: 'Gap (18) — They have to pay a ......... fee for car parking.',
          options: ['A. Daily', 'B. Monthly', 'C. Weekly'],
          correct: 'B',
          explanation: 'Theo file audio gốc: "you’ll need to pay a small monthly fee for this" (trả phí đỗ xe hàng tháng).'
        },
        {
          id: 19,
          question: 'Gap (19) — Each staff will get a discount which is ......... %',
          options: ['A. 25%', 'B. 30%', 'C. 20%'],
          correct: 'A',
          explanation: 'Theo file audio gốc: "All staff get 25% discount on certain items and services".'
        },
        {
          id: 20,
          question: 'Gap (20) — The discount cannot be used to .........',
          options: ['A. Buy food', 'B. Have hair cut', 'C. Buy things on sale'],
          correct: 'A',
          explanation: 'Theo file audio gốc: "I’m afraid there are no discounts on food, however" (không áp dụng giảm giá cho thực phẩm).'
        }
      ]
    }
  },
  reading: {
    durationSec: 2700, // 45 phút
    part1: [
      {
        id: 21,
        label: 'Question 1',
        badgeBg: '#ed8936',
        badgeColor: '#1a202c',
        signText: 'CUSTOMER NOTICE\n\nThis lift is to be used for emergency purposes only',
        options: [
          'A. Customers are never allowed to use this lift.',
          'B. Only staff can use this lift for emergency reasons.',
          'C. You may use this lift if there is an emergency.'
        ],
        correct: 'C',
        explanation: 'Thang máy chỉ dùng cho mục đích khẩn cấp ("for emergency purposes only"), nghĩa là bạn được dùng nếu xảy ra trường hợp khẩn cấp.'
      },
      {
        id: 22,
        label: 'Question 2',
        badgeBg: '#ffffff',
        badgeColor: '#1a202c',
        signText: 'To Sarah\nI saw that English book you wanted in the library, so I borrowed it for you. I’m not going to be in our lesson this afternoon, so I’ve given it to John.\n— Lily',
        options: [
          'A. This afternoon English lesson’s cancelled.',
          'B. John is going to give Sarah a book today.',
          'C. Lily needs the English book this afternoon.'
        ],
        correct: 'B',
        explanation: 'Lily đã mượn sách giúp Sarah nhưng chiều nay nghỉ học nên đã đưa sách cho John để John chuyển lại cho Sarah.'
      },
      {
        id: 23,
        label: 'Question 3',
        badgeBg: '#f7fafc',
        badgeColor: '#1a202c',
        signText: 'Sorry, I can’t make it to band practice until 7. Go ahead and start without me.\n— Sam',
        options: [
          'A. Band practice is going to start later than planned.',
          'B. Sam wants to change the time of band practice.',
          'C. Sam is going to be late for band practice.'
        ],
        correct: 'C',
        explanation: 'Sam đến 7 giờ mới tới được buổi tập nhạc và nhắn mọi người cứ bắt đầu trước không cần đợi.'
      },
      {
        id: 24,
        label: 'Question 4',
        badgeBg: '#dbeafe',
        badgeColor: '#1a202c',
        signText: 'ATTENTION CYCLISTS\n\nPlease step off your bikes\nUse the pedestrian crossing',
        options: [
          'A. Pedestrians should be careful of bicycles.',
          'B. Cyclists must cross the road on foot.',
          'C. Cyclists should put their bikes at the pedestrian crossing.'
        ],
        correct: 'B',
        explanation: 'Người đi xe đạp phải xuống xe ("step off your bikes") và dắt bộ qua đường ở lối dành cho người đi bộ.'
      },
      {
        id: 25,
        label: 'Question 5',
        badgeBg: '#e2e8f0',
        badgeColor: '#1a202c',
        signText: 'Bag containing wallet and photos found in shop\nCall the manager on: 0321 0110',
        options: [
          'A. The manager wants to know who found the bag in the shop.',
          'B. Someone has left a bag with a wallet and some photos in a shop.',
          'C. The owner of a lost bag has left their contact number in a shop.'
        ],
        correct: 'B',
        explanation: 'Tìm thấy một chiếc túi bên trong có ví và ảnh tại cửa hàng — nghĩa là có người đã bỏ quên chiếc túi này.'
      }
    ],
    part2: {
      title: 'NATURE AND HEALTH IN MODERN CITIES',
      passage: `How do you feel about nature? After spending hours indoors, do you often like going outside for a walk? Or if you work for hours at your office desk, do you feel better when you take a break and visit your local park? Most people think that nature is good for us; it is good for our bodies and good for our brains. However, humans are spending more time inside and less time outside. For example, the number of visitors to Canada’s national parks is getting lower every year. And in countries such as the USA, only 10% of teenagers spend time outside every day. Many doctors feel that this is a problem in the twenty-first century, and that is making our physical health worse.

As a result, some doctors are studying the connection between nature and health: one example of this is the work of Dr Matilda van den Bosch in Sweden. The doctor gave people a maths test. During their test, their heart rate was faster. After the test, one group of people sat in a 3D-virtual-reality room for fifteen minutes with pictures and sounds of nature. Their heart rates were slower than people in the other group. The virtual contact with nature helped them feel more relaxed. Another good example of how nature is good for health comes from Canada. In Toronto, researchers studied about 31,000 people living in cities. Overall, they found that healthier people lived near parks.

Because of studies like these, some countries and cities want nature to be part of people’s everyday life. In Dubai, for example, there are plans for a new shopping mall with a large garden so shoppers can relax outside with trees, plants and water. In some countries, such as Switzerland, “forest schools” are popular, schoolchildren study their subjects in the forests and do lots of exercise outside. And South Korea is another good example: it has new forests near its cities and around 13 million people visit these forests every year. So, after building cities so long, it’s now time to start rebuilding nature.`,
      questions: [
        {
          id: 26,
          question: '1. What is the best title for the article?',
          options: [
            'A. Making nature part of city life.',
            'B. Nature is good for you.',
            'C. How much time we spend outdoors.',
            'D. Studies by doctors.'
          ],
          correct: 'A',
          explanation: 'Toàn bài nói về việc con người ngày càng ít ra ngoài và các giải pháp đưa thiên nhiên trở lại đời sống đô thị (Dubai, Thụy Sĩ, Hàn Quốc).'
        },
        {
          id: 27,
          question: '2. What is the main change in how people spend their time?',
          options: [
            'A. People are going to more national parks now.',
            'B. People are spending less time outdoors.',
            'C. People are spending less time with their family.',
            'D. People are spending more time using social media.'
          ],
          correct: 'B',
          explanation: 'Đoạn 1: "However, humans are spending more time inside and less time outside."'
        },
        {
          id: 28,
          question: '3. As for some doctors, what is the connection between health and nature?',
          options: [
            'A. Nature makes people more relaxed and healthier.',
            'B. Nature is bad for people’s health.',
            'C. Nature makes people’s heart rate faster.',
            'D. Nature helps people more concentrated.'
          ],
          correct: 'A',
          explanation: 'Tiếp xúc với thiên nhiên giúp nhịp tim giảm, thư giãn hơn ("helped them feel more relaxed") và người sống gần công viên khỏe mạnh hơn ("healthier people lived near parks").'
        },
        {
          id: 29,
          question: '4. In Toronto, where did healthier people live?',
          options: [
            'A. Near parks.',
            'B. Near gardens.',
            'C. In communities with many trees.',
            'D. In cities.'
          ],
          correct: 'A',
          explanation: 'Cuối đoạn 2: "In Toronto, researchers studied about 31,000 people living in cities. Overall, they found that healthier people lived near parks."'
        },
        {
          id: 30,
          question: '5. What are they going to build in Dubai?',
          options: [
            'A. New forests for people to relax in.',
            'B. A new shopping centre with lots of trees and plants outside.',
            'C. A forest school for children.',
            'D. A new shopping centre with an outdoor gym.'
          ],
          correct: 'B',
          explanation: 'Đoạn 3: "In Dubai, for example, there are plans for a new shopping mall with a large garden so shoppers can relax outside with trees, plants and water."'
        }
      ]
    },
    part3: {
      title: 'SAVED BY DOLPHIN',
      passage: `I’ve always loved the sea, and I started surfing when I was five years old. I live near the beach in California, (11) ………….. I try to get out on the waves every day.

Two months ago, I went surfing alone. It was a warm, windy day with some good waves. I was resting on my board and watching a group of bottlenose dolphins playing in the surf a short distance away, when suddenly a great white shark (12) ………….. It was huge, but it moved so fast that I didn’t see it coming.

The shark tried to bite me, but it couldn’t get its teeth around me and the board. It tore a big chunk out of the board, (13) ………….. I wasn’t hurt that time. Then the shark came at me again. This time, it bit my leg and pulled me (14) ………….. my surfboard. I stayed calm even though I knew the next bite was probably seconds away. But the next bite never came. I looked up and saw the bottlenose dolphins swimming around me. (15) ………….. formed a circle around me and my surfboard, so the shark couldn’t get near me. I was amazed. It was like something out of a film.

I knew a lot of stories about dolphins helping humans, but I never really believed them (16) ………….. it happened to me. Dolphins are very intelligent and they knew what to do to help me stay safe. They stayed close to me until I (17) ………….. to get back on my board and catch a wave back to the shore, where I collapsed with relief. Someone who was at the beach called an ambulance, and I was (18) ………….. to hospital.

Six weeks (19) ………….. I was back on my surfboard. I won’t give up my favourite activity. I’m not angry with the shark. I know I was in his home. And he was protecting (20) ………….. I’ll always be grateful to the dolphins. They saved my life.`,
      questions: [
        { id: 31, label: 'Gap (11)', options: ['A. though', 'B. even', 'C. because', 'D. so'], correct: 'D', explanation: 'Liên từ chỉ kết quả ("vì vậy"): sống gần biển nên ngày nào cũng ra lướt sóng.' },
        { id: 32, label: 'Gap (12)', options: ['A. was appearing', 'B. appeared', 'C. happened', 'D. was happening'], correct: 'B', explanation: 'Hành động bất ngờ xen vào trong quá khứ dùng Quá khứ đơn: appeared.' },
        { id: 33, label: 'Gap (13)', options: ['A. as', 'B. however', 'C. for', 'D. but'], correct: 'D', explanation: 'Liên từ nối 2 mệnh đề tương phản ("nhưng"): cắn vỡ ván nhưng tôi không bị thương.' },
        { id: 34, label: 'Gap (14)', options: ['A. over', 'B. off', 'C. along', 'D. down'], correct: 'B', explanation: 'Cụm "pull someone off something": kéo ngã văng ra khỏi tấm ván.' },
        { id: 35, label: 'Gap (15)', options: ['A. they', 'B. it', 'C. we', 'D. them'], correct: 'A', explanation: 'Đại từ chủ ngữ số nhiều thay thế cho "the bottlenose dolphins".' },
        { id: 36, label: 'Gap (16)', options: ['A. until', 'B. since', 'C. when', 'D. for'], correct: 'A', explanation: 'Cấu trúc "never ... until": chưa bao giờ tin cho đến khi tự mình trải qua.' },
        { id: 37, label: 'Gap (17)', options: ['A. succeeded', 'B. could', 'C. went', 'D. managed'], correct: 'D', explanation: 'Cấu trúc "manage to V": xoay xở làm được việc gì khó.' },
        { id: 38, label: 'Gap (18)', options: ['A. took', 'B. drove', 'C. drive', 'D. taken'], correct: 'D', explanation: 'Câu bị động quá khứ đơn ("was taken to hospital").' },
        { id: 39, label: 'Gap (19)', options: ['A. later', 'B. before', 'C. then', 'D. after'], correct: 'A', explanation: 'Khoảng thời gian + later ("Six weeks later": 6 tuần sau đó).' },
        { id: 40, label: 'Gap (20)', options: ['A. them', 'B. him', 'C. me', 'D. it'], correct: 'D', explanation: 'Đại từ tân ngữ số ít thay thế cho "his home" (lãnh thổ của con cá mập).' }
      ]
    }
  },
  writing: {
    durationSec: 1500, // 25 phút
    part1: [
      {
        id: 1,
        original: 'Travelling by cars is safer than travelling by motorbike.',
        prefix: 'Travelling by motorbike is',
        suffix: 'travelling by cars.',
        sampleAnswer: 'not as safe as / not so safe as / less safe than',
        grammarNote: 'So sánh hơn chuyển sang so sánh không bằng (not as/so + adj + as) hoặc so sánh kém hơn (less + adj + than).'
      },
      {
        id: 2,
        original: 'I started learning English when I was in Grade 3.',
        prefix: 'I have',
        suffix: 'Grade 3.',
        sampleAnswer: 'learnt English since I was in / learned English since I was in / been learning English since I was in / learnt English since / learned English since',
        grammarNote: 'Quá khứ đơn (started + V-ing + when) chuyển sang Hiện tại hoàn thành (have/has + V3/ed + since).'
      },
      {
        id: 3,
        original: 'They have a daughter. She is a doctor.',
        prefix: 'They have',
        suffix: 'doctor.',
        sampleAnswer: 'a daughter who is a / a daughter that is a',
        grammarNote: 'Mệnh đề quan hệ xác định dùng đại từ quan hệ who/that thay cho danh từ chỉ người.'
      },
      {
        id: 4,
        original: 'People use public transport a lot in my country.',
        prefix: 'Public transport',
        suffix: 'in my country.',
        sampleAnswer: 'is used a lot',
        grammarNote: 'Câu bị động thì Hiện tại đơn (is/am/are + V3/ed).'
      },
      {
        id: 5,
        original: 'Don’t sit outside in the sun for a long time, or you will get sunburnt.',
        prefix: 'If you',
        suffix: ', you will get sunburnt.',
        sampleAnswer: 'sit outside in the sun for a long time',
        grammarNote: 'Câu điều kiện loại 1 (If + S + V(s/es), S + will + V-inf).'
      }
    ],
    part2: {
      prompt: `You were not able to meet your friend yesterday to go on a picnic together. In your note, you should:\n- Apologise for not meeting your friend.\n- Explain why you could not meet your friend.\n- Suggest when to meet next.\n\nWrite 35 – 45 words on your answer sheet.`,
      sampleAnswer: `Hi Peter,\nI'm really sorry I couldn't meet you for our picnic yesterday. My motorbike broke down on the way, and I had to take it to the repair shop. Are you free this Sunday morning? Let's go then!\nBest,\nTuan`
    }
  },
  speaking: {
    durationSec: 420, // 7 phút
    part1: [
      {
        q: '1. How do you usually spend your free time?',
        sample: 'In my free time, I usually enjoy relaxing at home by listening to music or watching English movies to improve my listening skills. On weekends, I often hang out with my close friends at a local coffee shop or take a walk in the park.'
      },
      {
        q: '2. How often do you do exercise?',
        sample: 'I try to exercise at least three or four times a week. Usually, I go jogging for about thirty minutes in the early morning before work because it helps me feel energetic and stay focused throughout the day.'
      },
      {
        q: '3. Are you reading any good books at the moment?',
        sample: 'Yes, I am currently reading a self-help book called Atomic Habits. It gives very practical advice on how to build good daily routines and break bad habits. I usually read a few pages every night before going to bed.'
      },
      {
        q: '4. Where are you planning to go this year?',
        sample: 'This summer, I’m planning to take a short trip to Da Nang with my family. We want to spend a few days relaxing on the beach, enjoying fresh seafood, and visiting Ba Na Hills together.'
      }
    ],
    part2: {
      prompt: `Talk about an effective activity to keep fit.\nYou should say:\n- What it is\n- Why it is effective\n- How you like it`,
      sample: `Today, I would like to talk about jogging, which is one of the most effective activities to keep fit.\n\nJogging is simply running at a slow, steady pace, and I usually do it in the park near my house every morning for about thirty minutes. I think it is extremely effective for several reasons. First, it helps burn calories, strengthen muscles, and improve heart health. Second, it doesn't require any expensive equipment or gym membership—all you need is a good pair of running shoes.\n\nPersonally, I really love this activity because it not only keeps me in shape but also helps me reduce stress after busy working days. Breathing in the fresh morning air makes me feel refreshed and full of energy. I definitely plan to keep up this habit in the future.`
    }
  }
};

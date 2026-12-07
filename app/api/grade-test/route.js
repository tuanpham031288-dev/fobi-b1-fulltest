import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export async function POST(req) {
  const body = await req.json();
  const {
    studentName,
    sbd,
    testTitle,
    listeningScore10,
    readingScore10,
    mcqAudit,
    part1Questions,
    part1Answers,
    part2Prompt,
    part2Text,
    speakingNotes
  } = body;

  let result = null;
  let aiErrorMsg = '';

  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('Chưa cài đặt GEMINI_API_KEY trên Vercel.');
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const wordCount = part2Text.trim() ? part2Text.trim().split(/\s+/).length : 0;

    const prompt = `Bạn là giám khảo chấm thi tiếng Anh B1 NNKC. Chấm điểm bài thi Writing gồm 2 phần và trả về JSON hợp lệ:

=== PHẦN 1: VIẾT LẠI CÂU (TỐI ĐA 10 ĐIỂM, 5 CÂU × 2Đ) ===
${part1Questions.map((q, idx) => `Câu ${idx + 1}: Đề: "${q.original}" | Khung: "${q.prefix} [___] ${q.suffix}" | Đáp án mẫu: "${q.sampleAnswer}" | Học viên viết: "${part1Answers[idx] || '(Bỏ trống)'}"`).join('\n')}
Quy tắc: Không bắt lỗi viết hoa/thường hay khoảng trắng dư; chấp nhận mọi cách viết lại đúng chính tả, đúng ngữ pháp và giữ nguyên nghĩa câu gốc.

=== PHẦN 2: VIẾT GHI CHÚ NGẮN 35-45 TỪ (TỐI ĐA 20 ĐIỂM) ===
Đề bài: ${part2Prompt}
Bài viết học viên (${wordCount} từ): "${part2Text || '(Bỏ trống)'}"

Trả về JSON:
{
  "part1Score": 0,
  "part2Score": 0,
  "totalScore30": 0,
  "improvedSample": "Bài mẫu chuẩn 35-45 từ"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: prompt,
      config: { responseMimeType: 'application/json' }
    });

    const cleanJson = response.text.replace(/```json|```/g, '').trim();
    result = JSON.parse(cleanJson);
  } catch (error) {
    aiErrorMsg = error.message || 'Lỗi kết nối Gemini AI.';
  }

  // Đẩy toàn bộ thông tin kiểm soát thí sinh + từng câu trả lời (Q1..Q40 + Writing + Speaking) về Google Sheets
  if (process.env.GOOGLE_SHEET_WEBHOOK_URL) {
    try {
      await fetch(process.env.GOOGLE_SHEET_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          timestamp: new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' }),
          studentName,
          sbd,
          testTitle,
          part1Score: `L:${listeningScore10} | R:${readingScore10}`,
          part2Score: result ? `W1:${result.part1Score}/10 | W2:${result.part2Score}/20` : 'Đang cập nhật',
          totalScore30: result ? result.totalScore30 : 'Xem chi tiết',
          part2Text: `[ĐÁP ÁN 40 CÂU TRẮC NGHIỆM]:\n${mcqAudit}\n\n[WRITING PART 1]:\n${part1Answers.join(' | ')}\n\n[WRITING PART 2]:\n${part2Text}\n\n[SPEAKING NOTES]:\n${speakingNotes}`
        })
      });
    } catch (sheetErr) {
      console.warn('Google Sheet sync warning:', sheetErr);
    }
  }

  if (result) return NextResponse.json(result);
  return NextResponse.json({ error: aiErrorMsg }, { status: 500 });
}

'use client';

import React, { useState, useEffect, useRef } from 'react';
import { TEACHER_ADMIN, INITIAL_ACCOUNTS } from '../data/accounts';
import { TEST1_DATA } from '../data/test1Data';

const SKILL_DURATIONS = {
  listening: 25 * 60, // 25 phút
  reading: 45 * 60,   // 45 phút
  writing: 30 * 60,   // 30 phút
};

export default function B1FullSimulationApp() {
  // Tài khoản & Đăng nhập
  const [accounts, setAccounts] = useState(INITIAL_ACCOUNTS);
  const [teacherPass, setTeacherPass] = useState(TEACHER_ADMIN.defaultPassword);
  const [currentUser, setCurrentUser] = useState(null);
  const [isTeacher, setIsTeacher] = useState(false);

  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');
  const [showChangePass, setShowChangePass] = useState(false);
  const [cpUser, setCpUser] = useState('');
  const [cpOldPass, setCpOldPass] = useState('');
  const [cpNewPass, setCpNewPass] = useState('');
  const [cpMsg, setCpMsg] = useState('');

  // Trạng thái phòng thi tách từng kỹ năng tuần tự
  const [examStage, setExamStage] = useState('intro');
  const [subPart, setSubPart] = useState(1);
  const [timeLeft, setTimeLeft] = useState(SKILL_DURATIONS.listening);

  // Bài làm thí sinh
  const [mcqAnswers, setMcqAnswers] = useState({});
  const [wPart1, setWPart1] = useState(['', '', '', '', '']);
  const [wPart2, setWPart2] = useState('');
  const [spNotesP1, setSpNotesP1] = useState('');
  const [spNotesP2, setSpNotesP2] = useState('');

  // Trình phát Audio Listening
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioTime, setAudioTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);

  // Ghi âm thực tế (MediaRecorder) + Sóng âm động cho Speaking
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const [spP1AudioUrl, setSpP1AudioUrl] = useState(null);
  const [spP2AudioUrl, setSpP2AudioUrl] = useState(null);
  const [micStatus, setMicStatus] = useState('');
  const [waveBars, setWaveBars] = useState(Array(28).fill(15));

  // Chống gian lận
  const [violations, setViolations] = useState(0);
  const [cheatWarning, setCheatWarning] = useState('');

  // Nộp bài & Kết quả
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [gradingResult, setGradingResult] = useState(null);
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

  const handleLogin = (e) => {
    e.preventDefault();
    const u = loginUser.trim();
    const p = loginPass.trim();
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
      setLoginError('');
      setExamStage('intro');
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

  const startRecording = async (partNumber) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      audioChunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        if (partNumber === 1) setSpP1AudioUrl(url);
        if (partNumber === 2) setSpP2AudioUrl(url);
        stream.getTracks().forEach((t) => t.stop());
      };
      recorder.start();
      mediaRecorderRef.current = recorder;
      setMicStatus('Đang thu âm trực tiếp từ Micro...');
    } catch (err) {
      setMicStatus('Chế độ mô phỏng thu âm (Trình duyệt chưa cấp quyền Micro hoặc không có Mic).');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setMicStatus('');
  };

  useEffect(() => {
    if (examStage !== 'speaking_p1' && examStage !== 'speaking_p2_rec') return;
    const waveTimer = setInterval(() => {
      setWaveBars(Array.from({ length: 28 }, () => Math.floor(Math.random() * 80) + 12));
    }, 180);
    return () => clearInterval(waveTimer);
  }, [examStage]);

  const goToStage = (nextStage) => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
    stopRecording();

    if (nextStage === 'listening') {
      setSubPart(1);
      setTimeLeft(SKILL_DURATIONS.listening);
    } else if (nextStage === 'reading') {
      setSubPart(1);
      setTimeLeft(SKILL_DURATIONS.reading);
    } else if (nextStage === 'writing') {
      setSubPart(1);
      setTimeLeft(SKILL_DURATIONS.writing);
    } else if (nextStage === 'speaking_wait60') {
      setTimeLeft(60);
    } else if (nextStage === 'speaking_prep10') {
      setTimeLeft(10);
    } else if (nextStage === 'speaking_p1') {
      setTimeLeft(120);
      startRecording(1);
    } else if (nextStage === 'speaking_p2_prep60') {
      setTimeLeft(60);
    } else if (nextStage === 'speaking_p2_rec') {
      setTimeLeft(240);
      startRecording(2);
    }
    setExamStage(nextStage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const activeStages = [
      'listening',
      'reading',
      'writing',
      'speaking_wait60',
      'speaking_prep10',
      'speaking_p1',
      'speaking_p2_prep60',
      'speaking_p2_rec',
    ];
    if (!currentUser || isTeacher || !activeStages.includes(examStage)) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (examStage === 'listening') goToStage('reading');
          else if (examStage === 'reading') goToStage('writing');
          else if (examStage === 'writing') goToStage('speaking_wait60');
          else if (examStage === 'speaking_wait60') goToStage('speaking_prep10');
          else if (examStage === 'speaking_prep10') goToStage('speaking_p1');
          else if (examStage === 'speaking_p1') goToStage('speaking_p2_prep60');
          else if (examStage === 'speaking_p2_prep60') goToStage('speaking_p2_rec');
          else if (examStage === 'speaking_p2_rec') handleFinalSubmit(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentUser, isTeacher, examStage]);

  useEffect(() => {
    const inTest =
      currentUser &&
      !isTeacher &&
      examStage !== 'intro' &&
      examStage !== 'submitted';
    if (!inTest) return;

    const handleVisibility = () => {
      if (document.hidden) {
        setViolations((v) => {
          const next = v + 1;
          if (next >= 3) {
            handleFinalSubmit(true);
          } else {
            setCheatWarning(
              `CẢNH BÁO VI PHẠM (${next}/3): Bạn vừa rời khỏi màn hình phòng thi! Vi phạm 3 lần hệ thống sẽ tự động thu bài.`
            );
          }
          return next;
        });
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [currentUser, isTeacher, examStage]);

  const formatMMSS = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleFinalSubmit = async (auto = false) => {
    if (isSubmitting || examStage === 'submitted') return;
    stopRecording();
    setIsSubmitting(true);
    setExamStage('submitted');

    const allListeningQ = [
      ...TEST1_DATA.listening.part1.questions,
      ...TEST1_DATA.listening.part2.questions,
      ...TEST1_DATA.listening.part3.questions,
    ];
    let lCorrect = 0;
    const auditLines = [];
    allListeningQ.forEach((q) => {
      const ans = mcqAnswers[q.id] || '-';
      const ok = ans === q.correct;
      if (ok) lCorrect++;
      auditLines.push(`Q${q.id}:${ans}${ok ? '(Đ)' : `(S-${q.correct})`}`);
    });

    const allReadingQ = [
      ...TEST1_DATA.reading.part1.questions,
      ...TEST1_DATA.reading.part2.questions,
      ...TEST1_DATA.reading.part3.questions,
    ];
    let rCorrect = 0;
    allReadingQ.forEach((q) => {
      const ans = mcqAnswers[q.id] || '-';
      const ok = ans === q.correct;
      if (ok) rCorrect++;
      auditLines.push(`Q${q.id}:${ans}${ok ? '(Đ)' : `(S-${q.correct})`}`);
    });

    const listeningScore10 = ((lCorrect / 20) * 10).toFixed(1);
    const readingScore10 = ((rCorrect / 20) * 10).toFixed(1);

    let aiRes = { part1Score: 0, part2Score: 0, totalScore30: 0, improvedSample: '' };
    try {
      const res = await fetch('/api/grade-test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: `${currentUser.fullName} (${currentUser.username})`,
          sbd: currentUser.sbd,
          testTitle: TEST1_DATA.testTitle + (auto ? ' [Tự động nộp]' : ''),
          listeningScore10: `${listeningScore10} (${lCorrect}/20)`,
          readingScore10: `${readingScore10} (${rCorrect}/20)`,
          mcqAudit: auditLines.join(', '),
          part1Questions: TEST1_DATA.writing.part1,
          part1Answers: wPart1,
          part2Prompt: TEST1_DATA.writing.part2.prompt,
          part2Text: wPart2,
          speakingNotes: `Part 1 (2'): ${spNotesP1 || '(Thu âm trực tiếp)'} | Part 2 (5'): ${spNotesP2 || '(Thu âm trực tiếp)'}`,
        }),
      });
      if (res.ok) {
        aiRes = await res.json();
      }
    } catch (e) {}

    const summary = {
      time: new Date().toLocaleString('vi-VN'),
      student: `${currentUser.fullName} (${currentUser.username})`,
      sbd: currentUser.sbd,
      lCorrect,
      listeningScore10,
      rCorrect,
      readingScore10,
      aiRes,
    };
    setGradingResult(summary);

    const nextLogs = [summary, ...submissionLogs];
    setSubmissionLogs(nextLogs);
    try {
      localStorage.setItem('fobi_b1_logs', JSON.stringify(nextLogs));
    } catch (e) {}
    setIsSubmitting(false);
  };

  // ================= MÀN HÌNH ĐĂNG NHẬP =================
  if (!currentUser) {
    return (
      <div style={{ minHeight: '100vh', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'system-ui, sans-serif', padding: 16 }}>
        <div style={{ background: '#fff', borderRadius: 12, boxShadow: '0 10px 25px rgba(0,0,0,0.08)', maxWidth: 440, width: '100%', overflow: 'hidden' }}>
          <div style={{ background: '#ea580c', color: '#fff', padding: '20px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: 12, letterSpacing: 1.5, fontWeight: 700, opacity: 0.9 }}>FOBI B1 NNKC SIMULATION</div>
            <h1 style={{ margin: '6px 0 0', fontSize: 22 }}>PHÒNG THI MÔ PHỎNG 4 KỸ NĂNG</h1>
          </div>

          {!showChangePass ? (
            <form onSubmit={handleLogin} style={{ padding: 24 }}>
              <label style={{ display: 'block', fontWeight: 600, fontSize: 14, marginBottom: 6 }}>Tên đăng nhập</label>
              <input
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                placeholder="Nhập tài khoản (vd: hv01)"
                required
                style={{ width: '100%', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: 8, marginBottom: 14, boxSizing: 'border-box' }}
              />
              <label style={{ display: 'block', fontWeight: 600, fontSize: 14, marginBottom: 6 }}>Mật khẩu</label>
              <input
                type="password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="Nhập mật khẩu"
                required
                style={{ width: '100%', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: 8, marginBottom: 16, boxSizing: 'border-box' }}
              />
              {loginError && <div style={{ color: '#dc2626', fontSize: 13, marginBottom: 12 }}>{loginError}</div>}
              <button
                type="submit"
                style={{ width: '100%', background: '#0284c7', color: '#fff', border: 'none', padding: '12px', borderRadius: 8, fontWeight: 700, fontSize: 15, cursor: 'pointer' }}
              >
                ĐĂNG NHẬP PHÒNG THI
              </button>
              <div style={{ textAlign: 'center', marginTop: 14 }}>
                <button
                  type="button"
                  onClick={() => { setShowChangePass(true); setCpMsg(''); }}
                  style={{ background: 'none', border: 'none', color: '#475569', textDecoration: 'underline', fontSize: 13, cursor: 'pointer' }}
                >
                  Đổi mật khẩu tài khoản
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleChangePassword} style={{ padding: 24 }}>
              <h3 style={{ marginTop: 0, fontSize: 16 }}>Đổi mật khẩu cá nhân</h3>
              <input
                value={cpUser}
                onChange={(e) => setCpUser(e.target.value)}
                placeholder="Tên đăng nhập"
                required
                style={{ width: '100%', padding: 10, border: '1px solid #cbd5e1', borderRadius: 8, marginBottom: 10, boxSizing: 'border-box' }}
              />
              <input
                type="password"
                value={cpOldPass}
                onChange={(e) => setCpOldPass(e.target.value)}
                placeholder="Mật khẩu hiện tại"
                required
                style={{ width: '100%', padding: 10, border: '1px solid #cbd5e1', borderRadius: 8, marginBottom: 10, boxSizing: 'border-box' }}
              />
              <input
                type="password"
                value={cpNewPass}
                onChange={(e) => setCpNewPass(e.target.value)}
                placeholder="Mật khẩu mới"
                required
                style={{ width: '100%', padding: 10, border: '1px solid #cbd5e1', borderRadius: 8, marginBottom: 12, boxSizing: 'border-box' }}
              />
              {cpMsg && <div style={{ color: '#0369a1', fontSize: 13, marginBottom: 12 }}>{cpMsg}</div>}
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="submit" style={{ flex: 1, background: '#16a34a', color: '#fff', border: 'none', padding: 10, borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>
                  Lưu mật khẩu
                </button>
                <button type="button" onClick={() => setShowChangePass(false)} style={{ padding: '10px 14px', border: '1px solid #cbd5e1', borderRadius: 8, background: '#fff', cursor: 'pointer' }}>
                  Quay lại
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  }

  // ================= CỔNG QUẢN TRỊ GIÁO VIÊN =================
  if (isTeacher) {
    return (
      <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: 'system-ui, sans-serif', padding: 24 }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0f172a', color: '#fff', padding: '16px 24px', borderRadius: 10, marginBottom: 20 }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 18 }}>CỔNG KIỂM SOÁT GIÁO VIÊN — {currentUser.fullName}</h2>
              <div style={{ fontSize: 13, color: '#94a3b8' }}>Quản lý 50 tài khoản thi & Nhật ký nộp bài trực tuyến</div>
            </div>
            <button onClick={() => setCurrentUser(null)} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: 6, fontWeight: 600, cursor: 'pointer' }}>
              Đăng xuất
            </button>
          </div>

          <div style={{ background: '#fff', padding: 20, borderRadius: 10, boxShadow: '0 2px 8px rgba(0,0,0,0.05)', marginBottom: 24 }}>
            <h3 style={{ marginTop: 0 }}>1. Nhật ký nộp bài gần đây trên trình duyệt</h3>
            {submissionLogs.length === 0 ? (
              <p style={{ color: '#64748b', fontSize: 14 }}>Chưa có bài nộp nào trên trình duyệt này. Toàn bộ bài nộp của học viên sẽ đổ tự động về Google Sheets của Thầy.</p>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                <thead>
                  <tr style={{ background: '#f1f5f9', textAlign: 'left' }}>
                    <th style={{ padding: 8 }}>Thời gian</th>
                    <th style={{ padding: 8 }}>Thí sinh</th>
                    <th style={{ padding: 8 }}>Listening</th>
                    <th style={{ padding: 8 }}>Reading</th>
                    <th style={{ padding: 8 }}>Writing AI</th>
                  </tr>
                </thead>
                <tbody>
                  {submissionLogs.map((log, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid #e2e8f0' }}>
                      <td style={{ padding: 8 }}>{log.time}</td>
                      <td style={{ padding: 8 }}>{log.student} ({log.sbd})</td>
                      <td style={{ padding: 8 }}>{log.listeningScore10} ({log.lCorrect}/20)</td>
                      <td style={{ padding: 8 }}>{log.readingScore10} ({log.rCorrect}/20)</td>
                      <td style={{ padding: 8 }}>{log.aiRes?.totalScore30 || 0}/30</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div style={{ background: '#fff', padding: 20, borderRadius: 10, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <h3 style={{ marginTop: 0 }}>2. Danh sách 50 tài khoản học viên</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: 10, fontSize: 13 }}>
              {accounts.map((acc) => (
                <div key={acc.username} style={{ border: '1px solid #e2e8f0', padding: '8px 12px', borderRadius: 6, background: acc.group === 'Chính thức' ? '#f0f9ff' : '#fafafa' }}>
                  <div style={{ fontWeight: 700, color: '#0369a1' }}>{acc.username} — {acc.password}</div>
                  <div style={{ color: '#475569' }}>{acc.fullName} ({acc.sbd})</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ================= MÀN HÌNH HƯỚNG DẪN TRƯỚC KHI VÀO THI =================
  if (examStage === 'intro') {
    return (
      <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: 'system-ui, sans-serif', padding: 24 }}>
        <div style={{ maxWidth: 820, margin: '0 auto', background: '#fff', borderRadius: 12, boxShadow: '0 6px 20px rgba(0,0,0,0.07)', overflow: 'hidden' }}>
          <div style={{ background: '#ea580c', color: '#fff', padding: '14px 24px', display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
            <span>USER GUIDE FOR B1 LEVEL — THÍ SINH: {currentUser.fullName} ({currentUser.sbd})</span>
            <span>{TEST1_DATA.testId}</span>
          </div>
          <div style={{ padding: 28, lineHeight: 1.7, color: '#1e293b' }}>
            <h2 style={{ marginTop: 0, color: '#0f172a' }}>CẤU TRÚC & THỜI GIAN LÀM BÀI THI CHUẨN B1 NNKC</h2>
            <ul style={{ paddingLeft: 20 }}>
              <li><strong>Kỹ năng 1 — LISTENING (25 phút):</strong> Gồm Part 1, Part 2, Part 3 (20 câu). Hết 25 phút hoặc bấm nút <strong>CHUYỂN TIẾP</strong>, hệ thống khóa phần Nghe và chuyển sang phần Đọc.</li>
              <li><strong>Kỹ năng 2 — READING (45 phút):</strong> Gồm Part 1, Part 2, Part 3 (20 câu). Hết 45 phút hoặc bấm nút <strong>CHUYỂN TIẾP</strong>, hệ thống khóa phần Đọc và chuyển sang phần Viết.</li>
              <li><strong>Kỹ năng 3 — WRITING (30 phút):</strong> Gồm Part 1 (5 câu viết lại câu) và Part 2 (viết đoạn ngắn 35–45 từ). Sau khi kết thúc, chọn <strong>CHUYỂN TIẾP</strong> để sang kỹ năng Speaking.</li>
              <li><strong>Kỹ năng 4 — SPEAKING:</strong>
                <ul>
                  <li>Màn hình chờ <strong>60 giây</strong> thông báo đeo tai nghe và đọc hướng dẫn.</li>
                  <li><strong>Part 1 (Social Interaction):</strong> Có <strong>10 giây</strong> chuẩn bị, sau đó hệ thống tự động mở thu âm trực tiếp trong <strong>2 phút</strong>.</li>
                  <li><strong>Part 2 (Topic Discussion):</strong> Có <strong>1 phút (60s)</strong> chuẩn bị (tắt chức năng ghi âm), sau đó tự động bật thu âm trong <strong>4 phút</strong>.</li>
                </ul>
              </li>
            </ul>
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', padding: 14, borderRadius: 8, color: '#991b1b', fontSize: 14, marginTop: 16 }}>
              <strong>Lưu ý quy chế:</strong> Bài thi diễn ra tuần tự 1 chiều (không thể quay lại kỹ năng trước). Không chuyển sang tab khác quá 3 lần trong suốt quá trình thi.
            </div>
            <div style={{ marginTop: 24, textAlign: 'center' }}>
              <button
                onClick={() => goToStage('listening')}
                style={{ background: '#0284c7', color: '#fff', border: 'none', padding: '14px 36px', borderRadius: 8, fontSize: 16, fontWeight: 700, cursor: 'pointer' }}
              >
                BẮT ĐẦU LÀM BÀI THI (KỸ NĂNG LISTENING - 25 PHÚT)
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ================= MÀN HÌNH CHỜ 60s TRƯỚC KHI VÀO SPEAKING =================
  if (examStage === 'speaking_wait60') {
    return (
      <div style={{ minHeight: '100vh', background: '#ffffff', fontFamily: 'system-ui, sans-serif', display: 'flex', flexDirection: 'column' }}>
        <div style={{ background: '#ea580c', color: '#fff', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
          <span>THÍ SINH: {currentUser.fullName} — SBD: {currentUser.sbd}</span>
          <span>CHUẨN BỊ KỸ NĂNG SPEAKING</span>
        </div>
        <div style={{ flex: 1, maxWidth: 1050, width: '100%', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.15fr', alignItems: 'center', padding: 32, gap: 32 }}>
          <div style={{ textAlign: 'center', borderRight: '1px solid #e2e8f0', paddingRight: 32 }}>
            <div style={{ width: 130, height: 130, margin: '0 auto 16px', background: '#e0f2fe', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64 }}>
              🎧
            </div>
            <div style={{ fontWeight: 800, fontSize: 18, color: '#1e293b', marginBottom: 14 }}>
              BẠN ĐEO TAI NGHE ĐỂ LÀM BÀI THI NÓI
            </div>
            <div style={{ fontSize: 16, color: '#334155', lineHeight: 1.5, marginBottom: 24 }}>
              BẠN CÓ 60s ĐỂ CHUẨN BỊ VÀ ĐỌC HƯỚNG DẪN BÊN PHẢI
            </div>
            <div style={{ fontSize: 76, fontWeight: 800, color: '#dc2626', lineHeight: 1 }}>
              {timeLeft}s
            </div>
            <div style={{ marginTop: 28 }}>
              <button
                onClick={() => goToStage('speaking_prep10')}
                style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', color: '#475569', padding: '8px 16px', borderRadius: 6, fontSize: 13, cursor: 'pointer' }}
              >
                Đã đeo tai nghe xong — Vào ngay Part 1 →
              </button>
            </div>
          </div>

          <div style={{ paddingLeft: 12 }}>
            <h2 style={{ textAlign: 'center', fontSize: 32, fontWeight: 500, color: '#1e293b', marginTop: 0, marginBottom: 28, letterSpacing: 1 }}>
              LƯU Ý
            </h2>
            <div style={{ fontSize: 16, color: '#1e293b', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div>- BẠN ĐANG TRONG KỸ NĂNG NÓI.</div>
              <div>- PHẦN THI NÓI BAO GỒM 2 PHẦN (PART 1: 2 PHÚT, PART 2: 5 PHÚT).</div>
              <div>- HỆ THỐNG SẼ TỰ ĐỘNG CHUYỂN GIAI ĐOẠN CHUẨN BỊ VÀ THU ÂM BÀI NÓI CỦA THÍ SINH TUẦN TỰ CHO ĐẾN HẾT.</div>
              <div>- TRONG QUÁ TRÌNH LÀM BÀI NÓI, KHÔNG TẮT TRÌNH DUYỆT HOẶC CHUYỂN TAB KHÁC.</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ================= MÀN HÌNH ĐẾM NGƯỢC 10s CHUẨN BỊ PART 1 =================
  if (examStage === 'speaking_prep10') {
    return (
      <div style={{ minHeight: '100vh', background: '#ffffff', fontFamily: 'system-ui, sans-serif', display: 'flex', flexDirection: 'column' }}>
        <div style={{ background: '#ea580c', color: '#fff', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
          <span>THÍ SINH: {currentUser.fullName} — SBD: {currentUser.sbd}</span>
          <span>SPEAKING — PART 1 (CHUẨN BỊ)</span>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 24 }}>
          <div style={{ fontSize: 36, fontWeight: 700, color: '#0f172a', marginBottom: 28, letterSpacing: 0.5 }}>
            THÍ SINH CÓ 10s ĐỂ CHUẨN BỊ
          </div>
          <div style={{ fontSize: 80, fontWeight: 800, color: '#dc2626' }}>
            {timeLeft}s
          </div>
          <div style={{ marginTop: 20, color: '#64748b', fontSize: 15 }}>
            Hệ thống sẽ tự động bật thu âm Part 1 ngay khi kết thúc 10 giây...
          </div>
        </div>
      </div>
    );
  }

  // ================= MÀN HÌNH KẾT QUẢ SAU KHI NỘP BÀI =================
  if (examStage === 'submitted') {
    return (
      <div style={{ minHeight: '100vh', background: '#f1f5f9', fontFamily: 'system-ui, sans-serif', padding: 24 }}>
        <div style={{ maxWidth: 820, margin: '0 auto', background: '#fff', borderRadius: 12, padding: 28, boxShadow: '0 6px 20px rgba(0,0,0,0.08)' }}>
          <h2 style={{ marginTop: 0, color: '#16a34a' }}>ĐÃ HOÀN THÀNH & NỘP BÀI THI B1 NNKC</h2>
          {isSubmitting || !gradingResult ? (
            <p style={{ fontSize: 16 }}>Hệ thống đang chấm điểm tự động và đồng bộ dữ liệu về bảng điểm của Thầy Tuấn, vui lòng đợi trong giây lát...</p>
          ) : (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 20 }}>
                <div style={{ background: '#f0f9ff', padding: 16, borderRadius: 8, border: '1px solid #bae6fd' }}>
                  <div style={{ fontSize: 13, color: '#0369a1' }}>LISTENING (20 câu)</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: '#0c4a6e' }}>{gradingResult.listeningScore10} / 10</div>
                  <div style={{ fontSize: 13 }}>Đúng {gradingResult.lCorrect}/20 câu</div>
                </div>
                <div style={{ background: '#f0fdf4', padding: 16, borderRadius: 8, border: '1px solid #bbf7d0' }}>
                  <div style={{ fontSize: 13, color: '#15803d' }}>READING (20 câu)</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: '#14532d' }}>{gradingResult.readingScore10} / 10</div>
                  <div style={{ fontSize: 13 }}>Đúng {gradingResult.rCorrect}/20 câu</div>
                </div>
                <div style={{ background: '#fff7ed', padding: 16, borderRadius: 8, border: '1px solid #fed7aa' }}>
                  <div style={{ fontSize: 13, color: '#c2410c' }}>WRITING (AI Chấm)</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: '#7c2d12' }}>{gradingResult.aiRes?.totalScore30 ?? 0} / 30</div>
                  <div style={{ fontSize: 13 }}>Part 1: {gradingResult.aiRes?.part1Score ?? 0}/10 | Part 2: {gradingResult.aiRes?.part2Score ?? 0}/20</div>
                </div>
              </div>

              {gradingResult.aiRes?.improvedSample && (
                <div style={{ background: '#f8fafc', padding: 16, borderRadius: 8, border: '1px solid #e2e8f0', marginBottom: 16 }}>
                  <strong>Bài mẫu tham khảo Writing Part 2:</strong>
                  <p style={{ margin: '8px 0 0', lineHeight: 1.6 }}>{gradingResult.aiRes.improvedSample}</p>
                </div>
              )}

              {(spP1AudioUrl || spP2AudioUrl) && (
                <div style={{ background: '#f8fafc', padding: 16, borderRadius: 8, border: '1px solid #e2e8f0', marginBottom: 16 }}>
                  <strong>Nghe lại file ghi âm Speaking của bạn:</strong>
                  {spP1AudioUrl && (
                    <div style={{ marginTop: 8 }}>
                      <span style={{ fontSize: 13, fontWeight: 600 }}>Part 1: </span>
                      <audio controls src={spP1AudioUrl} style={{ verticalAlign: 'middle', height: 32 }} />
                    </div>
                  )}
                  {spP2AudioUrl && (
                    <div style={{ marginTop: 8 }}>
                      <span style={{ fontSize: 13, fontWeight: 600 }}>Part 2: </span>
                      <audio controls src={spP2AudioUrl} style={{ verticalAlign: 'middle', height: 32 }} />
                    </div>
                  )}
                </div>
              )}

              <button
                onClick={() => setCurrentUser(null)}
                style={{ background: '#0f172a', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}
              >
                Thoát về màn hình đăng nhập
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ================= GIAO DIỆN LÀM BÀI CHÍNH TỪNG KỸ NĂNG =================
  const skillBadgeMap = {
    listening: 'KỸ NĂNG 1/4: LISTENING (25 PHÚT)',
    reading: 'KỸ NĂNG 2/4: READING (45 PHÚT)',
    writing: 'KỸ NĂNG 3/4: WRITING (30 PHÚT)',
    speaking_p1: 'KỸ NĂNG 4/4: SPEAKING — PART 1 (2 PHÚT)',
    speaking_p2_prep60: 'KỸ NĂNG 4/4: SPEAKING — PART 2 (CHUẨN BỊ 1 PHÚT)',
    speaking_p2_rec: 'KỸ NĂNG 4/4: SPEAKING — PART 2 (NÓI 4 PHÚT)',
  };

  const renderMcqQuestion = (q) => (
    <div key={q.id} style={{ padding: '14px 16px', border: '1px solid #e2e8f0', borderRadius: 8, marginBottom: 14, background: '#fff' }}>
      <div style={{ fontWeight: 700, marginBottom: 8 }}>
        Câu {q.id}. {q.question}
      </div>
      {q.img && (
        <div style={{ marginBottom: 10 }}>
          <img src={q.img} alt={`Câu ${q.id}`} style={{ maxWidth: '100%', maxHeight: 240, borderRadius: 6, border: '1px solid #cbd5e1' }} />
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 6 }}>
        {Object.entries(q.options).map(([key, val]) => {
          const selected = mcqAnswers[q.id] === key;
          return (
            <label
              key={key}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 12px',
                borderRadius: 6,
                border: selected ? '1.5px solid #0284c7' : '1px solid #e2e8f0',
                background: selected ? '#e0f2fe' : '#f8fafc',
                cursor: 'pointer',
              }}
            >
              <input
                type="radio"
                name={`q_${q.id}`}
                checked={selected}
                onChange={() => setMcqAnswers({ ...mcqAnswers, [q.id]: key })}
              />
              <span>
                <strong>{key}.</strong> {val}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );

  const currentListeningAudio =
    subPart === 1
      ? TEST1_DATA.listening.part1.audioUrl
      : subPart === 2
      ? TEST1_DATA.listening.part2.audioUrl
      : TEST1_DATA.listening.part3.audioUrl;

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9', fontFamily: 'system-ui, sans-serif', display: 'flex', flexDirection: 'column', paddingBottom: 68 }}>
      {/* Thanh Header cố định */}
      <div style={{ background: '#0f172a', color: '#fff', padding: '10px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 50 }}>
        <div>
          <div style={{ fontSize: 12, color: '#38bdf8', fontWeight: 700 }}>{skillBadgeMap[examStage]}</div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>
            Thí sinh: {currentUser.fullName} | SBD: {currentUser.sbd}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ background: timeLeft <= 60 ? '#dc2626' : '#1e293b', padding: '6px 16px', borderRadius: 8, border: '1px solid #334155', textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: '#94a3b8' }}>THỜI GIAN CÒN LẠI</div>
            <div style={{ fontSize: 22, fontWeight: 800, fontFamily: 'monospace' }}>{formatMMSS(timeLeft)}</div>
          </div>

          {examStage === 'listening' && (
            <button
              onClick={() => {
                if (window.confirm('Xác nhận hoàn thành Listening và chuyển sang Reading? Bạn sẽ không thể quay lại phần Listening.')) {
                  goToStage('reading');
                }
              }}
              style={{ background: '#ea580c', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}
            >
              CHUYỂN TIẾP (SANG READING) →
            </button>
          )}

          {examStage === 'reading' && (
            <button
              onClick={() => {
                if (window.confirm('Xác nhận hoàn thành Reading và chuyển sang Writing? Bạn sẽ không thể quay lại phần Reading.')) {
                  goToStage('writing');
                }
              }}
              style={{ background: '#ea580c', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}
            >
              CHUYỂN TIẾP (SANG WRITING) →
            </button>
          )}

          {examStage === 'writing' && (
            <button
              onClick={() => {
                if (window.confirm('Xác nhận lưu bài Writing và chuyển sang kỹ năng Speaking?')) {
                  goToStage('speaking_wait60');
                }
              }}
              style={{ background: '#ea580c', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}
            >
              CHUYỂN TIẾP (SANG SPEAKING) →
            </button>
          )}
        </div>
      </div>

      {cheatWarning && (
        <div style={{ background: '#dc2626', color: '#fff', padding: '10px 20px', textAlign: 'center', fontWeight: 700, fontSize: 14 }}>
          {cheatWarning}
        </div>
      )}

      {/* ================= NỘI DUNG KỸ NĂNG 1: LISTENING ================= */}
      {examStage === 'listening' && (
        <div style={{ maxWidth: 1180, width: '100%', margin: '18px auto', padding: '0 16px', flex: 1 }}>
          {/* Trình phát âm thanh có tua 5s */}
          <div style={{ background: '#fff', padding: '12px 18px', borderRadius: 10, border: '1px solid #cbd5e1', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 700, color: '#0369a1', fontSize: 14 }}>Audio Part {subPart}:</span>
            <audio
              ref={audioRef}
              src={currentListeningAudio}
              onTimeUpdate={(e) => setAudioTime(e.target.currentTime)}
              onLoadedMetadata={(e) => setAudioDuration(e.target.duration)}
              onEnded={() => setIsPlaying(false)}
            />
            <button
              onClick={() => {
                if (!audioRef.current) return;
                if (isPlaying) {
                  audioRef.current.pause();
                  setIsPlaying(false);
                } else {
                  audioRef.current.play();
                  setIsPlaying(true);
                }
              }}
              style={{ background: '#0284c7', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: 6, fontWeight: 700, cursor: 'pointer' }}
            >
              {isPlaying ? '⏸ Tạm dừng' : '▶ Phát Audio'}
            </button>
            <button
              onClick={() => {
                if (audioRef.current) audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 5);
              }}
              style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', padding: '6px 12px', borderRadius: 6, cursor: 'pointer' }}
            >
              ↺ Lùi 5s
            </button>
            <button
              onClick={() => {
                if (audioRef.current) audioRef.current.currentTime = Math.min(audioDuration, audioRef.current.currentTime + 5);
              }}
              style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', padding: '6px 12px', borderRadius: 6, cursor: 'pointer' }}
            >
              Tiến 5s ↻
            </button>
            <input
              type="range"
              min={0}
              max={audioDuration || 100}
              value={audioTime}
              onChange={(e) => {
                const val = Number(e.target.value);
                if (audioRef.current) audioRef.current.currentTime = val;
                setAudioTime(val);
              }}
              style={{ flex: 1, minWidth: 160 }}
            />
            <span style={{ fontSize: 13, fontFamily: 'monospace' }}>
              {formatMMSS(Math.floor(audioTime))} / {formatMMSS(Math.floor(audioDuration))}
            </span>
          </div>

          {subPart === 1 && <div>{TEST1_DATA.listening.part1.questions.map(renderMcqQuestion)}</div>}
          {subPart === 2 && <div>{TEST1_DATA.listening.part2.questions.map(renderMcqQuestion)}</div>}
          {subPart === 3 && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, height: 'calc(100vh - 230px)' }}>
              <div style={{ background: '#fff', padding: 18, borderRadius: 10, border: '1px solid #cbd5e1', overflowY: 'auto', lineHeight: 1.7 }}>
                <h3 style={{ marginTop: 0 }}>Listening Part 3 — Note / Summary</h3>
                <div style={{ whiteSpace: 'pre-line' }}>{TEST1_DATA.listening.part3.passage}</div>
              </div>
              <div style={{ overflowY: 'auto', paddingRight: 4 }}>
                {TEST1_DATA.listening.part3.questions.map(renderMcqQuestion)}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= NỘI DUNG KỸ NĂNG 2: READING ================= */}
      {examStage === 'reading' && (
        <div style={{ maxWidth: 1180, width: '100%', margin: '18px auto', padding: '0 16px', flex: 1 }}>
          {subPart === 1 && <div>{TEST1_DATA.reading.part1.questions.map(renderMcqQuestion)}</div>}
          {subPart === 2 && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, height: 'calc(100vh - 170px)' }}>
              <div style={{ background: '#fff', padding: 18, borderRadius: 10, border: '1px solid #cbd5e1', overflowY: 'auto', lineHeight: 1.75 }}>
                <h3 style={{ marginTop: 0 }}>{TEST1_DATA.reading.part2.title}</h3>
                <div style={{ whiteSpace: 'pre-line' }}>{TEST1_DATA.reading.part2.passage}</div>
              </div>
              <div style={{ overflowY: 'auto', paddingRight: 4 }}>
                {TEST1_DATA.reading.part2.questions.map(renderMcqQuestion)}
              </div>
            </div>
          )}
          {subPart === 3 && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, height: 'calc(100vh - 170px)' }}>
              <div style={{ background: '#fff', padding: 18, borderRadius: 10, border: '1px solid #cbd5e1', overflowY: 'auto', lineHeight: 1.75 }}>
                <h3 style={{ marginTop: 0 }}>{TEST1_DATA.reading.part3.title}</h3>
                <div style={{ whiteSpace: 'pre-line' }}>{TEST1_DATA.reading.part3.passage}</div>
              </div>
              <div style={{ overflowY: 'auto', paddingRight: 4 }}>
                {TEST1_DATA.reading.part3.questions.map(renderMcqQuestion)}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= NỘI DUNG KỸ NĂNG 3: WRITING (30 PHÚT) ================= */}
      {examStage === 'writing' && (
        <div style={{ maxWidth: 960, width: '100%', margin: '18px auto', padding: '0 16px', flex: 1 }}>
          {subPart === 1 && (
            <div style={{ background: '#fff', padding: 20, borderRadius: 10, border: '1px solid #cbd5e1' }}>
              <h3 style={{ marginTop: 0, color: '#0369a1' }}>WRITING PART 1: Hoàn thành câu (5 câu)</h3>
              {TEST1_DATA.writing.part1.map((q, idx) => (
                <div key={idx} style={{ marginBottom: 14, paddingBottom: 12, borderBottom: '1px dashed #e2e8f0' }}>
                  <div style={{ fontWeight: 600, marginBottom: 6 }}>
                    {idx + 1}. {q.original}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span>{q.prefix}</span>
                    <input
                      value={wPart1[idx]}
                      onChange={(e) => {
                        const next = [...wPart1];
                        next[idx] = e.target.value;
                        setWPart1(next);
                      }}
                      spellCheck={false}
                      placeholder="Nhập phần còn thiếu..."
                      style={{ flex: 1, minWidth: 220, padding: '8px 10px', border: '1px solid #94a3b8', borderRadius: 6 }}
                    />
                    <span>{q.suffix}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {subPart === 2 && (
            <div style={{ background: '#fff', padding: 20, borderRadius: 10, border: '1px solid #cbd5e1' }}>
              <h3 style={{ marginTop: 0, color: '#0369a1' }}>WRITING PART 2: Viết ghi chú / thư ngắn (35–45 từ)</h3>
              <div style={{ background: '#f8fafc', padding: 14, borderRadius: 8, border: '1px solid #e2e8f0', marginBottom: 12, whiteSpace: 'pre-line', lineHeight: 1.6 }}>
                {TEST1_DATA.writing.part2.prompt}
              </div>
              <textarea
                rows={7}
                value={wPart2}
                onChange={(e) => setWPart2(e.target.value)}
                spellCheck={false}
                placeholder="Viết bài của bạn tại đây (35 - 45 từ)..."
                style={{ width: '100%', padding: 12, border: '1px solid #94a3b8', borderRadius: 8, fontSize: 15, boxSizing: 'border-box' }}
              />
              <div style={{ marginTop: 6, fontSize: 13, color: '#475569', fontWeight: 600 }}>
                Số từ hiện tại: {wPart2.trim() ? wPart2.trim().split(/\s+/).length : 0} từ
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= KỸ NĂNG 4 - PART 1: THU ÂM TRỰC TIẾP 2 PHÚT ================= */}
      {examStage === 'speaking_p1' && (
        <div style={{ maxWidth: 920, width: '100%', margin: '24px auto', padding: '0 16px' }}>
          <div style={{ borderRadius: 6, overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', marginBottom: 24 }}>
            <div style={{ background: '#be123c', color: '#fff', padding: '10px 16px', fontWeight: 700, fontSize: 16 }}>
              BÀI NÓI SỐ 1 ĐANG ĐƯỢC THU ÂM TRỰC TIẾP! ({formatMMSS(timeLeft)})
            </div>
            <div style={{ background: '#090d16', height: 54, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 4, padding: '0 16px 6px' }}>
              {waveBars.map((h, i) => (
                <div key={i} style={{ width: 6, height: `${h}%`, background: '#38bdf8', borderRadius: 2, transition: 'height 0.15s' }} />
              ))}
            </div>
            <div style={{ background: '#be123c', color: '#fff', padding: '8px 16px', display: 'flex', alignItems: 'center', gap: 16 }}>
              <button
                onClick={() => goToStage('speaking_p2_prep60')}
                style={{ background: '#f43f5e', color: '#fff', border: '1px solid #fda4af', padding: '6px 14px', borderRadius: 4, fontWeight: 700, cursor: 'pointer' }}
              >
                DỪNG THU
              </button>
              <span style={{ fontSize: 13, fontStyle: 'italic' }}>
                (CHỈ BẤM DỪNG THU KHI ĐÃ HOÀN THÀNH BÀI TRẢ LỜI CỦA MÌNH)
              </span>
            </div>
          </div>

          <div style={{ background: '#fff', padding: 24, borderRadius: 10, border: '1px solid #cbd5e1' }}>
            <h3 style={{ marginTop: 0, color: '#0f172a' }}>1. Part 1: Social Interaction (2&apos;)</h3>
            <ol style={{ lineHeight: 2, fontSize: 16, color: '#1e293b' }}>
              {TEST1_DATA.speaking.part1.questions.map((q, i) => (
                <li key={i}>{q}</li>
              ))}
            </ol>
            <div style={{ fontSize: 13, color: '#0369a1', marginTop: 8 }}>{micStatus}</div>
            <textarea
              rows={3}
              value={spNotesP1}
              onChange={(e) => setSpNotesP1(e.target.value)}
              placeholder="Ghi chú nhanh dàn ý Part 1 (không bắt buộc)..."
              style={{ width: '100%', marginTop: 12, padding: 10, border: '1px solid #cbd5e1', borderRadius: 6, boxSizing: 'border-box' }}
            />
          </div>
        </div>
      )}

      {/* ================= KỸ NĂNG 4 - PART 2: 1 PHÚT CHUẨN BỊ + 4 PHÚT NÓI ================= */}
      {(examStage === 'speaking_p2_prep60' || examStage === 'speaking_p2_rec') && (
        <div style={{ maxWidth: 920, width: '100%', margin: '24px auto', padding: '0 16px' }}>
          {examStage === 'speaking_p2_prep60' ? (
            <div style={{ background: '#334155', color: '#fff', padding: '18px 24px', borderRadius: 8, marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 17 }}>THỜI GIAN CHUẨN BỊ PART 2: {timeLeft} GIÂY</div>
                <div style={{ fontSize: 13, color: '#cbd5e1', marginTop: 4 }}>
                  Hệ thống đang TẮT chức năng ghi âm để bạn đọc đề và chuẩn bị dàn ý. Hết 60 giây máy sẽ tự động mở thu âm 4 phút.
                </div>
              </div>
              <button
                disabled
                style={{ background: '#64748b', color: '#e2e8f0', border: 'none', padding: '10px 16px', borderRadius: 6, fontWeight: 700, cursor: 'not-allowed' }}
              >
                🔇 Đang tắt ghi âm
              </button>
            </div>
          ) : (
            <div style={{ borderRadius: 6, overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', marginBottom: 24 }}>
              <div style={{ background: '#be123c', color: '#fff', padding: '10px 16px', fontWeight: 700, fontSize: 16 }}>
                BÀI NÓI SỐ 2 ĐANG ĐƯỢC THU ÂM TRỰC TIẾP! ({formatMMSS(timeLeft)})
              </div>
              <div style={{ background: '#090d16', height: 54, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 4, padding: '0 16px 6px' }}>
                {waveBars.map((h, i) => (
                  <div key={i} style={{ width: 6, height: `${h}%`, background: '#38bdf8', borderRadius: 2, transition: 'height 0.15s' }} />
                ))}
              </div>
              <div style={{ background: '#be123c', color: '#fff', padding: '8px 16px', display: 'flex', alignItems: 'center', gap: 16 }}>
                <button
                  onClick={() => handleFinalSubmit(false)}
                  style={{ background: '#16a34a', color: '#fff', border: '1px solid #86efac', padding: '6px 16px', borderRadius: 4, fontWeight: 700, cursor: 'pointer' }}
                >
                  DỪNG THU & NỘP TOÀN BỘ BÀI THI
                </button>
                <span style={{ fontSize: 13, fontStyle: 'italic' }}>
                  (CHỈ BẤM KHI ĐÃ HOÀN THÀNH PHẦN TRẢ LỜI PART 2)
                </span>
              </div>
            </div>
          )}

          <div style={{ background: '#fff', padding: 24, borderRadius: 10, border: '1px solid #cbd5e1' }}>
            <h3 style={{ marginTop: 0, color: '#0f172a' }}>2. Part 2: Topic Discussion (1&apos; chuẩn bị + 4&apos; nói)</h3>
            <div style={{ background: '#f8fafc', padding: 16, borderRadius: 8, border: '1px solid #e2e8f0', lineHeight: 1.7, whiteSpace: 'pre-line', fontSize: 16 }}>
              {TEST1_DATA.speaking.part2.topic}
            </div>
            <textarea
              rows={4}
              value={spNotesP2}
              onChange={(e) => setSpNotesP2(e.target.value)}
              placeholder="Ghi chú nhanh dàn ý trong 1 phút chuẩn bị..."
              style={{ width: '100%', marginTop: 14, padding: 10, border: '1px solid #cbd5e1', borderRadius: 6, boxSizing: 'border-box' }}
            />
          </div>
        </div>
      )}

      {/* ================= THANH CÔNG CỤ CHUYỂN PART CỐ ĐỊNH DƯỚI ĐÁY ================= */}
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: '#ffffff', borderTop: '2px solid #cbd5e1', padding: '10px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 50, boxShadow: '0 -2px 10px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontWeight: 700, fontSize: 14, color: '#334155', marginRight: 6 }}>CHỌN PHẦN THI:</span>

          {(examStage === 'listening' || examStage === 'reading') &&
            [1, 2, 3].map((p) => (
              <button
                key={p}
                onClick={() => {
                  setSubPart(p);
                  if (examStage === 'listening') setIsPlaying(false);
                }}
                style={{
                  padding: '8px 22px',
                  borderRadius: 6,
                  border: subPart === p ? '1.5px solid #0284c7' : '1px solid #cbd5e1',
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: 'pointer',
                  background: subPart === p ? '#0284c7' : '#f8fafc',
                  color: subPart === p ? '#fff' : '#1e293b',
                }}
              >
                Part {p}
              </button>
            ))}

          {examStage === 'writing' &&
            [1, 2].map((p) => (
              <button
                key={p}
                onClick={() => setSubPart(p)}
                style={{
                  padding: '8px 22px',
                  borderRadius: 6,
                  border: subPart === p ? '1.5px solid #0284c7' : '1px solid #cbd5e1',
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: 'pointer',
                  background: subPart === p ? '#0284c7' : '#f8fafc',
                  color: subPart === p ? '#fff' : '#1e293b',
                }}
              >
                Part {p}
              </button>
            ))}

          {(examStage === 'speaking_p1' || examStage === 'speaking_p2_prep60' || examStage === 'speaking_p2_rec') &&
            [1, 2].map((p) => {
              const isCurrentSpPart = (p === 1 && examStage === 'speaking_p1') || (p === 2 && examStage !== 'speaking_p1');
              return (
                <div
                  key={p}
                  style={{
                    padding: '8px 22px',
                    borderRadius: 6,
                    border: isCurrentSpPart ? '1.5px solid #be123c' : '1px solid #cbd5e1',
                    fontWeight: 700,
                    fontSize: 14,
                    background: isCurrentSpPart ? '#be123c' : '#f1f5f9',
                    color: isCurrentSpPart ? '#fff' : '#64748b',
                  }}
                >
                  Part {p}
                </div>
              );
            })}
        </div>

        <div style={{ fontSize: 13, fontWeight: 600, color: '#475569' }}>
          {examStage === 'listening' && `Đang làm: Listening — Part ${subPart}`}
          {examStage === 'reading' && `Đang làm: Reading — Part ${subPart}`}
          {examStage === 'writing' && `Đang làm: Writing — Part ${subPart}`}
          {examStage === 'speaking_p1' && 'Đang thi: Speaking — Part 1'}
          {(examStage === 'speaking_p2_prep60' || examStage === 'speaking_p2_rec') && 'Đang thi: Speaking — Part 2'}
        </div>
      </div>
    </div>
  );
}

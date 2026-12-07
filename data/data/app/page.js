'use client';
import React, { useState, useEffect, useRef } from 'react';
import { INITIAL_ACCOUNTS, TEACHER_ADMIN } from '../data/accounts';
import { TEST1_DATA } from '../data/test1Data';

// Trình phát Audio tùy chỉnh giống hệt giao diện Test-English (Lùi 5s / Play / Tới 5s / Thanh trượt / Âm lượng)
function CustomAudioPlayer({ src }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.load();
    }
  }, [src]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const skip = (sec) => {
    if (!audioRef.current) return;
    const next = Math.max(0, Math.min(duration || 0, audioRef.current.currentTime + sec));
    audioRef.current.currentTime = next;
    setCurrentTime(next);
  };

  const fmt = (t) => {
    if (!t || isNaN(t)) return '00:00';
    const m = Math.floor(t / 60).toString().padStart(2, '0');
    const s = Math.floor(t % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: 12, padding: '10px 18px', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 18, boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
      <audio
        ref={audioRef}
        src={src}
        onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime || 0)}
        onLoadedMetadata={() => setDuration(audioRef.current?.duration || 0)}
        onEnded={() => setIsPlaying(false)}
      />

      <button onClick={() => skip(-5)} title="Lùi 5 giây" style={{ width: 34, height: 34, borderRadius: '50%', border: '2px solid #0f4c5c', background: '#fff', color: '#0f4c5c', fontWeight: 800, fontSize: 12, cursor: 'pointer' }}>
        ↺5
      </button>

      <button onClick={togglePlay} title={isPlaying ? 'Tạm dừng' : 'Phát'} style={{ width: 44, height: 44, borderRadius: '50%', border: 'none', background: '#38b2ac', color: '#fff', fontSize: 18, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {isPlaying ? '❚❚' : '▶'}
      </button>

      <button onClick={() => skip(5)} title="Tới 5 giây" style={{ width: 34, height: 34, borderRadius: '50%', border: '2px solid #0f4c5c', background: '#fff', color: '#0f4c5c', fontWeight: 800, fontSize: 12, cursor: 'pointer' }}>
        ↻5
      </button>

      <span style={{ fontSize: 14, fontWeight: 700, color: '#334155', minWidth: 46 }}>
        {fmt(currentTime)}
      </span>

      <input
        type="range"
        min={0}
        max={duration || 100}
        step={0.1}
        value={currentTime}
        onChange={(e) => {
          const val = Number(e.target.value);
          if (audioRef.current) audioRef.current.currentTime = val;
          setCurrentTime(val);
        }}
        style={{ flex: 1, minWidth: 140, accentColor: '#38b2ac', cursor: 'pointer' }}
      />

      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ color: '#38b2ac', fontSize: 16 }}>🔊</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={volume}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (audioRef.current) audioRef.current.volume = v;
            setVolume(v);
          }}
          style={{ width: 70, accentColor: '#38b2ac', cursor: 'pointer' }}
        />
      </div>
    </div>
  );
}

// Khung hiển thị ảnh tranh Listening Part 1 (tự động dùng ảnh thật nếu có, hoặc hiện thẻ mô tả trực quan)
function PictureOptionCard({ opt, selected, onSelect }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      onClick={onSelect}
      style={{
        flex: '1 1 200px',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}
    >
      <div
        style={{
          width: '100%',
          height: 155,
          border: selected ? '3px solid #38b2ac' : '2px solid #cbd5e1',
          borderRadius: 10,
          background: selected ? '#f0fdfa' : '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 10,
          overflow: 'hidden',
          boxShadow: selected ? '0 4px 12px rgba(56,178,172,0.2)' : 'none'
        }}
      >
        {!imgFailed ? (
          <img
            src={opt.img}
            alt={opt.caption}
            onError={() => setImgFailed(true)}
            style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
          />
        ) : (
          <div style={{ textAlign: 'center', color: '#334155', fontSize: 13, lineHeight: 1.5, padding: 6 }}>
            <div style={{ fontSize: 26, marginBottom: 6 }}>🖼️</div>
            <strong>Option {opt.key}</strong>
            <div>{opt.caption}</div>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10 }}>
        <span
          style={{
            width: 18,
            height: 18,
            borderRadius: '50%',
            border: selected ? '5px solid #38b2ac' : '2px solid #94a3b8',
            display: 'inline-block',
            background: '#fff'
          }}
        />
        <span
          style={{
            width: 26,
            height: 26,
            borderRadius: '50%',
            background: selected ? '#38b2ac' : '#e2e8f0',
            color: selected ? '#fff' : '#334155',
            fontWeight: 800,
            fontSize: 13,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          {opt.key}
        </span>
      </div>
    </div>
  );
}

export default function FullB1MockExam() {
  const [accounts, setAccounts] = useState(INITIAL_ACCOUNTS);
  const [teacherPass, setTeacherPass] = useState(TEACHER_ADMIN.defaultPassword);
  const [submissionsLog, setSubmissionsLog] = useState([]);

  const [screen, setScreen] = useState('login'); // login | exam | result | teacher
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [currentUser, setCurrentUser] = useState(null);

  // Modal đổi mật khẩu
  const [showPwdModal, setShowPwdModal] = useState(false);
  const [pwdUser, setPwdUser] = useState('');
  const [oldPwd, setOldPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [pwdMsg, setPwdMsg] = useState('');

  // Điều hướng kỹ năng & phần thi: L1, L2, L3, R1, R2, R3, W1, W2, S1, S2
  const [activeTab, setActiveTab] = useState('L1');
  const [timeLeft, setTimeLeft] = useState(5400); // 90 phút tổng bài thi 4 kỹ năng

  // Trạng thái câu trả lời của thí sinh
  const [mcqAnswers, setMcqAnswers] = useState({}); // { 1: 'B', ..., 40: 'D' }
  const [w1Ans, setW1Ans] = useState(['', '', '', '', '']);
  const [w2Text, setW2Text] = useState('');
  const [speakingNotes, setSpeakingNotes] = useState('');

  // Chống gian lận (thu bài tự động lần 3)
  const [isBlurred, setIsBlurred] = useState(false);
  const [violationCount, setViolationCount] = useState(0);
  const [autoSubmittedByViolation, setAutoSubmittedByViolation] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [confirmModal, setConfirmModal] = useState(false);

  // Kết quả chấm
  const [isGrading, setIsGrading] = useState(false);
  const [report, setReport] = useState(null);
  const [aiResult, setAiResult] = useState(null);
  const [showAnswerKey, setShowAnswerKey] = useState(false);

  // Tải danh sách tài khoản đã đổi mật khẩu từ localStorage
  useEffect(() => {
    try {
      const savedAcc = localStorage.getItem('fobi_b1_accounts_v1');
      if (savedAcc) setAccounts(JSON.parse(savedAcc));
      const savedLogs = localStorage.getItem('fobi_b1_logs_v1');
      if (savedLogs) setSubmissionsLog(JSON.parse(savedLogs));
      const savedTPwd = localStorage.getItem('fobi_b1_teacher_pwd');
      if (savedTPwd) setTeacherPass(savedTPwd);
    } catch (_) {}
  }, []);

  const latestRef = useRef({
    mcqAnswers,
    w1Ans,
    w2Text,
    speakingNotes,
    currentUser,
    violationCount: 0,
    isSubmitting: false
  });

  useEffect(() => {
    latestRef.current = {
      ...latestRef.current,
      mcqAnswers,
      w1Ans,
      w2Text,
      speakingNotes,
      currentUser,
      violationCount
    };
  }, [mcqAnswers, w1Ans, w2Text, speakingNotes, currentUser, violationCount]);

  useEffect(() => {
    if (screen !== 'exam') return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitExam(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [screen]);

  useEffect(() => {
    if (screen !== 'exam') return;

    const triggerAlert = (reason) => {
      if (latestRef.current.isSubmitting) return;
      const nextCount = latestRef.current.violationCount + 1;
      latestRef.current.violationCount = nextCount;
      setViolationCount(nextCount);

      if (nextCount >= 3) {
        setAutoSubmittedByViolation(true);
        handleSubmitExam(true, nextCount);
        return;
      }
      setIsBlurred(true);
      setToastMsg(`⚠️ CẢNH BÁO LẦN ${nextCount}/3: ${reason}`);
    };

    const onContext = (e) => e.preventDefault();
    const onKeyDown = (e) => {
      if (
        e.key === 'PrintScreen' ||
        (e.ctrlKey && ['c', 'p', 's', 'u'].includes(e.key.toLowerCase())) ||
        e.key === 'F12'
      ) {
        e.preventDefault();
        triggerAlert('Không được phép chụp màn hình hoặc sao chép đề thi!');
      }
    };
    const onVisibility = () => {
      if (document.hidden) triggerAlert('Bạn vừa rời khỏi màn hình phòng thi!');
    };
    const onBlur = () => {
      triggerAlert('Cửa sổ thi mất tiêu điểm!');
    };

    document.addEventListener('contextmenu', onContext);
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    return () => {
      document.removeEventListener('contextmenu', onContext);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
    };
  }, [screen]);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m} : ${s}`;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const u = username.trim().toLowerCase();
    const p = password.trim();

    if (u === TEACHER_ADMIN.username && p === teacherPass) {
      setLoginError('');
      setScreen('teacher');
      return;
    }

    const found = accounts.find((acc) => acc.username.toLowerCase() === u && acc.password === p);
    if (!found) {
      setLoginError('Tài khoản hoặc mật khẩu không chính xác!');
      return;
    }

    setLoginError('');
    setCurrentUser(found);
    setMcqAnswers({});
    setW1Ans(['', '', '', '', '']);
    setW2Text('');
    setSpeakingNotes('');
    setViolationCount(0);
    setAutoSubmittedByViolation(false);
    setIsBlurred(false);
    setTimeLeft(5400);
    setActiveTab('L1');
    latestRef.current = {
      mcqAnswers: {},
      w1Ans: ['', '', '', '', ''],
      w2Text: '',
      speakingNotes: '',
      currentUser: found,
      violationCount: 0,
      isSubmitting: false
    };
    setScreen('exam');
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    const u = pwdUser.trim().toLowerCase();
    if (!newPwd.trim() || newPwd.trim().length < 4) {
      setPwdMsg('❌ Mật khẩu mới phải có ít nhất 4 ký tự.');
      return;
    }

    if (u === TEACHER_ADMIN.username && oldPwd.trim() === teacherPass) {
      setTeacherPass(newPwd.trim());
      localStorage.setItem('fobi_b1_teacher_pwd', newPwd.trim());
      setPwdMsg('✔ Đổi mật khẩu Giáo viên thành công!');
      return;
    }

    const idx = accounts.findIndex((a) => a.username.toLowerCase() === u && a.password === oldPwd.trim());
    if (idx === -1) {
      setPwdMsg('❌ Tên tài khoản hoặc mật khẩu cũ không đúng!');
      return;
    }

    const updated = [...accounts];
    updated[idx] = { ...updated[idx], password: newPwd.trim() };
    setAccounts(updated);
    localStorage.setItem('fobi_b1_accounts_v1', JSON.stringify(updated));
    setPwdMsg(`✔ Đã cập nhật mật khẩu mới cho tài khoản ${updated[idx].username}!`);
  };

  const normalizeSentence = (str) =>
    (str || '')
      .toLowerCase()
      .replace(/[.,!?;:'"()]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  const evaluateFullTest = (snap) => {
    // 1. Chấm Listening (20 câu -> thang 10)
    const allListeningQ = [
      ...TEST1_DATA.listening.part1.questions,
      ...TEST1_DATA.listening.part2.questions,
      ...TEST1_DATA.listening.part3.questions
    ];
    let lCorrect = 0;
    const listeningDetails = allListeningQ.map((q) => {
      const userChoice = snap.mcqAnswers[q.id] || '';
      const isRight = userChoice === q.correct;
      if (isRight) lCorrect += 1;
      return { id: q.id, userChoice, correct: q.correct, isRight, explanation: q.explanation };
    });
    const listeningScore10 = Number(((lCorrect / 20) * 10).toFixed(1));

    // 2. Chấm Reading (20 câu -> thang 10)
    const allReadingQ = [
      ...TEST1_DATA.reading.part1,
      ...TEST1_DATA.reading.part2.questions,
      ...TEST1_DATA.reading.part3.questions
    ];
    let rCorrect = 0;
    const readingDetails = allReadingQ.map((q) => {
      const userChoice = snap.mcqAnswers[q.id] || '';
      const isRight = userChoice === q.correct;
      if (isRight) rCorrect += 1;
      return { id: q.id, userChoice, correct: q.correct, isRight, explanation: q.explanation };
    });
    const readingScore10 = Number(((rCorrect / 20) * 10).toFixed(1));

    // 3. Chấm sơ bộ Writing Part 1 (5 câu linh hoạt)
    let w1Correct = 0;
    const w1Details = TEST1_DATA.writing.part1.map((q, idx) => {
      const uAns = (snap.w1Ans[idx] || '').trim();
      const normU = normalizeSentence(uAns);
      const normPre = normalizeSentence(q.prefix);
      const normSuf = normalizeSentence(q.suffix);

      const variants = q.sampleAnswer.split('/').map((v) => normalizeSentence(v));
      const validSet = new Set();
      variants.forEach((v) => {
        validSet.add(v);
        validSet.add(normalizeSentence(`${normPre} ${v} ${normSuf}`));
        validSet.add(normalizeSentence(`${normPre} ${v}`));
        validSet.add(normalizeSentence(`${v} ${normSuf}`));
      });

      const ok = normU.length > 0 && validSet.has(normU);
      if (ok) w1Correct += 1;
      return { id: q.id, userAnswer: uAns, isRight: ok, sampleAnswer: q.sampleAnswer, grammarNote: q.grammarNote };
    });

    const words = snap.w2Text.trim() ? snap.w2Text.trim().split(/\s+/).length : 0;
    const estW2 = words === 0 ? 0 : words >= 32 && words <= 48 ? 16 : 11;
    const w1Pts = w1Correct * 2;
    const writingScore10 = Number((((w1Pts + estW2) / 30) * 10).toFixed(1));

    return {
      lCorrect,
      listeningScore10,
      listeningDetails,
      rCorrect,
      readingScore10,
      readingDetails,
      w1Correct,
      w1Details,
      words,
      writingScore10
    };
  };

  const handleSubmitExam = async (forcedByViolation = false, finalViolations = null) => {
    if (latestRef.current.isSubmitting) return;
    latestRef.current.isSubmitting = true;

    const snap = latestRef.current;
    const vCount = finalViolations !== null ? finalViolations : snap.violationCount;
    setConfirmModal(false);
    setIsBlurred(false);

    const evalRes = evaluateFullTest(snap);
    setReport(evalRes);
    setScreen('result');
    setIsGrading(true);

    // Tạo chuỗi kiểm soát chi tiết từng câu trả lời (Q1..Q40 + Writing)
    const answerAuditString = Array.from({ length: 40 }, (_, i) => {
      const qNum = i + 1;
      const ans = snap.mcqAnswers[qNum] || '-';
      return `Q${qNum}:${ans}`;
    }).join(', ');

    const logRecord = {
      timestamp: new Date().toLocaleString('vi-VN'),
      username: snap.currentUser.username,
      fullName: snap.currentUser.fullName,
      sbd: snap.currentUser.sbd,
      listening: `${evalRes.listeningScore10}/10 (${evalRes.lCorrect}/20)`,
      reading: `${evalRes.readingScore10}/10 (${evalRes.rCorrect}/20)`,
      writing: `${evalRes.writingScore10}/10`,
      violations: forcedByViolation ? `TỰ THU BÀI (${vCount}/3)` : `${vCount} lần`,
      mcqAudit: answerAuditString,
      w1Text: snap.w1Ans.join(' | '),
      w2Text: snap.w2Text
    };

    const nextLogs = [logRecord, ...submissionsLog];
    setSubmissionsLog(nextLogs);
    try {
      localStorage.setItem('fobi_b1_logs_v1', JSON.stringify(nextLogs));
    } catch (_) {}

    try {
      const res = await fetch('/api/grade-test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: `${snap.currentUser.fullName} [${snap.currentUser.username}]`,
          sbd: snap.currentUser.sbd,
          testTitle: `${TEST1_DATA.testTitle} (${logRecord.violations})`,
          listeningScore10: evalRes.listeningScore10,
          readingScore10: evalRes.readingScore10,
          mcqAudit: answerAuditString,
          part1Questions: TEST1_DATA.writing.part1,
          part1Answers: snap.w1Ans,
          part2Prompt: TEST1_DATA.writing.part2.prompt,
          part2Text: snap.w2Text,
          speakingNotes: snap.speakingNotes
        })
      });
      if (res.ok) {
        const data = await res.json();
        setAiResult(data);
      }
    } catch (e) {
      console.warn('AI background fallback:', e);
    } finally {
      setIsGrading(false);
    }
  };

  // ================= MÀN HÌNH 1: ĐĂNG NHẬP & ĐỔI MẬT KHẨU =================
  if (screen === 'login') {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #2b6cb0 0%, #553c9a 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Arial, sans-serif', color: '#fff', padding: 20 }}>
        <div style={{ width: 920, maxWidth: '100%', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 30, background: 'rgba(255,255,255,0.08)', padding: 36, borderRadius: 16 }}>
          <div style={{ flex: '1 1 340px', textAlign: 'center' }}>
            <div style={{ fontSize: 52, marginBottom: 8 }}>❖</div>
            <h1 style={{ fontSize: 34, margin: 0, fontWeight: 800, letterSpacing: 1 }}>FOBI B1 NNKC</h1>
            <p style={{ fontSize: 16, opacity: 0.9, marginTop: 8 }}>
              Hệ thống thi giả lập 4 kỹ năng chuẩn định dạng<br />
              <strong>TEST 1 — Listening • Reading • Writing • Speaking</strong>
            </p>
            <div style={{ marginTop: 20, background: 'rgba(0,0,0,0.2)', padding: 14, borderRadius: 10, fontSize: 13, lineHeight: 1.6 }}>
              • Tài khoản chính thức: <strong>hv01 – hv20</strong><br />
              • Tài khoản dự phòng: <strong>dp01 – dp30</strong><br />
              • Cổng kiểm soát giáo viên: <strong>thaytuan</strong>
            </div>
          </div>

          <form onSubmit={handleLogin} style={{ flex: '1 1 340px', background: 'rgba(255,255,255,0.12)', padding: 30, borderRadius: 12 }}>
            <h3 style={{ marginTop: 0, marginBottom: 18, textAlign: 'center' }}>ĐĂNG NHẬP PHÒNG THI</h3>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Tên đăng nhập (vd: hv01)"
              style={{ width: '100%', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.35)', borderRadius: 8, color: '#fff', padding: '11px 14px', marginBottom: 14, fontSize: 15, outline: 'none' }}
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mật khẩu riêng"
              style={{ width: '100%', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.35)', borderRadius: 8, color: '#fff', padding: '11px 14px', marginBottom: 16, fontSize: 15, outline: 'none' }}
            />
            {loginError && <div style={{ color: '#feb2b2', fontSize: 13, marginBottom: 12 }}>{loginError}</div>}
            <button
              type="submit"
              style={{ width: '100%', padding: '12px', borderRadius: 24, border: 'none', background: '#1cc88a', color: '#fff', fontWeight: 800, fontSize: 15, cursor: 'pointer', marginBottom: 12 }}
            >
              VÀO THI NGAY
            </button>
            <div style={{ textAlign: 'center' }}>
              <button
                type="button"
                onClick={() => {
                  setPwdUser(username);
                  setOldPwd('');
                  setNewPwd('');
                  setPwdMsg('');
                  setShowPwdModal(true);
                }}
                style={{ background: 'transparent', border: 'none', color: '#cbd5e1', textDecoration: 'underline', fontSize: 13, cursor: 'pointer' }}
              >
                Đổi mật khẩu tài khoản
              </button>
            </div>
          </form>
        </div>

        {/* Modal đổi mật khẩu */}
        {showPwdModal && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: 16 }}>
            <form onSubmit={handleChangePassword} style={{ background: '#fff', color: '#1e293b', padding: 26, borderRadius: 12, width: 400, maxWidth: '100%' }}>
              <h3 style={{ marginTop: 0 }}>Đổi Mật Khẩu Tài Khoản</h3>
              <input
                value={pwdUser}
                onChange={(e) => setPwdUser(e.target.value)}
                placeholder="Tên tài khoản (vd: hv01)"
                style={{ width: '100%', padding: 10, marginBottom: 10, borderRadius: 6, border: '1px solid #cbd5e1' }}
              />
              <input
                type="password"
                value={oldPwd}
                onChange={(e) => setOldPwd(e.target.value)}
                placeholder="Mật khẩu hiện tại"
                style={{ width: '100%', padding: 10, marginBottom: 10, borderRadius: 6, border: '1px solid #cbd5e1' }}
              />
              <input
                type="password"
                value={newPwd}
                onChange={(e) => setNewPwd(e.target.value)}
                placeholder="Mật khẩu mới (tối thiểu 4 ký tự)"
                style={{ width: '100%', padding: 10, marginBottom: 12, borderRadius: 6, border: '1px solid #cbd5e1' }}
              />
              {pwdMsg && <div style={{ fontSize: 13, marginBottom: 12, color: pwdMsg.includes('✔') ? '#15803d' : '#dc2626', fontWeight: 700 }}>{pwdMsg}</div>}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button type="button" onClick={() => setShowPwdModal(false)} style={{ padding: '8px 16px', borderRadius: 6, border: '1px solid #cbd5e1', background: '#f8fafc', cursor: 'pointer' }}>Đóng</button>
                <button type="submit" style={{ padding: '8px 18px', borderRadius: 6, border: 'none', background: '#2563eb', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>Lưu mật khẩu</button>
              </div>
            </form>
          </div>
        )}
      </div>
    );
  }

  // ================= MÀN HÌNH 2: CỔNG GIÁO VIÊN (QUẢN LÝ 50 TK & BÀI LÀM) =================
  if (screen === 'teacher') {
    return (
      <div style={{ minHeight: '100vh', background: '#f1f5f9', padding: 24, fontFamily: 'Arial, sans-serif', color: '#0f172a' }}>
        <div style={{ maxWidth: 1140, margin: '0 auto' }}>
          <div style={{ background: '#fff', padding: 22, borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <div>
              <h2 style={{ margin: 0 }}>CỔNG KIỂM SOÁT GIÁO VIÊN — {TEACHER_ADMIN.fullName}</h2>
              <div style={{ fontSize: 13, color: '#475569', marginTop: 4 }}>
                Quản lý 20 tài khoản chính thức + 30 tài khoản dự phòng &amp; theo dõi chi tiết từng câu trả lời của học viên
              </div>
            </div>
            <button onClick={() => setScreen('login')} style={{ background: '#1e293b', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>
              Đăng xuất
            </button>
          </div>

          <div style={{ background: '#fff', padding: 22, borderRadius: 12, marginBottom: 22, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <h3 style={{ marginTop: 0 }}>1. Nhật Ký Bài Nộp &amp; Kiểm Soát Từng Câu Trả Lời</h3>
            {submissionsLog.length === 0 ? (
              <p style={{ color: '#64748b', fontSize: 14 }}>Chưa có bài nộp nào trên trình duyệt này. (Dữ liệu từ mọi thiết bị học viên cũng được đồng bộ thẳng về Google Sheets của Thầy).</p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <thead>
                    <tr style={{ background: '#e2e8f0', textAlign: 'left' }}>
                      <th style={{ padding: 10 }}>Thời gian</th>
                      <th style={{ padding: 10 }}>TK / SBD</th>
                      <th style={{ padding: 10 }}>Listening</th>
                      <th style={{ padding: 10 }}>Reading</th>
                      <th style={{ padding: 10 }}>Writing</th>
                      <th style={{ padding: 10 }}>Bảo mật</th>
                      <th style={{ padding: 10 }}>Chi tiết 40 câu &amp; Bài viết</th>
                    </tr>
                  </thead>
                  <tbody>
                    {submissionsLog.map((log, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid #e2e8f0', verticalAlign: 'top' }}>
                        <td style={{ padding: 10 }}>{log.timestamp}</td>
                        <td style={{ padding: 10 }}><strong>{log.username}</strong> ({log.sbd})</td>
                        <td style={{ padding: 10 }}>{log.listening}</td>
                        <td style={{ padding: 10 }}>{log.reading}</td>
                        <td style={{ padding: 10 }}>{log.writing}</td>
                        <td style={{ padding: 10, color: log.violations.includes('TỰ THU') ? '#dc2626' : '#334155', fontWeight: 700 }}>{log.violations}</td>
                        <td style={{ padding: 10, maxWidth: 420 }}>
                          <div style={{ marginBottom: 4 }}><strong>MCQ (Q1-Q40):</strong> {log.mcqAudit}</div>
                          <div style={{ marginBottom: 4 }}><strong>Writing P1:</strong> {log.w1Text}</div>
                          <div><strong>Writing P2:</strong> {log.w2Text}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div style={{ background: '#fff', padding: 22, borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <h3 style={{ marginTop: 0 }}>2. Danh Sách 50 Tài Khoản (20 Chính Thức + 30 Dự Phòng)</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: 10, fontSize: 13 }}>
              {accounts.map((acc) => (
                <div key={acc.username} style={{ padding: 10, border: '1px solid #cbd5e1', borderRadius: 8, background: acc.group === 'Chính thức' ? '#f0fdf4' : '#f8fafc' }}>
                  <div><strong>{acc.username}</strong> • {acc.sbd} ({acc.group})</div>
                  <div>Mật khẩu: <code style={{ background: '#e2e8f0', padding: '2px 6px', borderRadius: 4, fontWeight: 700 }}>{acc.password}</code></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ================= MÀN HÌNH 3: PHIẾU KẾT QUẢ & ĐÁP ÁN CHI TIẾT =================
  if (screen === 'result' && report) {
    const finalW10 = aiResult ? Number(((Number(aiResult.totalScore30) / 30) * 10).toFixed(1)) : report.writingScore10;

    return (
      <div style={{ minHeight: '100vh', background: '#f1f5f9', padding: '28px 16px', fontFamily: 'Arial, sans-serif', color: '#1e293b' }}>
        <div style={{ maxWidth: 1040, margin: '0 auto' }}>
          {autoSubmittedByViolation && (
            <div style={{ background: '#fee2e2', border: '1px solid #f87171', color: '#991b1b', padding: 14, borderRadius: 10, marginBottom: 16, fontWeight: 700 }}>
              🚨 HỆ THỐNG ĐÃ TỰ ĐỘNG THU BÀI DO VI PHẠM QUY CHẾ PHÒNG THI QUÁ 3 LẦN.
            </div>
          )}

          <div style={{ background: '#fff', padding: 24, borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14, marginBottom: 20 }}>
            <div>
              <h1 style={{ margin: '0 0 6px 0', fontSize: 24 }}>PHIẾU KẾT QUẢ BÀI THI GIẢ LẬP B1 NNKC — TEST 1</h1>
              <div style={{ fontSize: 14, color: '#475569' }}>
                Thí sinh: <strong>{currentUser.fullName}</strong> • Tài khoản: <strong>{currentUser.username}</strong> • SBD: <strong>{currentUser.sbd}</strong> • Cảnh báo bảo mật: <strong>{violationCount} lần</strong>
              </div>
            </div>
            <button onClick={() => setScreen('login')} style={{ background: '#1e293b', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>
              Thoát phòng thi
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 20 }}>
            <div style={{ background: '#fff', padding: 20, borderRadius: 12, borderTop: '4px solid #38b2ac' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b' }}>LISTENING (20 CÂU)</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: '#0d9488', margin: '6px 0' }}>{report.listeningScore10} / 10</div>
              <div style={{ fontSize: 13 }}>Đúng {report.lCorrect}/20 câu</div>
            </div>
            <div style={{ background: '#fff', padding: 20, borderRadius: 12, borderTop: '4px solid #3b82f6' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b' }}>READING (20 CÂU)</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: '#2563eb', margin: '6px 0' }}>{report.readingScore10} / 10</div>
              <div style={{ fontSize: 13 }}>Đúng {report.rCorrect}/20 câu</div>
            </div>
            <div style={{ background: '#fff', padding: 20, borderRadius: 12, borderTop: '4px solid #f59e0b' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b' }}>WRITING (PART 1 &amp; 2)</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: '#d97706', margin: '6px 0' }}>{finalW10} / 10</div>
              <div style={{ fontSize: 13 }}>{isGrading ? '⏳ AI đang chấm bài viết...' : `Part 2: ${report.words} từ`}</div>
            </div>
            <div style={{ background: '#fff', padding: 20, borderRadius: 12, borderTop: '4px solid #8b5cf6' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b' }}>SPEAKING (PART 1 &amp; 2)</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#7c3aed', margin: '10px 0' }}>Đã lưu dàn ý</div>
              <div style={{ fontSize: 13 }}>Xem bài mẫu chuẩn B1 bên dưới</div>
            </div>
          </div>

          {aiResult && (
            <div style={{ background: '#fff', padding: 22, borderRadius: 12, marginBottom: 20 }}>
              <h3 style={{ marginTop: 0 }}>Nhận xét chi tiết từ Gemini AI (Kỹ năng Writing)</h3>
              <p style={{ fontSize: 14, lineHeight: 1.7 }}>
                <strong>Điểm thô Writing:</strong> {aiResult.totalScore30}/30đ (Part 1: {aiResult.part1Score}/10đ — Part 2: {aiResult.part2Score}/20đ)<br />
                <strong>Bài mẫu nâng cấp gợi ý:</strong> <em>"{aiResult.improvedSample}"</em>
              </p>
            </div>
          )}

          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <button
              onClick={() => setShowAnswerKey(!showAnswerKey)}
              style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '12px 26px', borderRadius: 10, fontWeight: 700, fontSize: 14, cursor: 'pointer' }}
            >
              {showAnswerKey ? 'ẨN ĐÁP ÁN, SCRIPT & GIẢI THÍCH CHI TIẾT' : 'XEM ĐÁP ÁN, AUDIO SCRIPT & GIẢI THÍCH CHI TIẾT (40 CÂU + WRITING + SPEAKING)'}
            </button>
          </div>

          {showAnswerKey && (
            <div style={{ background: '#fff', padding: 24, borderRadius: 12 }}>
              <h3 style={{ color: '#0d9488', marginTop: 0 }}>I. LISTENING ANSWER KEY &amp; EXPLANATIONS (Q1 – Q20)</h3>
              {report.listeningDetails.map((item) => (
                <div key={item.id} style={{ padding: 10, borderRadius: 8, background: item.isRight ? '#f0fdf4' : '#fef2f2', marginBottom: 8, fontSize: 14 }}>
                  <strong>Câu {item.id}:</strong> Bạn chọn <strong>{item.userChoice || 'Bỏ trống'}</strong> | Đáp án đúng: <strong style={{ color: '#15803d' }}>{item.correct}</strong> — {item.explanation}
                </div>
              ))}

              <h3 style={{ color: '#2563eb', marginTop: 22 }}>II. READING ANSWER KEY &amp; EXPLANATIONS (Q21 – Q40)</h3>
              {report.readingDetails.map((item, idx) => (
                <div key={item.id} style={{ padding: 10, borderRadius: 8, background: item.isRight ? '#f0fdf4' : '#fef2f2', marginBottom: 8, fontSize: 14 }}>
                  <strong>Câu {idx + 1} (Mã {item.id}):</strong> Bạn chọn <strong>{item.userChoice || 'Bỏ trống'}</strong> | Đáp án đúng: <strong style={{ color: '#15803d' }}>{item.correct}</strong> — {item.explanation}
                </div>
              ))}

              <h3 style={{ color: '#d97706', marginTop: 22 }}>III. WRITING SAMPLE ANSWERS</h3>
              {report.w1Details.map((w) => (
                <div key={w.id} style={{ padding: 10, background: '#f8fafc', borderRadius: 8, marginBottom: 8, fontSize: 14 }}>
                  <strong>Câu {w.id}:</strong> Bài làm: <em>"{w.userAnswer || 'Bỏ trống'}"</em> → Đáp án chuẩn: <strong style={{ color: '#1d4ed8' }}>{w.sampleAnswer}</strong> ({w.grammarNote})
                </div>
              ))}
              <div style={{ padding: 12, background: '#fffbeb', borderRadius: 8, fontSize: 14, whiteSpace: 'pre-line' }}>
                <strong>Bài mẫu Writing Part 2 (35–45 từ):</strong><br />{TEST1_DATA.writing.part2.sampleAnswer}
              </div>

              <h3 style={{ color: '#7c3aed', marginTop: 22 }}>IV. SPEAKING SAMPLE ANSWERS (PART 1 &amp; PART 2)</h3>
              {TEST1_DATA.speaking.part1.map((sp, i) => (
                <div key={i} style={{ padding: 10, background: '#f5f3ff', borderRadius: 8, marginBottom: 8, fontSize: 14 }}>
                  <strong>{sp.q}</strong><br /><em>{sp.sample}</em>
                </div>
              ))}
              <div style={{ padding: 12, background: '#f5f3ff', borderRadius: 8, fontSize: 14, whiteSpace: 'pre-line' }}>
                <strong>Part 2 Sample Answer:</strong><br />{TEST1_DATA.speaking.part2.sample}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ================= MÀN HÌNH 4: GIAO DIỆN PHÒNG THI 4 KỸ NĂNG =================
  const answeredCount = Object.keys(mcqAnswers).length + w1Ans.filter((x) => x.trim()).length + (w2Text.trim() ? 1 : 0);

  const navOrder = ['L1', 'L2', 'L3', 'R1', 'R2', 'R3', 'W1', 'W2', 'S1', 'S2'];
  const goNextPart = () => {
    const idx = navOrder.indexOf(activeTab);
    if (idx < navOrder.length - 1) setActiveTab(navOrder[idx + 1]);
    else setConfirmModal(true);
  };

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', fontFamily: 'Arial, sans-serif', background: '#f8fafc', userSelect: 'none', position: 'relative' }}>
      {/* Watermark định danh toàn màn hình */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 15, overflow: 'hidden', display: 'flex', flexWrap: 'wrap', alignContent: 'space-around', justifyContent: 'space-around', opacity: 0.14 }}>
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} style={{ transform: 'rotate(-26deg)', fontSize: 15, fontWeight: 900, color: '#dc2626', padding: '18px 22px', whiteSpace: 'nowrap' }}>
            {currentUser.username.toUpperCase()} • {currentUser.sbd} • FOBI B1
          </div>
        ))}
      </div>

      {/* Màn chắn đen cảnh báo vi phạm */}
      {isBlurred && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.98)', zIndex: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', textAlign: 'center', padding: 24 }}>
          <div style={{ fontSize: 50, marginBottom: 10 }}>🚨</div>
          <h2 style={{ color: '#fc8181', margin: '0 0 10px 0' }}>CẢNH BÁO VI PHẠM QUY CHẾ ({violationCount}/3 LẦN)</h2>
          <p style={{ maxWidth: 460, lineHeight: 1.6, fontSize: 15 }}>
            Hệ thống phát hiện thao tác rời màn hình thi hoặc chụp ảnh. Nếu vi phạm thêm <strong>{3 - violationCount} lần</strong> nữa, bài thi sẽ <strong>TỰ ĐỘNG NỘP</strong> ngay lập tức!
          </p>
          <button onClick={() => setIsBlurred(false)} style={{ marginTop: 16, padding: '10px 26px', borderRadius: 20, border: 'none', background: '#e53e3e', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>
            TIẾP TỤC LÀM BÀI
          </button>
        </div>
      )}

      {/* Header trên cùng */}
      <div style={{ height: 48, background: '#e2e8f0', borderBottom: '1px solid #cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px', flexShrink: 0, zIndex: 20 }}>
        <div style={{ fontWeight: 700, color: '#1e293b', fontSize: 14 }}>
          {currentUser.fullName} ({currentUser.username} • {currentUser.sbd})
        </div>

        <div style={{ background: '#3b82f6', color: '#fff', padding: '5px 30px', borderRadius: '0 0 16px 16px', fontWeight: 800, fontSize: 19, letterSpacing: 1 }}>
          {formatTime(timeLeft)}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: '#334155' }}>ĐÃ LÀM: {answeredCount}/46 MỤC</span>
          <button onClick={() => setConfirmModal(true)} style={{ background: '#e53e3e', color: '#fff', border: 'none', padding: '6px 14px', borderRadius: 16, fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>
            NỘP BÀI
          </button>
        </div>
      </div>

      {/* Khu vực nội dung chính (Tự động chia đôi màn hình khi ở L3, R2, R3) */}
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', background: '#fff', zIndex: 5 }}>
        {toastMsg && (
          <div style={{ position: 'fixed', top: 60, left: '50%', transform: 'translateX(-50%)', background: toastMsg.includes('CẢNH BÁO') ? '#e53e3e' : '#16a34a', color: '#fff', padding: '8px 24px', borderRadius: 6, fontWeight: 700, zIndex: 50 }}>
            {toastMsg}
          </div>
        )}

        {/* --- LISTENING PART 1 (GIAO DIỆN TRANH GIỐNG ẢNH) --- */}
        {activeTab === 'L1' && (
          <div style={{ flex: 1, overflowY: 'auto', padding: '22px 28px' }}>
            <div style={{ maxWidth: 880, margin: '0 auto' }}>
              <CustomAudioPlayer src={TEST1_DATA.listening.part1.audioUrl} />
              <h2 style={{ margin: '0 0 6px 0', fontSize: 22, fontWeight: 800, color: '#0f172a' }}>LISTENING PART 1</h2>
              <div style={{ color: '#38b2ac', fontWeight: 700, fontSize: 17, marginBottom: 6 }}>Questions 1–7</div>
              <p style={{ fontStyle: 'italic', color: '#475569', marginTop: 0, marginBottom: 22 }}>For each question, choose the correct answer.</p>

              {TEST1_DATA.listening.part1.questions.map((q) => (
                <div key={q.id} style={{ marginBottom: 30, paddingBottom: 22, borderBottom: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                    <span style={{ width: 28, height: 28, borderRadius: '50%', background: '#38b2ac', color: '#fff', fontWeight: 800, fontSize: 14, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                      {q.id}
                    </span>
                    <span style={{ fontSize: 16, fontWeight: 700, color: '#1e293b' }}>{q.question}</span>
                  </div>

                  <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                    {q.options.map((opt) => (
                      <PictureOptionCard
                        key={opt.key}
                        opt={opt}
                        selected={mcqAnswers[q.id] === opt.key}
                        onSelect={() => setMcqAnswers({ ...mcqAnswers, [q.id]: opt.key })}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- LISTENING PART 2 --- */}
        {activeTab === 'L2' && (
          <div style={{ flex: 1, overflowY: 'auto', padding: '22px 28px' }}>
            <div style={{ maxWidth: 860, margin: '0 auto' }}>
              <CustomAudioPlayer src={TEST1_DATA.listening.part2.audioUrl} />
              <h2 style={{ margin: '0 0 6px 0', fontSize: 22, fontWeight: 800 }}>LISTENING PART 2</h2>
              <div style={{ color: '#38b2ac', fontWeight: 700, fontSize: 17, marginBottom: 6 }}>Questions 8–13</div>
              <p style={{ fontStyle: 'italic', color: '#475569', marginTop: 0, marginBottom: 20 }}>{TEST1_DATA.listening.part2.instruction}</p>

              {TEST1_DATA.listening.part2.questions.map((q) => (
                <div key={q.id} style={{ marginBottom: 20, padding: 16, borderRadius: 10, border: '1px solid #e2e8f0', background: '#f8fafc' }}>
                  <div style={{ fontWeight: 700, marginBottom: 10, fontSize: 15 }}>{q.id}. {q.question}</div>
                  {q.options.map((opt) => {
                    const key = opt.charAt(0);
                    const checked = mcqAnswers[q.id] === key;
                    return (
                      <label key={key} style={{ display: 'block', padding: '7px 10px', marginBottom: 6, borderRadius: 6, background: checked ? '#ccfbf1' : '#fff', border: checked ? '1px solid #14b8a6' : '1px solid #cbd5e1', cursor: 'pointer', fontSize: 14 }}>
                        <input
                          type="radio"
                          name={`q_${q.id}`}
                          checked={checked}
                          onChange={() => setMcqAnswers({ ...mcqAnswers, [q.id]: key })}
                          style={{ marginRight: 8 }}
                        />
                        {opt}
                      </label>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- LISTENING PART 3 (CHIA ĐÔI MÀN HÌNH CÓ THANH TRƯỢT) --- */}
        {activeTab === 'L3' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: '16px 24px' }}>
            <CustomAudioPlayer src={TEST1_DATA.listening.part3.audioUrl} />
            <div style={{ flex: 1, display: 'flex', gap: 18, overflow: 'hidden', flexWrap: 'wrap' }}>
              {/* Cột trái: Đoạn tóm tắt điền từ cuộn độc lập */}
              <div style={{ flex: '1 1 360px', height: '100%', overflowY: 'auto', padding: 20, background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: 10 }}>
                <h3 style={{ marginTop: 0, color: '#0f172a' }}>LISTENING PART 3 — Questions 14–20</h3>
                <p style={{ fontStyle: 'italic', fontSize: 14, color: '#475569' }}>{TEST1_DATA.listening.part3.instruction}</p>
                <div style={{ whiteSpace: 'pre-line', lineHeight: 2, fontSize: 15, background: '#fff', padding: 18, borderRadius: 8, border: '1px solid #e2e8f0' }}>
                  {TEST1_DATA.listening.part3.summaryPassage}
                </div>
              </div>

              {/* Cột phải: Bảng chọn đáp án A/B/C cuộn độc lập */}
              <div style={{ flex: '1 1 360px', height: '100%', overflowY: 'auto', padding: 16, border: '1px solid #cbd5e1', borderRadius: 10 }}>
                {TEST1_DATA.listening.part3.questions.map((q) => (
                  <div key={q.id} style={{ marginBottom: 16, padding: 14, borderRadius: 8, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontWeight: 700, marginBottom: 8, fontSize: 14 }}>{q.question}</div>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      {q.options.map((opt) => {
                        const key = opt.charAt(0);
                        const checked = mcqAnswers[q.id] === key;
                        return (
                          <label key={key} style={{ flex: '1 1 110px', padding: '7px 10px', borderRadius: 6, background: checked ? '#ccfbf1' : '#fff', border: checked ? '1px solid #14b8a6' : '1px solid #cbd5e1', cursor: 'pointer', fontSize: 14 }}>
                            <input
                              type="radio"
                              name={`q_${q.id}`}
                              checked={checked}
                              onChange={() => setMcqAnswers({ ...mcqAnswers, [q.id]: key })}
                              style={{ marginRight: 6 }}
                            />
                            {opt}
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* --- READING PART 1 (BIỂN BÁO & TIN NHẮN) --- */}
        {activeTab === 'R1' && (
          <div style={{ flex: 1, overflowY: 'auto', padding: '22px 28px' }}>
            <div style={{ maxWidth: 880, margin: '0 auto' }}>
              <h2 style={{ marginTop: 0 }}>READING PART 1 — Signs &amp; Short Messages (Questions 1–5)</h2>
              {TEST1_DATA.reading.part1.map((item, idx) => (
                <div key={item.id} style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center', marginBottom: 24, paddingBottom: 20, borderBottom: '1px solid #e2e8f0' }}>
                  <div style={{ flex: '1 1 280px', background: item.badgeBg, color: item.badgeColor, border: '2px solid #334155', padding: 18, borderRadius: 6, textAlign: 'center', fontWeight: 700, whiteSpace: 'pre-line', lineHeight: 1.5, fontSize: 14 }}>
                    <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 6 }}>Question {idx + 1}</div>
                    {item.signText}
                  </div>
                  <div style={{ flex: '1 1 360px' }}>
                    {item.options.map((opt) => {
                      const key = opt.charAt(0);
                      const checked = mcqAnswers[item.id] === key;
                      return (
                        <label key={key} style={{ display: 'block', padding: '9px 12px', marginBottom: 8, borderRadius: 6, background: checked ? '#dbeafe' : '#f8fafc', border: checked ? '1px solid #2563eb' : '1px solid #cbd5e1', cursor: 'pointer', fontSize: 14 }}>
                          <input
                            type="radio"
                            name={`q_${item.id}`}
                            checked={checked}
                            onChange={() => setMcqAnswers({ ...mcqAnswers, [item.id]: key })}
                            style={{ marginRight: 8 }}
                          />
                          {opt}
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- READING PART 2 (CHIA ĐÔI MÀN HÌNH CÓ THANH TRƯỢT) --- */}
        {activeTab === 'R2' && (
          <div style={{ flex: 1, display: 'flex', gap: 18, overflow: 'hidden', padding: '18px 24px', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 400px', height: '100%', overflowY: 'auto', padding: 22, background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: 10, lineHeight: 1.8, fontSize: 15 }}>
              <h3 style={{ marginTop: 0, color: '#1e3a8a' }}>READING PART 2 — {TEST1_DATA.reading.part2.title}</h3>
              <div style={{ whiteSpace: 'pre-line' }}>{TEST1_DATA.reading.part2.passage}</div>
            </div>

            <div style={{ flex: '1 1 380px', height: '100%', overflowY: 'auto', padding: 18, border: '1px solid #cbd5e1', borderRadius: 10 }}>
              {TEST1_DATA.reading.part2.questions.map((q) => (
                <div key={q.id} style={{ marginBottom: 18, padding: 14, borderRadius: 8, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontWeight: 700, marginBottom: 8, fontSize: 14 }}>{q.question}</div>
                  {q.options.map((opt) => {
                    const key = opt.charAt(0);
                    const checked = mcqAnswers[q.id] === key;
                    return (
                      <label key={key} style={{ display: 'block', padding: '7px 10px', marginBottom: 6, borderRadius: 6, background: checked ? '#dbeafe' : '#fff', border: checked ? '1px solid #2563eb' : '1px solid #cbd5e1', cursor: 'pointer', fontSize: 14 }}>
                        <input
                          type="radio"
                          name={`q_${q.id}`}
                          checked={checked}
                          onChange={() => setMcqAnswers({ ...mcqAnswers, [q.id]: key })}
                          style={{ marginRight: 8 }}
                        />
                        {opt}
                      </label>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- READING PART 3 (CHIA ĐÔI MÀN HÌNH CÓ THANH TRƯỢT) --- */}
        {activeTab === 'R3' && (
          <div style={{ flex: 1, display: 'flex', gap: 18, overflow: 'hidden', padding: '18px 24px', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 400px', height: '100%', overflowY: 'auto', padding: 22, background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: 10, lineHeight: 1.85, fontSize: 15 }}>
              <h3 style={{ marginTop: 0, color: '#1e3a8a' }}>READING PART 3 — {TEST1_DATA.reading.part3.title}</h3>
              <div style={{ whiteSpace: 'pre-line' }}>{TEST1_DATA.reading.part3.passage}</div>
            </div>

            <div style={{ flex: '1 1 380px', height: '100%', overflowY: 'auto', padding: 18, border: '1px solid #cbd5e1', borderRadius: 10 }}>
              {TEST1_DATA.reading.part3.questions.map((q) => (
                <div key={q.id} style={{ marginBottom: 14, padding: 12, borderRadius: 8, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontWeight: 700, marginBottom: 8, fontSize: 14 }}>{q.label}</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                    {q.options.map((opt) => {
                      const key = opt.charAt(0);
                      const checked = mcqAnswers[q.id] === key;
                      return (
                        <label key={key} style={{ padding: '6px 10px', borderRadius: 6, background: checked ? '#dbeafe' : '#fff', border: checked ? '1px solid #2563eb' : '1px solid #cbd5e1', cursor: 'pointer', fontSize: 14 }}>
                          <input
                            type="radio"
                            name={`q_${q.id}`}
                            checked={checked}
                            onChange={() => setMcqAnswers({ ...mcqAnswers, [q.id]: key })}
                            style={{ marginRight: 6 }}
                          />
                          {opt}
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- WRITING PART 1 --- */}
        {activeTab === 'W1' && (
          <div style={{ flex: 1, overflowY: 'auto', padding: '24px 32px' }}>
            <div style={{ maxWidth: 860, margin: '0 auto' }}>
              <h2 style={{ marginTop: 0 }}>WRITING PART 1 — Sentence Transformation (Questions 1–5)</h2>
              <p style={{ fontSize: 14, color: '#475569' }}>Rewrite the following sentences using the cue words so that the second sentence has the same meaning with the first one.</p>
              {TEST1_DATA.writing.part1.map((q, idx) => (
                <div key={q.id} style={{ marginBottom: 20, paddingBottom: 16, borderBottom: '1px solid #e2e8f0' }}>
                  <div style={{ fontWeight: 700, marginBottom: 8 }}>{q.id}. {q.original}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <span>{q.prefix}</span>
                    <input
                      type="text"
                      value={w1Ans[idx]}
                      onChange={(e) => {
                        const next = [...w1Ans];
                        next[idx] = e.target.value;
                        setW1Ans(next);
                      }}
                      spellCheck={false}
                      style={{ flex: 1, minWidth: 260, padding: '8px 10px', border: '1px solid #94a3b8', borderRadius: 6, fontSize: 15 }}
                    />
                    <span>{q.suffix}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- WRITING PART 2 --- */}
        {activeTab === 'W2' && (
          <div style={{ flex: 1, overflowY: 'auto', padding: '24px 32px' }}>
            <div style={{ maxWidth: 860, margin: '0 auto' }}>
              <h2 style={{ marginTop: 0 }}>WRITING PART 2 — Short Note (35–45 words)</h2>
              <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', padding: 18, borderRadius: 8, marginBottom: 16, whiteSpace: 'pre-line', lineHeight: 1.65 }}>
                {TEST1_DATA.writing.part2.prompt}
              </div>
              <textarea
                rows={9}
                value={w2Text}
                onChange={(e) => setW2Text(e.target.value)}
                spellCheck={false}
                placeholder="Type your note here (35 - 45 words)..."
                style={{ width: '100%', padding: 14, border: '1px solid #94a3b8', borderRadius: 8, fontSize: 15, lineHeight: 1.6 }}
              />
              <div style={{ marginTop: 8, fontWeight: 700, fontSize: 13, color: '#334155' }}>
                Số từ hiện tại: {w2Text.trim() ? w2Text.trim().split(/\s+/).length : 0} từ (Chuẩn: 35–45 từ)
              </div>
            </div>
          </div>
        )}

        {/* --- SPEAKING PART 1 & 2 --- */}
        {(activeTab === 'S1' || activeTab === 'S2') && (
          <div style={{ flex: 1, overflowY: 'auto', padding: '24px 32px' }}>
            <div style={{ maxWidth: 860, margin: '0 auto' }}>
              {activeTab === 'S1' ? (
                <>
                  <h2 style={{ marginTop: 0 }}>SPEAKING PART 1 — Social Interaction (2 minutes)</h2>
                  <div style={{ background: '#f5f3ff', border: '1px solid #ddd6fe', padding: 18, borderRadius: 10, marginBottom: 16 }}>
                    {TEST1_DATA.speaking.part1.map((item, i) => (
                      <div key={i} style={{ fontWeight: 700, fontSize: 15, marginBottom: 10 }}>{item.q}</div>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <h2 style={{ marginTop: 0 }}>SPEAKING PART 2 — Topic Presentation (5 minutes)</h2>
                  <div style={{ background: '#f5f3ff', border: '1px solid #ddd6fe', padding: 18, borderRadius: 10, marginBottom: 16, whiteSpace: 'pre-line', fontWeight: 700, lineHeight: 1.7 }}>
                    {TEST1_DATA.speaking.part2.prompt}
                  </div>
                </>
              )}
              <label style={{ display: 'block', fontWeight: 700, marginBottom: 8, fontSize: 14 }}>
                Khung ghi chú dàn ý chuẩn bị nói (Outline Notes):
              </label>
              <textarea
                rows={7}
                value={speakingNotes}
                onChange={(e) => setSpeakingNotes(e.target.value)}
                placeholder="Ghi nhanh các ý chính chuẩn bị cho phần thi Nói..."
                style={{ width: '100%', padding: 14, border: '1px solid #94a3b8', borderRadius: 8, fontSize: 15 }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Thanh điều hướng 4 kỹ năng ở đáy màn hình */}
      <div style={{ minHeight: 54, background: '#e2e8f0', borderTop: '1px solid #cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 14px', flexWrap: 'wrap', gap: 8, flexShrink: 0, zIndex: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          {[
            { group: 'Listening', items: [{ id: 'L1', label: 'P1' }, { id: 'L2', label: 'P2' }, { id: 'L3', label: 'P3' }] },
            { group: 'Reading', items: [{ id: 'R1', label: 'P1' }, { id: 'R2', label: 'P2' }, { id: 'R3', label: 'P3' }] },
            { group: 'Writing', items: [{ id: 'W1', label: 'P1' }, { id: 'W2', label: 'P2' }] },
            { group: 'Speaking', items: [{ id: 'S1', label: 'P1' }, { id: 'S2', label: 'P2' }] }
          ].map((blk) => (
            <div key={blk.group} style={{ display: 'flex', border: '1px solid #64748b', background: '#fff', borderRadius: 4, overflow: 'hidden' }}>
              <div style={{ background: '#334155', color: '#fff', padding: '5px 8px', fontSize: 11, fontWeight: 700 }}>
                {blk.group}
              </div>
              {blk.items.map((it) => (
                <button
                  key={it.id}
                  onClick={() => setActiveTab(it.id)}
                  style={{
                    padding: '5px 10px',
                    border: 'none',
                    borderLeft: '1px solid #cbd5e1',
                    background: activeTab === it.id ? '#e53e3e' : '#fff',
                    color: activeTab === it.id ? '#fff' : '#1e293b',
                    fontWeight: 700,
                    fontSize: 12,
                    cursor: 'pointer'
                  }}
                >
                  {it.label}
                </button>
              ))}
            </div>
          ))}

          <button onClick={goNextPart} title="Phần tiếp theo" style={{ width: 32, height: 32, borderRadius: '50%', border: '2px solid #2563eb', background: '#38b2ac', color: '#fff', fontWeight: 900, cursor: 'pointer' }}>
            &gt;
          </button>
        </div>

        <button
          onClick={() => {
            setToastMsg('✔ Đã lưu toàn bộ đáp án hiện tại!');
            setTimeout(() => setToastMsg(''), 2200);
          }}
          style={{ background: '#e53e3e', color: '#fff', border: 'none', padding: '7px 18px', borderRadius: 16, fontWeight: 700, fontSize: 12, cursor: 'pointer' }}
        >
          LƯU BÀI
        </button>
      </div>

      {/* Hộp thoại xác nhận nộp bài */}
      {confirmModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: 16 }}>
          <div style={{ background: '#fff', padding: 26, borderRadius: 10, maxWidth: 420, textAlign: 'center' }}>
            <h3 style={{ marginTop: 0 }}>Xác nhận nộp bài thi TEST 1?</h3>
            <p style={{ fontSize: 14, color: '#dc2626' }}>Hệ thống sẽ chấm điểm tự động 40 câu trắc nghiệm, chấm AI bài viết và gửi báo cáo về cho Thầy Tuấn.</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 18 }}>
              <button onClick={() => handleSubmitExam(false)} style={{ background: '#e53e3e', color: '#fff', border: 'none', padding: '8px 20px', borderRadius: 18, fontWeight: 700, cursor: 'pointer' }}>Đồng ý nộp</button>
              <button onClick={() => setConfirmModal(false)} style={{ background: '#38b2ac', color: '#fff', border: 'none', padding: '8px 20px', borderRadius: 18, fontWeight: 700, cursor: 'pointer' }}>Làm tiếp</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

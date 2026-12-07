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

  // Kiểm tra Webcam & Tai nghe / Mic ở màn hình chờ (Trang 2-3 FOBI)
  const videoRef = useRef(null);
  const [cameraStream, setCameraStream] = useState(null);
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  const [testRecStatus, setTestRecStatus] = useState('idle'); // 'idle' | 'recording' | 'done'
  const [testAudioUrl, setTestAudioUrl] = useState(null);
  const testRecorderRef = useRef(null);
  const testChunksRef = useRef([]);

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

  // Bật webcam nhẹ nhàng khi ở màn hình sảnh chờ 'intro' (nếu thiết bị có camera)
  useEffect(() => {
    if (!currentUser || isTeacher || examStage !== 'intro') {
      if (cameraStream) {
        cameraStream.getTracks().forEach((t) => t.stop());
        setCameraStream(null);
      }
      return;
    }
    let active = true;
    navigator.mediaDevices
      ?.getUserMedia({ video: true })
      .then((stream) => {
        if (!active) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        setCameraStream(stream);
        if (videoRef.current) videoRef.current.srcObject = stream;
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [currentUser, isTeacher, examStage]);

  const handleCapturePhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = 240;
    canvas.height = 240;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(videoRef.current, 0, 0, 240, 240);
    setCapturedPhoto(canvas.toDataURL('image/png'));
  };

  // Kiểm tra thu âm thử ở mục 2 màn hình chờ
  const handleTestRecord = async () => {
    if (testRecStatus === 'recording') {
      if (testRecorderRef.current && testRecorderRef.current.state !== 'inactive') {
        testRecorderRef.current.stop();
      }
      setTestRecStatus('done');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      testChunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) testChunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(testChunksRef.current, { type: 'audio/webm' });
        setTestAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      recorder.start();
      testRecorderRef.current = recorder;
      setTestRecStatus('recording');
    } catch (e) {
      alert('Không tìm thấy Micro hoặc trình duyệt chưa cấp quyền Micro.');
    }
  };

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
      setCapturedPhoto(null);
      setTestAudioUrl(null);
      setTestRecStatus('idle');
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

  // ================= 1. MÀN HÌNH ĐĂNG NHẬP CHUẨN FOBI (TRANG 1) =================
  if (!currentUser) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #1d6fa5 0%, #3b5998 48%, #5b4399 100%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          color: '#fff',
          padding: '24px 32px',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ flex: 1, maxWidth: 960, width: '100%', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.1fr', alignItems: 'center', gap: 40 }}>
          {/* Cột trái: Logo hình thoi FOBI */}
          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'inline-block', position: 'relative', width: 76, height: 52, marginBottom: 12 }}>
              <div style={{ position: 'absolute', left: 10, top: 14, width: 26, height: 26, background: '#fff', transform: 'rotate(45deg)', borderRadius: 3 }} />
              <div style={{ position: 'absolute', left: 26, top: 2, width

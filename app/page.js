'use client';

import React, { useState, useEffect, useRef } from 'react';
import { TEACHER_ADMIN, INITIAL_ACCOUNTS } from '../data/accounts';
import { TEST1_DATA } from '../data/test1Data';

const SKILL_DURATIONS = {
  listening: 25 * 60,
  reading: 45 * 60,
  writing: 30 * 60,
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

  // Kiểm tra Webcam & Tai nghe / Mic ở sảnh chờ
  const videoRef = useRef(null);
  const [cameraStream, setCameraStream] = useState(null);
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  const [testRecStatus, setTestRecStatus] = useState('idle'); // 'idle' | 'recording' | 'done'
  const [testAudioUrl, setTestAudioUrl] = useState(null);
  const testRecorderRef = useRef(null);
  const testChunksRef = useRef([]);
  const [isPlayingTestRec, setIsPlayingTestRec] = useState(false);

  // Trạng thái phòng thi
  const [examStage, setExamStage] = useState('intro');
  const [subPart, setSubPart] = useState(1);
  const [timeLeft, setTimeLeft] = useState(SKILL_DURATIONS.listening);
  const [savedNotice, setSavedNotice] = useState('');

  // Hộp thoại xác nhận chuyển Part / chuyển kỹ năng chuẩn FOBI
  const [confirmModal, setConfirmModal] = useState(null); // { title, countText, question, onConfirm }

  // Bài làm thí sinh
  const [mcqAnswers, setMcqAnswers] = useState({});
  const [wPart1, setWPart1] = useState(['', '', '', '', '']);
  const [wPart2, setWPart2] = useState('');
  const [spNotesP1, setSpNotesP1] = useState('');
  const [spNotesP2, setSpNotesP2] = useState('');

  // Audio Listening (phát tối đa 2 lần như hướng dẫn FOBI)
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioTime, setAudioTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [playCounts, setPlayCounts] = useState({ 1: 0, 2: 0, 3: 0 });

  // Ghi âm Speaking & Nghe lại tối đa 20s
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const replayAudioRef = useRef(null);
  const [spP1AudioUrl, setSpP1AudioUrl] = useState(null);
  const [spP2AudioUrl, setSpP2AudioUrl] = useState(null);
  const [replayPart, setReplayPart] = useState(1); // 1 hoặc 2
  const [isReplayPaused, setIsReplayPaused] = useState(false);
  const [micStatus, setMicStatus] = useState('');
  const [waveBars, setWaveBars] = useState(Array(36).fill(14));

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

  // Bật webcam ở màn hình chờ 'intro'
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

  // Kiểm tra thu âm thử ở mục 2 sảnh chờ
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
      setWaveBars(Array.from({ length: 36 }, () => Math.floor(Math.random() * 82) + 10));
    }, 170);
    return () => clearInterval(waveTimer);
  }, [examStage]);

  const goToStage = (nextStage) => {
    setConfirmModal(null);
    setSavedNotice('');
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
    } else if (nextStage === 'speaking_replay_p1') {
      setReplayPart(1);
      setIsReplayPaused(false);
      setTimeLeft(20);
    } else if (nextStage === 'speaking_p2_prep60') {
      setTimeLeft(60);
    } else if (nextStage === 'speaking_p2_rec') {
      setTimeLeft(240);
      startRecording(2);
    } else if (nextStage === 'speaking_replay_p2') {
      setReplayPart(2);
      setIsReplayPaused(false);
      setTimeLeft(20);
    } else if (nextStage === 'speaking_done') {
      setTimeLeft(0);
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
      'speaking_replay_p1',
      'speaking_p2_prep60',
      'speaking_p2_rec',
      'speaking_replay_p2',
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
          else if (examStage === 'speaking_p1') goToStage('speaking_replay_p1');
          else if (examStage === 'speaking_replay_p1') goToStage('speaking_p2_prep60');
          else if (examStage === 'speaking_p2_prep60') goToStage('speaking_p2_rec');
          else if (examStage === 'speaking_p2_rec') goToStage('speaking_replay_p2');
          else if (examStage === 'speaking_replay_p2') goToStage('speaking_done');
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
    return `${m} : ${s}`;
  };

  // Trích xuất an toàn dữ liệu đề thi
  const lPart1Questions = TEST1_DATA?.listening?.part1?.questions || [];
  const lPart2Questions = TEST1_DATA?.listening?.part2?.questions || [];
  const lPart3Questions = TEST1_DATA?.listening?.part3?.questions || [];

  const rPart1Questions = TEST1_DATA?.reading?.part1?.questions || [];
  const rPart2Questions = TEST1_DATA?.reading?.part2?.questions || [];
  const rPart3Questions = TEST1_DATA?.reading?.part3?.questions || [];

  const wPart1Questions = Array.isArray(TEST1_DATA?.writing?.part1)
    ? TEST1_DATA.writing.part1
    : TEST1_DATA?.writing?.part1?.questions || [];
  const wPart2Prompt =
    typeof TEST1_DATA?.writing?.part2 === 'string'
      ? TEST1_DATA.writing.part2
      : TEST1_DATA?.writing?.part2?.prompt || TEST1_DATA?.writing?.part2?.question || '';

  const spPart1Questions = Array.isArray(TEST1_DATA?.speaking?.part1)
    ? TEST1_DATA.speaking.part1
    : TEST1_DATA?.speaking?.part1?.questions || [];
  const spPart2Topic =
    typeof TEST1_DATA?.speaking?.part2 === 'string'
      ? TEST1_DATA.speaking.part2
      : TEST1_DATA?.speaking?.part2?.topic || TEST1_DATA?.speaking?.part2?.prompt || '';

  // Đếm số câu đã chọn ở Part hiện tại (Listening / Reading)
  const getCurrentPartQuestions = () => {
    if (examStage === 'listening') {
      return subPart === 1 ? lPart1Questions : subPart === 2 ? lPart2Questions : lPart3Questions;
    }
    if (examStage === 'reading') {
      return subPart === 1 ? rPart1Questions : subPart === 2 ? rPart2Questions : rPart3Questions;
    }
    return [];
  };

  const currentPartQuestions = getCurrentPartQuestions();
  const answeredInPart = currentPartQuestions.filter((q, idx) => {
    const qId = q.id ?? idx + 1;
    return Boolean(mcqAnswers[qId]);
  }).length;

  const handleSavePart = () => {
    setSavedNotice('phần thi đã được lưu!');
    setTimeout(() => setSavedNotice(''), 2500);
  };

  const requestMovePart = (nextP) => {
    if (nextP === subPart) return;
    const totalQ = currentPartQuestions.length;
    setConfirmModal({
      title: totalQ > 0 && answeredInPart < totalQ ? `Bạn chưa trả lời hết câu hỏi của Part ${subPart}` : `Chuyển sang Part ${nextP}`,
      countText: totalQ > 0 ? `${answeredInPart}/${totalQ}` : '',
      question: `Bạn có muốn tiếp tục chuyển sang Part ${nextP} ?`,
      onConfirm: () => {
        setSubPart(nextP);
        setSavedNotice('');
        if (audioRef.current) {
          audioRef.current.pause();
          setIsPlaying(false);
        }
        setConfirmModal(null);
      },
    });
  };

  const requestMoveSkill = (nextSkillStage, skillLabel) => {
    const totalQ = currentPartQuestions.length;
    const incomplete = totalQ > 0 && answeredInPart < totalQ;
    setConfirmModal({
      title: incomplete ? 'Bạn chưa trả lời hết câu hỏi của phần thi này' : `Chuyển sang kỹ năng ${skillLabel}`,
      countText: incomplete ? `${answeredInPart}/${totalQ}` : '',
      question: `Bạn có muốn tiếp tục chuyển sang kỹ năng ${skillLabel} ?`,
      note: `Lưu ý: sau khi chuyển sang kỹ năng ${skillLabel}, bạn sẽ không được điều chỉnh kỹ năng trước đó nữa.`,
      onConfirm: () => goToStage(nextSkillStage),
    });
  };

  const handleFinalSubmit = async (auto = false) => {
    if (isSubmitting || examStage === 'submitted') return;
    stopRecording();
    setIsSubmitting(true);
    setExamStage('submitted');

    const allListeningQ = [...lPart1Questions, ...lPart2Questions, ...lPart3Questions];
    let lCorrect = 0;
    const auditLines = [];
    allListeningQ.forEach((q, idx) => {
      const qId = q.id ?? idx + 1;
      const ans = mcqAnswers[qId] || '-';
      const ok = ans === q.correct;
      if (ok) lCorrect++;
      auditLines.push(`Q${qId}:${ans}${ok ? '(Đ)' : `(S-${q.correct || '?'})`}`);
    });

    const allReadingQ = [...rPart1Questions, ...rPart2Questions, ...rPart3Questions];
    let rCorrect = 0;
    allReadingQ.forEach((q, idx) => {
      const qId = q.id ?? idx + 21;
      const ans = mcqAnswers[qId] || '-';
      const ok = ans === q.correct;
      if (ok) rCorrect++;
      auditLines.push(`Q${qId}:${ans}${ok ? '(Đ)' : `(S-${q.correct || '?'})`}`);
    });

    const listeningScore10 = ((lCorrect / 20) * 10).toFixed(1);
    const readingScore10 = ((rCorrect / 20) * 10).toFixed(1);

    let aiRes = { part1Score: 0, part2Score: 0, totalScore30: 0, improvedSample: '' };
    try {
      const res = await fetch('/api/grade-test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: currentUser.username,
          sbd: currentUser.sbd,
          testTitle: (TEST1_DATA?.testTitle || 'B1 NNKC FULL TEST') + (auto ? ' [Tự động nộp]' : ''),
          listeningScore10: `${listeningScore10} (${lCorrect}/20)`,
          readingScore10: `${readingScore10} (${rCorrect}/20)`,
          mcqAudit: auditLines.join(', '),
          part1Questions: wPart1Questions,
          part1Answers: wPart1,
          part2Prompt: wPart2Prompt,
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
      student: currentUser.username,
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

  // ================= 1. MÀN HÌNH ĐĂNG NHẬP CHUẨN FOBI (ẢNH 0001_2) =================
  if (!currentUser) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #2171a6 0%, #3d5998 52%, #5e449b 100%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          color: '#fff',
          padding: '24px 36px',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ flex: 1, maxWidth: 980, width: '100%', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.08fr', alignItems: 'center', gap: 44 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'inline-block', position: 'relative', width: 76, height: 52, marginBottom: 12 }}>
              <div style={{ position: 'absolute', left: 10, top: 14, width: 26, height: 26, background: '#fff', transform: 'rotate(45deg)', borderRadius: 3 }} />
              <div style={{ position: 'absolute', left: 26, top: 2, width: 22, height: 22, background: 'rgba(255,255,255,0.85)', transform: 'rotate(45deg)', borderRadius: 3 }} />
              <div style={{ position: 'absolute', left: 40, top: 14, width: 26, height: 26, background: '#fff', transform: 'rotate(45deg)', borderRadius: 3 }} />
            </div>
            <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: 1.5 }}>FOBI</div>
            <div style={{ fontSize: 22, fontWeight: 300, opacity: 0.92, marginTop: 4 }}>Language Testing System</div>
          </div>

          <div style={{ background: 'rgba(28, 35, 66, 0.45)', padding: '38px 42px', borderRadius: 6 }}>
            {!showChangePass ? (
              <form onSubmit={handleLogin}>
                <div style={{ marginBottom: 24 }}>
                  <input
                    value={loginUser}
                    onChange={(e) => setLoginUser(e.target.value)}
                    placeholder="Nhập tài khoản"
                    required
                    style={{
                      width: '100%',
                      background: 'transparent',
                      border: 'none',
                      borderBottom: '1px solid rgba(255,255,255,0.45)',
                      padding: '10px 4px',
                      color: '#fff',
                      fontSize: 15,
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>
                <div style={{ marginBottom: 30 }}>
                  <input
                    type="password"
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    placeholder="Nhập mật khẩu"
                    required
                    style={{
                      width: '100%',
                      background: 'transparent',
                      border: 'none',
                      borderBottom: '1px solid rgba(255,255,255,0.45)',
                      padding: '10px 4px',
                      color: '#fff',
                      fontSize: 15,
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>

                {loginError && (
                  <div style={{ background: 'rgba(220,38,38,0.88)', padding: '8px 12px', borderRadius: 6, fontSize: 13, marginBottom: 16 }}>
                    {loginError}
                  </div>
                )}

                <button
                  type="submit"
                  style={{
                    width: '100%',
                    background: '#19b587',
                    color: '#fff',
                    border: 'none',
                    padding: '13px',
                    borderRadius: 999,
                    fontWeight: 700,
                    fontSize: 15,
                    letterSpacing: 0.5,
                    cursor: 'pointer',
                  }}
                >
                  ĐĂNG NHẬP
                </button>

                <div style={{ textAlign: 'center', marginTop: 18 }}>
                  <button
                    type="button"
                    onClick={() => { setShowChangePass(true); setCpMsg(''); }}
                    style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.75)', textDecoration: 'underline', fontSize: 13, cursor: 'pointer' }}
                  >
                    Đổi mật khẩu tài khoản
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleChangePassword}>
                <div style={{ fontSize: 17, fontWeight: 600, marginBottom: 16 }}>Đổi mật khẩu tài khoản</div>
                <input
                  value={cpUser}
                  onChange={(e) => setCpUser(e.target.value)}
                  placeholder="Tên đăng nhập"
                  required
                  style={{ width: '100%', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)', borderRadius: 6, padding: 10, color: '#fff', marginBottom: 10, boxSizing: 'border-box' }}
                />
                <input
                  type="password"
                  value={cpOldPass}
                  onChange={(e) => setCpOldPass(e.target.value)}
                  placeholder="Mật khẩu hiện tại"
                  required
                  style={{ width: '100%', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)', borderRadius: 6, padding: 10, color: '#fff', marginBottom: 10, boxSizing: 'border-box' }}
                />
                <input
                  type="password"
                  value={cpNewPass}
                  onChange={(e) => setCpNewPass(e.target.value)}
                  placeholder="Mật khẩu mới"
                  required
                  style={{ width: '100%', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)', borderRadius: 6, padding: 10, color: '#fff', marginBottom: 14, boxSizing: 'border-box' }}
                />
                {cpMsg && <div style={{ color: '#6ee7b7', fontSize: 13, marginBottom: 12 }}>{cpMsg}</div>}
                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="submit" style={{ flex: 1, background: '#19b587', color: '#fff', border: 'none', padding: 10, borderRadius: 999, fontWeight: 700, cursor: 'pointer' }}>
                    Lưu mật khẩu
                  </button>
                  <button type="button" onClick={() => setShowChangePass(false)} style={{ padding: '10px 16px', border: '1px solid rgba(255,255,255,0.4)', borderRadius: 999, background: 'transparent', color: '#fff', cursor: 'pointer' }}>
                    Quay lại
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <div style={{ maxWidth: 980, width: '100%', margin: '0 auto', borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: 12, display: 'flex', justifyContent: 'space-between', fontSize: 12, opacity: 0.78 }}>
          <span>Copyright FOBI, All rights reserved</span>
          <span>© 2014 - 2026</span>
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
              <div style={{ fontSize: 13, color: '#94a3b8' }}>Quản lý tài khoản thi & Nhật ký nộp bài trực tuyến</div>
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
            <h3 style={{ marginTop: 0 }}>2. Danh sách tài khoản học viên</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 10, fontSize: 13 }}>
              {accounts.map((acc) => (
                <div key={acc.username} style={{ border: '1px solid #e2e8f0', padding: '8px 12px', borderRadius: 6, background: acc.group === 'Chính thức' ? '#f0f9ff' : '#fafafa' }}>
                  <div style={{ fontWeight: 700, color: '#0369a1' }}>{acc.username} — {acc.password}</div>
                  <div style={{ color: '#475569' }}>SBD: {acc.sbd} ({acc.group || 'Chính thức'})</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ================= 2. MÀN HÌNH SẢNH CHỜ CHUẨN FOBI (ẢNH 0002_2, 0003_2) =================
  if (examStage === 'intro') {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #2171a6 0%, #3d5998 52%, #5e449b 100%)',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '28px 32px',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ maxWidth: 1120, width: '100%', display: 'grid', gridTemplateColumns: '340px 1fr', gap: 40, alignItems: 'start' }}>
          {/* Cột trái: Ảnh thí sinh + Họ tên / Giới tính / Tài khoản / SBD + Nút */}
          <div>
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <div>
                <div style={{ width: 114, height: 114, background: '#1e293b', border: '2px solid rgba(255,255,255,0.35)', borderRadius: 4, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {capturedPhoto ? (
                    <img src={capturedPhoto} alt="Thí sinh" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : cameraStream ? (
                    <video ref={videoRef} autoPlay muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <span style={{ fontSize: 44 }}>👤</span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleCapturePhoto}
                  style={{
                    marginTop: 8,
                    width: 114,
                    background: '#19b587',
                    color: '#fff',
                    border: 'none',
                    padding: '6px 0',
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {capturedPhoto ? 'CHỤP LẠI' : 'CHỤP HÌNH'}
                </button>
              </div>

              <div style={{ fontSize: 14, lineHeight: 1.8 }}>
                <div><strong>Họ tên:</strong> {currentUser.username}</div>
                <div><strong>Giới tính:</strong> {currentUser.gender || 'Nam'}</div>
                <div><strong>Tài khoản:</strong> {currentUser.username}</div>
                <div><strong>SBD:</strong> {currentUser.sbd}</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, marginTop: 22 }}>
              <button
                type="button"
                onClick={() => setCurrentUser(null)}
                style={{
                  padding: '9px 22px',
                  borderRadius: 999,
                  border: '1.5px solid #f59e0b',
                  background: 'transparent',
                  color: '#fbbf24',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: 'pointer',
                }}
              >
                ĐĂNG XUẤT
              </button>
              <button
                type="button"
                onClick={() => goToStage('listening')}
                style={{
                  padding: '9px 26px',
                  borderRadius: 999,
                  border: 'none',
                  background: '#2563eb',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: 'pointer',
                }}
              >
                BẮT ĐẦU THI
              </button>
            </div>
          </div>

          {/* Cột phải: 3 mục thông tin chuẩn FOBI */}
          <div style={{ fontSize: 14, lineHeight: 1.65 }}>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontWeight: 700, textDecoration: 'underline', marginBottom: 8, fontSize: 15 }}>
                1. BÀI THI BAO GỒM 4 KỸ NĂNG
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, paddingLeft: 14 }}>
                <div>• <strong>Listening:</strong> 3 parts - 25 phút</div>
                <div>• <strong>Reading:</strong> 3 parts - 45 phút</div>
                <div>• <strong>Writing:</strong> 2 parts - 30 phút</div>
                <div>• <strong>Speaking:</strong> 2 parts - 15 phút</div>
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <div style={{ fontWeight: 700, textDecoration: 'underline', marginBottom: 8, fontSize: 15 }}>
                2. KIỂM TRA TAI NGHE
              </div>
              <div style={{ marginBottom: 6 }}>Bước 1: Đeo tai nghe và nghe một đoạn audio bên dưới.</div>
              <div style={{ background: '#18181b', padding: '8px 14px', borderRadius: 4, maxWidth: 440, marginBottom: 10 }}>
                <audio controls src={TEST1_DATA?.listening?.part1?.audioUrl || '/audio/part1.mp3'} style={{ width: '100%', height: 30 }} />
              </div>

              <div style={{ marginBottom: 6 }}>Bước 2: Để mic sát miệng.</div>
              <div style={{ marginBottom: 8 }}>Bước 3: Nhấp vào nút &quot;Thu âm&quot; để thu âm, sau đó nhấn nút &quot;Nghe lại&quot; để kiểm tra.</div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 8 }}>
                <div style={{ background: '#18181b', padding: '7px 14px', borderRadius: 4, minWidth: 250, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 13, color: '#e4e4e7' }}>
                    {testRecStatus === 'recording' ? '🔴 Đang thu âm...' : testAudioUrl ? 'Đã có bản thu thử' : '0:00 / 0:00'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleTestRecord}
                  style={{
                    background: testRecStatus === 'recording' ? '#dc2626' : '#f59e0b',
                    color: '#fff',
                    border: 'none',
                    padding: '8px 18px',
                    borderRadius: 999,
                    fontWeight: 700,
                    fontSize: 13,
                    cursor: 'pointer',
                  }}
                >
                  {testRecStatus === 'recording' ? 'Dừng thu' : 'Thu âm'}
                </button>

                <button
                  type="button"
                  disabled={!testAudioUrl || testRecStatus === 'recording'}
                  onClick={() => {
                    if (!testAudioUrl) return;
                    const a = new Audio(testAudioUrl);
                    setIsPlayingTestRec(true);
                    a.onended = () => setIsPlayingTestRec(false);
                    a.play();
                  }}
                  style={{
                    background: testAudioUrl && testRecStatus !== 'recording' ? '#f59e0b' : 'rgba(245, 158, 11, 0.35)',
                    color: testAudioUrl && testRecStatus !== 'recording' ? '#fff' : 'rgba(255,255,255,0.55)',
                    border: 'none',
                    padding: '8px 18px',
                    borderRadius: 999,
                    fontWeight: 700,
                    fontSize: 13,
                    cursor: testAudioUrl && testRecStatus !== 'recording' ? 'pointer' : 'not-allowed',
                  }}
                >
                  {isPlayingTestRec ? 'Đang phát...' : 'Nghe lại'}
                </button>
              </div>
              <div>Bước 4: Nếu không nghe được giọng nói của mình vui lòng thông báo với giám thị để được trợ giúp.</div>
            </div>

            <div>
              <div style={{ fontWeight: 700, textDecoration: 'underline', marginBottom: 8, fontSize: 15 }}>
                3. CÁC LƯU Ý KHI LÀM BÀI THI
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <div>- Khi hết thời gian của từng kỹ năng, hệ thống sẽ tự động chuyển sang kỹ năng tiếp theo. Thí sinh sẽ không thao tác được với kỹ năng đã làm trước đó.</div>
                <div>- Thí sinh nhấn nút &quot;LƯU BÀI&quot; sau khi hoàn thành mỗi phần thi &quot;PART&quot;.</div>
                <div>- Để chuyển phần thi &quot;PART&quot; hay kỹ năng, thí sinh nhấn vào nút &quot;TIẾP TỤC&quot; / mũi tên chuyển tiếp.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ================= MÀN HÌNH CHỜ 60s TRƯỚC KHI VÀO SPEAKING (ẢNH 0007_2) =================
  if (examStage === 'speaking_wait60') {
    return (
      <div style={{ minHeight: '100vh', background: '#ffffff', fontFamily: 'system-ui, sans-serif', display: 'flex', flexDirection: 'column' }}>
        <div style={{ background: '#e5e7eb', padding: '8px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #d1d5db' }}>
          <div style={{ background: '#fff', padding: '4px 14px', borderRadius: 999, fontWeight: 700, fontSize: 14, color: '#111827' }}>
            {currentUser.username}
          </div>
          <div style={{ background: 'linear-gradient(90deg, #06b6d4, #0284c7)', color: '#fff', padding: '4px 36px', borderRadius: 999, fontWeight: 800, fontSize: 17 }}>
            {formatMMSS(timeLeft)}
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#374151' }}>SBD: {currentUser.sbd}</div>
        </div>

        <div style={{ flex: 1, maxWidth: 1050, width: '100%', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.15fr', alignItems: 'center', padding: 32, gap: 32 }}>
          <div style={{ textAlign: 'center', borderRight: '1px solid #e5e7eb', paddingRight: 32 }}>
            <div style={{ width: 120, height: 120, margin: '0 auto 14px', background: '#e0f2fe', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60 }}>
              🎧
            </div>
            <div style={{ fontWeight: 800, fontSize: 17, color: '#111827', marginBottom: 12 }}>
              BẠN ĐEO TAI NGHE ĐỂ LÀM BÀI THI NÓI
            </div>
            <div style={{ fontSize: 15, color: '#374151', lineHeight: 1.5, marginBottom: 20 }}>
              BẠN CÓ 60s ĐỂ CHUẨN BỊ VÀ ĐỌC HƯỚNG DẪN BÊN PHẢI
            </div>
            <div style={{ fontSize: 72, fontWeight: 800, color: '#ef4444', lineHeight: 1 }}>
              {timeLeft}s
            </div>
            <div style={{ marginTop: 22 }}>
              <button
                onClick={() => goToStage('speaking_prep10')}
                style={{ background: '#f3f4f6', border: '1px solid #d1d5db', color: '#374151', padding: '7px 14px', borderRadius: 6, fontSize: 12, cursor: 'pointer' }}
              >
                Đã đeo tai nghe — Vào đếm 10s →
              </button>
            </div>
          </div>

          <div style={{ paddingLeft: 12 }}>
            <h2 style={{ textAlign: 'center', fontSize: 30, fontWeight: 500, color: '#111827', marginTop: 0, marginBottom: 24, letterSpacing: 1 }}>
              LƯU Ý
            </h2>
            <div style={{ fontSize: 15.5, color: '#1f2937', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>- BẠN ĐANG TRONG KỸ NĂNG NÓI.</div>
              <div>- PHẦN THI NÓI BAO GỒM 2 PHẦN (PART 1: 2 PHÚT, PART 2: 5 PHÚT).</div>
              <div>- HỆ THỐNG SẼ TỰ ĐỘNG CHUYỂN GIAI ĐOẠN CHUẨN BỊ VÀ THU ÂM BÀI NÓI CỦA THÍ SINH TUẦN TỰ CHO ĐẾN HẾT.</div>
              <div>- TRONG QUÁ TRÌNH LÀM BÀI NÓI, KHÔNG THAO TÁC VỚI HỆ THỐNG BẰNG CHUỘT VÀ BÀN PHÍM (TRỪ KHI BẤM DỪNG THU).</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ================= MÀN HÌNH ĐẾM NGƯỢC 10s CHUẨN BỊ (ẢNH 0008_2) =================
  if (examStage === 'speaking_prep10') {
    return (
      <div style={{ minHeight: '100vh', background: '#ffffff', fontFamily: 'system-ui, sans-serif', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 24 }}>
        <div style={{ fontSize: 34, fontWeight: 700, color: '#111827', marginBottom: 24 }}>
          THÍ SINH CÓ 10s ĐỂ CHUẨN BỊ
        </div>
        <div style={{ fontSize: 78, fontWeight: 800, color: '#ef4444' }}>
          {timeLeft}s
        </div>
      </div>
    );
  }

  // ================= MÀN HÌNH CHÚC MỪNG HOÀN THÀNH SPEAKING (ẢNH 0010) =================
  if (examStage === 'speaking_done') {
    return (
      <div style={{ minHeight: '100vh', background: '#ffffff', fontFamily: 'system-ui, sans-serif', display: 'flex', flexDirection: 'column' }}>
        <div style={{ background: '#e5e7eb', padding: '10px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #d1d5db' }}>
          <div style={{ background: '#fff', padding: '4px 14px', borderRadius: 999, fontWeight: 700, fontSize: 14, color: '#111827' }}>
            {currentUser.username}
          </div>
          <button
            onClick={() => handleFinalSubmit(false)}
            style={{
              background: '#f43f5e',
              color: '#fff',
              border: 'none',
              padding: '8px 18px',
              borderRadius: 6,
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            KẾT THÚC BÀI THI
          </button>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 24 }}>
          <h2 style={{ fontSize: 28, fontWeight: 700, color: '#111827', marginBottom: 18 }}>
            CHÚC MỪNG BẠN ĐÃ HOÀN THÀNH BÀI THI CỦA MÌNH.
          </h2>
          <div style={{ fontSize: 20, fontWeight: 600, color: '#1f2937', lineHeight: 1.6, marginBottom: 28 }}>
            NHẤN VÀO NÚT{' '}
            <span style={{ background: '#f43f5e', color: '#fff', padding: '4px 12px', borderRadius: 5, fontSize: 13, fontWeight: 700 }}>
              KẾT THÚC BÀI THI
            </span>{' '}
            PHÍA TRÊN BÊN PHẢI ĐỂ KẾT THÚC VÀ LÊN GIÁM THỊ ĐỂ KIỂM TRA BÀI.
          </div>
          <button
            onClick={() => handleFinalSubmit(false)}
            style={{
              background: '#f43f5e',
              color: '#fff',
              border: 'none',
              padding: '12px 28px',
              borderRadius: 6,
              fontWeight: 700,
              fontSize: 15,
              cursor: 'pointer',
            }}
          >
            KẾT THÚC BÀI THI
          </button>
        </div>
      </div>
    );
  }

  // ================= MÀN HÌNH KẾT QUẢ SAU KHI NỘP BÀI =================
  if (examStage === 'submitted') {
    return (
      <div style={{ minHeight: '100vh', background: '#f1f5f9', fontFamily: 'system-ui, sans-serif', padding: 24 }}>
        <div style={{ maxWidth: 820, margin: '0 auto', background: '#fff', borderRadius: 12, padding: 28, boxShadow: '0 6px 20px rgba(0,0,0,0.08)' }}>
          <h2 style={{ marginTop: 0, color: '#16a34a' }}>ĐÃ HOÀN THÀNH & NỘP BÀI THI B1 NNKC — {currentUser.username}</h2>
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

  // ================= GIAO DIỆN LÀM BÀI CHÍNH CHUẨN FOBI =================
  const renderMcqQuestion = (q, idx) => {
    if (!q) return null;
    const rawOptions = q.options || q.choices || [];
    const normalizedOptions = Array.isArray(rawOptions)
      ? rawOptions.map((item, i) => {
          const letter = ['A', 'B', 'C', 'D'][i] || String(i + 1);
          const cleanText = String(item).replace(/^[A-D][\.\)\:]\s*/i, '');
          return [letter, cleanText];
        })
      : Object.entries(rawOptions);

    const qId = q.id ?? idx + 1;

    return (
      <div key={qId} style={{ padding: '14px 16px', border: '1px solid #e5e7eb', borderRadius: 6, marginBottom: 14, background: '#fff' }}>
        <div style={{ fontWeight: 700, marginBottom: 8, color: '#111827' }}>
          {qId}. {q.question || q.text || ''}
        </div>
        {q.img && (
          <div style={{ marginBottom: 10 }}>
            <img src={q.img} alt={`Câu ${qId}`} style={{ maxWidth: '100%', maxHeight: 240, borderRadius: 4, border: '1px solid #d1d5db' }} />
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 6 }}>
          {normalizedOptions.map(([key, val]) => {
            const selected = mcqAnswers[qId] === key;
            return (
              <label
                key={key}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 12px',
                  borderRadius: 4,
                  border: selected ? '1.5px solid #0284c7' : '1px solid #e5e7eb',
                  background: selected ? '#e0f2fe' : '#fafafa',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="radio"
                  name={`q_${qId}`}
                  checked={selected}
                  onChange={() => setMcqAnswers({ ...mcqAnswers, [qId]: key })}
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
  };

  const currentListeningAudio =
    subPart === 1
      ? TEST1_DATA?.listening?.part1?.audioUrl || '/audio/part1.mp3'
      : subPart === 2
      ? TEST1_DATA?.listening?.part2?.audioUrl || '/audio/part2.mp3'
      : TEST1_DATA?.listening?.part3?.audioUrl || '/audio/part3.mp3';

  const isListeningOrReading = examStage === 'listening' || examStage === 'reading';
  const isSpeakingReplay = examStage === 'speaking_replay_p1' || examStage === 'speaking_replay_p2';

  return (
    <div style={{ minHeight: '100vh', background: '#f3f4f6', fontFamily: 'system-ui, sans-serif', display: 'flex', flexDirection: 'column', paddingBottom: 74 }}>
      {/* THANH HEADER CHUẨN FOBI (ẢNH 0004) */}
      <div style={{ background: '#e5e7eb', padding: '8px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #d1d5db', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ background: '#fff', padding: '4px 14px', borderRadius: 999, display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14, color: '#1f2937', boxShadow: '0 1px 2px rgba(0,0,0,0.08)' }}>
          <span>{currentUser.username}</span>
          <span style={{ width: 22, height: 22, borderRadius: '50%', background: '#cbd5e1', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 }}>👤</span>
        </div>

        <div style={{ background: timeLeft <= 60 ? '#ef4444' : 'linear-gradient(90deg, #10b981 0%, #06b6d4 55%, #0284c7 100%)', color: '#fff', padding: '4px 44px', borderRadius: 999, fontWeight: 800, fontSize: 17, letterSpacing: 1 }}>
          {formatMMSS(timeLeft)}
        </div>

        <div style={{ background: '#fff', padding: '4px 14px', borderRadius: 999, display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 13, color: '#1f2937', boxShadow: '0 1px 2px rgba(0,0,0,0.08)' }}>
          <span style={{ width: 18, height: 18, borderRadius: '50%', background: '#ef4444', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 11 }}>✕</span>
          {isListeningOrReading ? (
            <span>ĐÃ CHỌN: {answeredInPart}/{currentPartQuestions.length} CÂU</span>
          ) : (
            <span>SBD: {currentUser.sbd}</span>
          )}
        </div>
      </div>

      {cheatWarning && (
        <div style={{ background: '#dc2626', color: '#fff', padding: '8px 20px', textAlign: 'center', fontWeight: 700, fontSize: 13 }}>
          {cheatWarning}
        </div>
      )}

      {/* HỘP XÁC NHẬN CHUYỂN PART / CHUYỂN KỸ NĂNG CHUẨN FOBI (ẢNH 0005, 0006) */}
      {confirmModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: 16 }}>
          <div style={{ background: '#fff', borderRadius: 10, padding: '26px 32px', maxWidth: 480, width: '100%', textAlign: 'center', boxShadow: '0 12px 30px rgba(0,0,0,0.2)' }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#f43f5e', marginBottom: 10 }}>
              {confirmModal.title}
            </div>
            {confirmModal.countText && (
              <div style={{ fontSize: 34, fontWeight: 800, color: '#f43f5e', marginBottom: 10 }}>
                {confirmModal.countText}
              </div>
            )}
            <div style={{ fontSize: 18, fontWeight: 700, color: '#111827', marginBottom: 8 }}>
              {confirmModal.question}
            </div>
            {confirmModal.note && (
              <div style={{ fontSize: 13, fontStyle: 'italic', color: '#e11d48', marginBottom: 16 }}>
                {confirmModal.note}
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginTop: 18 }}>
              <button
                onClick={confirmModal.onConfirm}
                style={{ background: '#f43f5e', color: '#fff', border: 'none', padding: '8px 22px', borderRadius: 999, fontWeight: 700, fontSize: 13, cursor: 'pointer' }}
              >
                Đồng ý
              </button>
              <button
                onClick={() => setConfirmModal(null)}
                style={{ background: '#06b6d4', color: '#fff', border: 'none', padding: '8px 22px', borderRadius: 999, fontWeight: 700, fontSize: 13, cursor: 'pointer' }}
              >
                Ở lại
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= NỘI DUNG KỸ NĂNG 1: LISTENING (ẢNH 0004, 0005) ================= */}
      {examStage === 'listening' && (
        <div style={{ maxWidth: 1160, width: '100%', margin: '14px auto', padding: '0 16px', flex: 1 }}>
          <div style={{ background: '#1e1b4b', color: '#fff', padding: '8px 14px', borderRadius: 4, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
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
                  if ((playCounts[subPart] || 0) >= 2) {
                    alert('Mỗi audio chỉ được nghe tối đa 2 lần theo quy chế thi.');
                    return;
                  }
                  setPlayCounts((prev) => ({ ...prev, [subPart]: (prev[subPart] || 0) + 1 }));
                  audioRef.current.play();
                  setIsPlaying(true);
                }
              }}
              style={{ background: 'transparent', color: '#fff', border: 'none', fontSize: 16, cursor: 'pointer', padding: '2px 6px' }}
            >
              {isPlaying ? '⏸' : '▶'}
            </button>
            <span style={{ fontSize: 13, fontFamily: 'monospace' }}>
              {formatMMSS(Math.floor(audioTime)).replace(/\s+/g, '')}
            </span>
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
              style={{ flex: 1, accentColor: '#38bdf8' }}
            />
            <span style={{ fontSize: 13, fontFamily: 'monospace' }}>
              {formatMMSS(Math.floor(audioDuration)).replace(/\s+/g, '')}
            </span>
          </div>

          {subPart === 1 && <div>{lPart1Questions.map(renderMcqQuestion)}</div>}
          {subPart === 2 && <div>{lPart2Questions.map(renderMcqQuestion)}</div>}
          {subPart === 3 && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, height: 'calc(100vh - 230px)' }}>
              <div style={{ background: '#fff', padding: 18, borderRadius: 6, border: '1px solid #d1d5db', overflowY: 'auto', lineHeight: 1.7 }}>
                <h3 style={{ marginTop: 0 }}>Listening Part 3</h3>
                <div style={{ whiteSpace: 'pre-line' }}>{TEST1_DATA?.listening?.part3?.passage || ''}</div>
              </div>
              <div style={{ overflowY: 'auto', paddingRight: 4 }}>
                {lPart3Questions.map(renderMcqQuestion)}
              </div>
            </div>
          )}

          {/* Nút LƯU BÀI & thông báo "phần thi đã được lưu!" (Ảnh 0005) */}
          <div style={{ textAlign: 'center', marginTop: 18 }}>
            <button
              onClick={handleSavePart}
              style={{ background: '#f43f5e', color: '#fff', border: 'none', padding: '9px 26px', borderRadius: 6, fontWeight: 700, fontSize: 13, cursor: 'pointer' }}
            >
              LƯU BÀI
            </button>
            {savedNotice && (
              <div style={{ marginTop: 10, display: 'inline-block', background: '#16a34a', color: '#fff', padding: '8px 22px', borderRadius: 6, fontWeight: 600, fontSize: 14 }}>
                ✓ {savedNotice}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= NỘI DUNG KỸ NĂNG 2: READING (ẢNH 0006) ================= */}
      {examStage === 'reading' && (
        <div style={{ maxWidth: 1160, width: '100%', margin: '14px auto', padding: '0 16px', flex: 1 }}>
          {subPart === 1 && <div>{rPart1Questions.map(renderMcqQuestion)}</div>}
          {subPart === 2 && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, height: 'calc(100vh - 180px)' }}>
              <div style={{ background: '#fff', padding: 18, borderRadius: 6, border: '1px solid #d1d5db', overflowY: 'auto', lineHeight: 1.75 }}>
                <h3 style={{ marginTop: 0 }}>{TEST1_DATA?.reading?.part2?.title || 'Reading Part 2'}</h3>
                <div style={{ whiteSpace: 'pre-line' }}>{TEST1_DATA?.reading?.part2?.passage || ''}</div>
              </div>
              <div style={{ overflowY: 'auto', paddingRight: 4 }}>
                {rPart2Questions.map(renderMcqQuestion)}
              </div>
            </div>
          )}
          {subPart === 3 && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, height: 'calc(100vh - 180px)' }}>
              <div style={{ background: '#fff', padding: 18, borderRadius: 6, border: '1px solid #d1d5db', overflowY: 'auto', lineHeight: 1.75 }}>
                <h3 style={{ marginTop: 0 }}>{TEST1_DATA?.reading?.part3?.title || 'Reading Part 3'}</h3>
                <div style={{ whiteSpace: 'pre-line' }}>{TEST1_DATA?.reading?.part3?.passage || ''}</div>
              </div>
              <div style={{ overflowY: 'auto', paddingRight: 4 }}>
                {rPart3Questions.map(renderMcqQuestion)}
              </div>
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: 18 }}>
            <button
              onClick={handleSavePart}
              style={{ background: '#f43f5e', color: '#fff', border: 'none', padding: '9px 26px', borderRadius: 6, fontWeight: 700, fontSize: 13, cursor: 'pointer' }}
            >
              LƯU BÀI
            </button>
            {savedNotice && (
              <div style={{ marginTop: 10, display: 'inline-block', background: '#16a34a', color: '#fff', padding: '8px 22px', borderRadius: 6, fontWeight: 600, fontSize: 14 }}>
                ✓ {savedNotice}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= NỘI DUNG KỸ NĂNG 3: WRITING (ẢNH 0007_2) ================= */}
      {examStage === 'writing' && (
        <div style={{ maxWidth: 960, width: '100%', margin: '16px auto', padding: '0 16px', flex: 1 }}>
          {subPart === 1 && (
            <div style={{ background: '#fff', padding: 20, borderRadius: 6, border: '1px solid #d1d5db' }}>
              <h3 style={{ marginTop: 0, color: '#111827' }}>WRITING PART 1: Hoàn thành câu (5 câu)</h3>
              {wPart1Questions.map((q, idx) => (
                <div key={idx} style={{ marginBottom: 14, paddingBottom: 12, borderBottom: '1px dashed #e5e7eb' }}>
                  <div style={{ fontWeight: 600, marginBottom: 6 }}>
                    {idx + 1}. {q?.original || q?.sentence1 || ''}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span>{q?.prefix || q?.sentence2 || ''}</span>
                    <input
                      value={wPart1[idx] || ''}
                      onChange={(e) => {
                        const next = [...wPart1];
                        next[idx] = e.target.value;
                        setWPart1(next);
                      }}
                      spellCheck={false}
                      placeholder="Nhập phần còn thiếu..."
                      style={{ flex: 1, minWidth: 220, padding: '8px 10px', border: '1px solid #9ca3af', borderRadius: 4 }}
                    />
                    <span>{q?.suffix || ''}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {subPart === 2 && (
            <div style={{ background: '#fff', padding: 20, borderRadius: 6, border: '1px solid #d1d5db' }}>
              <h3 style={{ marginTop: 0, color: '#111827' }}>WRITING PART 2: Viết ghi chú / thư ngắn (35–45 từ)</h3>
              <div style={{ background: '#f9fafb', padding: 14, borderRadius: 6, border: '1px solid #e5e7eb', marginBottom: 12, whiteSpace: 'pre-line', lineHeight: 1.6 }}>
                {wPart2Prompt}
              </div>
              <textarea
                rows={7}
                value={wPart2}
                onChange={(e) => setWPart2(e.target.value)}
                spellCheck={false}
                placeholder="Viết bài của bạn tại đây..."
                style={{ width: '100%', padding: 12, border: '1px solid #9ca3af', borderRadius: 6, fontSize: 15, boxSizing: 'border-box' }}
              />
              <div style={{ marginTop: 6, fontSize: 13, color: '#4b5563', fontWeight: 600 }}>
                Số từ hiện tại: {wPart2.trim() ? wPart2.trim().split(/\s+/).length : 0} từ
              </div>
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: 18 }}>
            <button
              onClick={handleSavePart}
              style={{ background: '#f43f5e', color: '#fff', border: 'none', padding: '9px 26px', borderRadius: 6, fontWeight: 700, fontSize: 13, cursor: 'pointer' }}
            >
              LƯU BÀI
            </button>
            {savedNotice && (
              <div style={{ marginTop: 10, display: 'inline-block', background: '#16a34a', color: '#fff', padding: '8px 22px', borderRadius: 6, fontWeight: 600, fontSize: 14 }}>
                ✓ {savedNotice}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= KỸ NĂNG 4 - PART 1 THU ÂM (ẢNH 0008_2) ================= */}
      {examStage === 'speaking_p1' && (
        <div style={{ maxWidth: 920, width: '100%', margin: '20px auto', padding: '0 16px' }}>
          <div style={{ borderRadius: 4, overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.12)', marginBottom: 20 }}>
            <div style={{ background: '#be123c', color: '#fff', padding: '8px 14px', fontWeight: 700, fontSize: 15 }}>
              BÀI NÓI SỐ 1 ĐANG ĐƯỢC THU ÂM TRỰC TIẾP!
            </div>
            <div style={{ background: '#05070c', height: 56, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 4, padding: '0 14px 6px' }}>
              {waveBars.map((h, i) => (
                <div key={i} style={{ width: 6, height: `${h}%`, background: '#38bdf8', borderRadius: 2, transition: 'height 0.14s' }} />
              ))}
            </div>
            <div style={{ background: '#be123c', color: '#fff', padding: '7px 14px', display: 'flex', alignItems: 'center', gap: 14 }}>
              <button
                onClick={() => goToStage('speaking_replay_p1')}
                style={{ background: '#f43f5e', color: '#fff', border: '1px solid #fda4af', padding: '5px 14px', borderRadius: 4, fontWeight: 700, fontSize: 12, cursor: 'pointer' }}
              >
                DỪNG THU
              </button>
              <span style={{ fontSize: 12, fontStyle: 'italic' }}>
                (CHỈ BẤM DỪNG THU KHI ĐÃ HOÀN THÀNH BÀI TRẢ LỜI CỦA MÌNH)
              </span>
            </div>
          </div>

          <div style={{ background: '#fff', padding: 22, borderRadius: 6, border: '1px solid #d1d5db' }}>
            <h3 style={{ marginTop: 0, color: '#111827' }}>1. Part 1: Social Interaction (2&apos;)</h3>
            <ol style={{ lineHeight: 2, fontSize: 16, color: '#1f2937' }}>
              {spPart1Questions.map((q, i) => (
                <li key={i}>{typeof q === 'string' ? q : q?.question || q?.text || ''}</li>
              ))}
            </ol>
            <div style={{ fontSize: 13, color: '#0369a1', marginTop: 8 }}>{micStatus}</div>
            <textarea
              rows={3}
              value={spNotesP1}
              onChange={(e) => setSpNotesP1(e.target.value)}
              placeholder="Ghi chú nhanh dàn ý Part 1 (không bắt buộc)..."
              style={{ width: '100%', marginTop: 10, padding: 10, border: '1px solid #d1d5db', borderRadius: 6, boxSizing: 'border-box' }}
            />
          </div>
        </div>
      )}

      {/* ================= KỸ NĂNG 4 - PART 2 CHUẨN BỊ & THU ÂM ================= */}
      {(examStage === 'speaking_p2_prep60' || examStage === 'speaking_p2_rec') && (
        <div style={{ maxWidth: 920, width: '100%', margin: '20px auto', padding: '0 16px' }}>
          {examStage === 'speaking_p2_prep60' ? (
            <div style={{ background: '#334155', color: '#fff', padding: '16px 22px', borderRadius: 6, marginBottom: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 16 }}>THỜI GIAN CHUẨN BỊ PART 2: {timeLeft} GIÂY</div>
                <div style={{ fontSize: 13, color: '#cbd5e1', marginTop: 4 }}>
                  Hệ thống đang tắt ghi âm để bạn đọc đề và chuẩn bị. Hết 60 giây máy sẽ tự động mở thu âm.
                </div>
              </div>
              <button
                disabled
                style={{ background: '#64748b', color: '#e2e8f0', border: 'none', padding: '8px 14px', borderRadius: 6, fontWeight: 700, cursor: 'not-allowed' }}
              >
                🔇 Đang tắt ghi âm
              </button>
            </div>
          ) : (
            <div style={{ borderRadius: 4, overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.12)', marginBottom: 20 }}>
              <div style={{ background: '#be123c', color: '#fff', padding: '8px 14px', fontWeight: 700, fontSize: 15 }}>
                BÀI NÓI SỐ 2 ĐANG ĐƯỢC THU ÂM TRỰC TIẾP!
              </div>
              <div style={{ background: '#05070c', height: 56, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 4, padding: '0 14px 6px' }}>
                {waveBars.map((h, i) => (
                  <div key={i} style={{ width: 6, height: `${h}%`, background: '#38bdf8', borderRadius: 2, transition: 'height 0.14s' }} />
                ))}
              </div>
              <div style={{ background: '#be123c', color: '#fff', padding: '7px 14px', display: 'flex', alignItems: 'center', gap: 14 }}>
                <button
                  onClick={() => goToStage('speaking_replay_p2')}
                  style={{ background: '#f43f5e', color: '#fff', border: '1px solid #fda4af', padding: '5px 14px', borderRadius: 4, fontWeight: 700, fontSize: 12, cursor: 'pointer' }}
                >
                  DỪNG THU
                </button>
                <span style={{ fontSize: 12, fontStyle: 'italic' }}>
                  (CHỈ BẤM DỪNG THU KHI ĐÃ HOÀN THÀNH BÀI TRẢ LỜI CỦA MÌNH)
                </span>
              </div>
            </div>
          )}

          <div style={{ background: '#fff', padding: 22, borderRadius: 6, border: '1px solid #d1d5db' }}>
            <h3 style={{ marginTop: 0, color: '#111827' }}>2. Part 2: Topic Discussion</h3>
            <div style={{ background: '#f9fafb', padding: 14, borderRadius: 6, border: '1px solid #e5e7eb', lineHeight: 1.7, whiteSpace: 'pre-line', fontSize: 16 }}>
              {spPart2Topic}
            </div>
            <textarea
              rows={4}
              value={spNotesP2}
              onChange={(e) => setSpNotesP2(e.target.value)}
              placeholder="Ghi chú nhanh dàn ý Part 2..."
              style={{ width: '100%', marginTop: 12, padding: 10, border: '1px solid #d1d5db', borderRadius: 6, boxSizing: 'border-box' }}
            />
          </div>
        </div>
      )}

      {/* ================= NGHE LẠI BÀI NÓI TỐI ĐA 20 GIÂY (ẢNH 0009) ================= */}
      {isSpeakingReplay && (
        <div style={{ maxWidth: 860, width: '100%', margin: '36px auto', padding: '0 16px', textAlign: 'center' }}>
          <div style={{ fontSize: 17, fontWeight: 700, color: '#111827', marginBottom: 14 }}>
            Bạn đang nghe lại bài nói số {replayPart} (Thời gian nghe lại tối đa: 20 giây trước khi tiếp tục phần thi tiếp theo)
          </div>

          <div style={{ background: '#e5e7eb', height: 110, borderRadius: 4, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18, border: '1px solid #d1d5db' }}>
            <div style={{ position: 'absolute', left: 0, right: 0, height: 1, background: '#f43f5e' }} />
            <div style={{ position: 'absolute', top: 0, bottom: 0, left: '68%', width: 1.5, background: '#0284c7' }} />
            {(replayPart === 1 ? spP1AudioUrl : spP2AudioUrl) ? (
              <audio
                ref={replayAudioRef}
                controls
                autoPlay
                src={replayPart === 1 ? spP1AudioUrl : spP2AudioUrl}
                style={{ zIndex: 2 }}
              />
            ) : (
              <span style={{ zIndex: 2, fontSize: 14, color: '#4b5563' }}>
                Đang phát lại bản ghi âm bài nói số {replayPart}...
              </span>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
            <button
              onClick={() => {
                if (replayAudioRef.current) {
                  if (replayAudioRef.current.paused) {
                    replayAudioRef.current.play();
                    setIsReplayPaused(false);
                  } else {
                    replayAudioRef.current.pause();
                    setIsReplayPaused(true);
                  }
                } else {
                  setIsReplayPaused((p) => !p);
                }
              }}
              style={{ background: '#10b981', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: 4, fontWeight: 700, fontSize: 12, cursor: 'pointer' }}
            >
              {isReplayPaused ? 'TIẾP TỤC NGHE' : 'TẠM DỪNG NGHE'}
            </button>
            <button
              onClick={() => {
                if (replayPart === 1) goToStage('speaking_p2_prep60');
                else goToStage('speaking_done');
              }}
              style={{ background: '#f43f5e', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: 4, fontWeight: 700, fontSize: 12, cursor: 'pointer' }}
            >
              THI TIẾP
            </button>
          </div>
        </div>
      )}

      {/* ================= THANH ĐIỀU HƯỚNG DƯỚI CÙNG CHUẨN FOBI (ẢNH 0004, 0006) ================= */}
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: '#e5e7eb', borderTop: '1px solid #d1d5db', padding: '8px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 50, flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {/* Cụm Listening */}
          <div style={{ display: 'inline-flex', borderRadius: 4, overflow: 'hidden', border: '1px solid #cbd5e1', background: '#fff' }}>
            <span style={{ background: examStage === 'listening' ? '#334155' : '#64748b', color: '#fff', padding: '5px 10px', fontSize: 12, fontWeight: 700 }}>
              Listening 25&apos;
            </span>
            {[1, 2, 3].map((p) => {
              const active = examStage === 'listening' && subPart === p;
              return (
                <button
                  key={p}
                  disabled={examStage !== 'listening'}
                  onClick={() => requestMovePart(p)}
                  style={{
                    border: 'none',
                    borderLeft: '1px solid #e5e7eb',
                    padding: '5px 9px',
                    fontSize: 12,
                    fontWeight: active ? 700 : 500,
                    background: active ? '#f97316' : '#fff',
                    color: active ? '#fff' : examStage === 'listening' ? '#1f2937' : '#9ca3af',
                    cursor: examStage === 'listening' ? 'pointer' : 'default',
                  }}
                >
                  Part {p}
                </button>
              );
            })}
          </div>

          {/* Cụm Reading */}
          <div style={{ display: 'inline-flex', borderRadius: 4, overflow: 'hidden', border: '1px solid #cbd5e1', background: '#fff' }}>
            <span style={{ background: examStage === 'reading' ? '#334155' : '#64748b', color: '#fff', padding: '5px 10px', fontSize: 12, fontWeight: 700 }}>
              Reading 45&apos;
            </span>
            {[1, 2, 3].map((p) => {
              const active = examStage === 'reading' && subPart === p;
              return (
                <button
                  key={p}
                  disabled={examStage !== 'reading'}
                  onClick={() => requestMovePart(p)}
                  style={{
                    border: 'none',
                    borderLeft: '1px solid #e5e7eb',
                    padding: '5px 9px',
                    fontSize: 12,
                    fontWeight: active ? 700 : 500,
                    background: active ? '#f97316' : '#fff',
                    color: active ? '#fff' : examStage === 'reading' ? '#1f2937' : '#9ca3af',
                    cursor: examStage === 'reading' ? 'pointer' : 'default',
                  }}
                >
                  Part {p}
                </button>
              );
            })}
          </div>

          {/* Cụm Writing */}
          <div style={{ display: 'inline-flex', borderRadius: 4, overflow: 'hidden', border: '1px solid #cbd5e1', background: '#fff' }}>
            <span style={{ background: examStage === 'writing' ? '#334155' : '#64748b', color: '#fff', padding: '5px 10px', fontSize: 12, fontWeight: 700 }}>
              Writing 30&apos;
            </span>
            {[1, 2].map((p) => {
              const active = examStage === 'writing' && subPart === p;
              return (
                <button
                  key={p}
                  disabled={examStage !== 'writing'}
                  onClick={() => setSubPart(p)}
                  style={{
                    border: 'none',
                    borderLeft: '1px solid #e5e7eb',
                    padding: '5px 9px',
                    fontSize: 12,
                    fontWeight: active ? 700 : 500,
                    background: active ? '#f97316' : '#fff',
                    color: active ? '#fff' : examStage === 'writing' ? '#1f2937' : '#9ca3af',
                    cursor: examStage === 'writing' ? 'pointer' : 'default',
                  }}
                >
                  Part {p}
                </button>
              );
            })}
          </div>

          {/* Cụm Speaking */}
          <div style={{ display: 'inline-flex', borderRadius: 4, overflow: 'hidden', border: '1px solid #cbd5e1', background: '#fff' }}>
            <span style={{ background: examStage.startsWith('speaking') ? '#334155' : '#64748b', color: '#fff', padding: '5px 10px', fontSize: 12, fontWeight: 700 }}>
              Speaking 15&apos;
            </span>
            {[1, 2].map((p) => {
              const active =
                (p === 1 && (examStage === 'speaking_p1' || examStage === 'speaking_replay_p1')) ||
                (p === 2 && (examStage.includes('p2') || examStage === 'speaking_replay_p2'));
              return (
                <span
                  key={p}
                  style={{
                    borderLeft: '1px solid #e5e7eb',
                    padding: '5px 9px',
                    fontSize: 12,
                    fontWeight: active ? 700 : 500,
                    background: active ? '#f97316' : '#fff',
                    color: active ? '#fff' : '#9ca3af',
                  }}
                >
                  Part {p}
                </span>
              );
            })}
          </div>

          {/* Nút mũi tên tròn xanh chuyển Part / chuyển kỹ năng (Ảnh 0004, 0005) */}
          {examStage === 'listening' && (
            <button
              title="Chuyển tiếp"
              onClick={() => {
                if (subPart < 3) requestMovePart(subPart + 1);
                else requestMoveSkill('reading', 'Reading');
              }}
              style={{ width: 28, height: 28, borderRadius: '50%', background: '#0284c7', color: '#fff', border: '2px solid #bae6fd', fontWeight: 800, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
            >
              ›
            </button>
          )}
          {examStage === 'reading' && (
            <button
              title="Chuyển tiếp"
              onClick={() => {
                if (subPart < 3) requestMovePart(subPart + 1);
                else requestMoveSkill('writing', 'Writing');
              }}
              style={{ width: 28, height: 28, borderRadius: '50%', background: '#0284c7', color: '#fff', border: '2px solid #bae6fd', fontWeight: 800, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
            >
              ›
            </button>
          )}
          {examStage === 'writing' && (
            <button
              title="Chuyển tiếp"
              onClick={() => {
                if (subPart < 2) setSubPart(2);
                else requestMoveSkill('speaking_wait60', 'Speaking');
              }}
              style={{ width: 28, height: 28, borderRadius: '50%', background: '#0284c7', color: '#fff', border: '2px solid #bae6fd', fontWeight: 800, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
            >
              ›
            </button>
          )}
        </div>

        {/* Nút LƯU BÀI / KẾT THÚC BÀI THI bên phải thanh dưới */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {isListeningOrReading || examStage === 'writing' ? (
            <button
              onClick={handleSavePart}
              style={{ background: '#f43f5e', color: '#fff', border: 'none', padding: '6px 16px', borderRadius: 4, fontWeight: 700, fontSize: 12, cursor: 'pointer' }}
            >
              LƯU BÀI
            </button>
          ) : (
            <button
              onClick={() => handleFinalSubmit(false)}
              style={{ background: '#f43f5e', color: '#fff', border: 'none', padding: '6px 16px', borderRadius: 4, fontWeight: 700, fontSize: 12, cursor: 'pointer' }}
            >
              KẾT THÚC BÀI THI
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

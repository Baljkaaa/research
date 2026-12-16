import { useEffect, useMemo, useState } from "react";

type Language = "mn" | "en";
type View = "home" | "participant" | "researcher" | "memory" | "attention";
type Stage = "study" | "question" | "complete";
type SessionRecord = {
  sessionId: string;
  participantCode: string;
  task: "memory" | "attention";
  correctSelections?: number;
  errors?: number;
  misses?: number;
  targetCount?: number;
  startedAt: string;
  completedAt: string;
  language: Language;
  target: string;
  answer: string;
  correct: boolean;
  responseTimeMs: number;
  durationMs: number;
};

const STORAGE_KEY = "cognistudy_demo_sessions_v1";
const objects = [
  { id: "apple", emoji: "🍎", mn: "Алим", en: "Apple" },
  { id: "key", emoji: "🔑", mn: "Түлхүүр", en: "Key" },
  { id: "leaf", emoji: "🍃", mn: "Навч", en: "Leaf" },
  { id: "bell", emoji: "🔔", mn: "Хонх", en: "Bell" },
  { id: "book", emoji: "📘", mn: "Ном", en: "Book" },
  { id: "star", emoji: "⭐", mn: "Од", en: "Star" }
];

const copy = {
  mn: {
    eyebrow: "СУДАЛГААНЫ ПРОТОТИП", title: "Танин мэдэхүйн судалгааны платформ",
    intro: "Танин мэдэхүйн даалгавруудыг ойлгомжтой, хүртээмжтэй орчинд турших платформ.",
    participant: "Оролцогч", researcher: "Судлаач", tasks: "Танин мэдэхүйн даалгаврууд",
    tasksIntro: "Судалгааны төлөвлөгөөнд тусгасан таван үндсэн чиглэл.",
    memory: "Ой тогтоолт", memoryDesc: "Зураг, дүрсийг тогтоох болон таних даалгавар.",
    attention: "Анхаарал", attentionDesc: "Зорилтот тэмдэгтийг бусдаас ялган олох.",
    sequence: "Дарааллын ой", sequenceDesc: "Тоон болон орон зайн дарааллыг санах.",
    control: "Танин мэдэхүйн хяналт", controlDesc: "Өнгө ба үгийн зөрүүтэй мэдээллийг ялгах.",
    spatial: "Орон зайн чадвар", spatialDesc: "Дүрс, байрлалыг загварын дагуу сэргээн байгуулах.",
    prototype: "Туршилтын хувилбар", back: "Буцах", startMemory: "Шинэ сесс эхлүүлэх",
    memoryTitle: "Ой тогтоолтын даалгавар", participantCode: "Оролцогчийн код (нэр, регистр бүү оруулна уу)",
    codePlaceholder: "Жишээ: P001", start: "Эхлүүлэх", study: "Дараах дүрсүүдийг анхааралтай ажиглаад цээжлээрэй.",
    continue: "Үргэлжлүүлэх", question: "Аль дүрс өмнө нь харагдсан бэ?", submit: "Сонголтоо батлах",
    complete: "Сесс дууслаа", correct: "Зөв хариулт", incorrect: "Буруу хариулт",
    response: "Хариулах хугацаа", duration: "Нийт хугацаа", sessionId: "Сессийн ID",
    saved: "Энэ оролдлого тусдаа сессээр хадгалагдлаа.", newSession: "Дараагийн сесс эхлүүлэх",
    researcherTitle: "Судлаачийн самбар", sessionCount: "Бүртгэгдсэн сесс", export: "CSV татах",
    noSessions: "Одоогоор бүртгэгдсэн сесс алга.", participantArea: "Оролцогчийн хэсэг",
    participantInfo: "Судалгааны даалгаврыг эхлүүлэхийн өмнө судалгааны мэдээлэл болон зөвшөөрлийн үйл явцыг тусад нь хэрэгжүүлэх шаардлагатай.",
    researcherInfo: "Сесс бүр тусдаа ID-тай бүртгэгдэнэ. Нэг оролцогчийн давтан оролдлогуудыг нэгтгэхгүй.",
    notice: "Судалгааны болон ёс зүйн санамж",
    noticeText: "Энэ нь хөгжүүлэлтийн прототип бөгөөд эмнэлзүйн баталгаажуулалт хийгдээгүй. Онош тавихад ашиглахгүй. Одоогийн хувилбар сессийн мэдээллийг зөвхөн тухайн төхөөрөмжийн browser local storage-д хадгална. Бодит оролцогчийн мэдээлэл цуглуулахын өмнө ёс зүйн зөвшөөрөл, мэдээлэлтэй зөвшөөрөл, серверийн аюулгүй хадгалалт шаардлагатай.",
    footer: "Судалгааны прототип · Туршилтын өгөгдөл зөвхөн энэ browser-д хадгалагдана",
    taskComing: "Энэ даалгаврыг дараагийн хөгжүүлэлтийн үе шатанд нэмнэ.",
    date: "Огноо", accuracy: "Нарийвчлал", target: "Зорилтот дүрс", answer: "Хариулт",
    language: "Хэл",
    attentionTitle: "Анхаарал төвлөрүүлэх даалгавар", attentionPrompt: "Доорх тэмдэгтүүдээс зорилтот тэмдэгтийг олж, таарсан бүх тэмдэгтийг сонгоорой.",
    targetInstruction: "Сонгох тэмдэгт", selected: "Сонгосон", hits: "Зөв сонголт", errors: "Буруу сонголт", misses: "Алгассан",
    attentionSaved: "Анхаарлын даалгаврын энэ оролдлого тусдаа сессээр хадгалагдлаа.", openAttention: "Даалгаврыг эхлүүлэх", taskName: "Даалгавар"
  },
  en: {
    eyebrow: "RESEARCH PROTOTYPE", title: "Cognitive Research Platform",
    intro: "A clear, accessible environment for exploring cognitive research tasks.",
    participant: "Participant", researcher: "Researcher", tasks: "Cognitive task domains",
    tasksIntro: "Five core domains outlined in the research proposal.",
    memory: "Memory challenge", memoryDesc: "Remember and recognize images and objects.",
    attention: "Attention finder", attentionDesc: "Find target symbols among distractors.",
    sequence: "Sequence memory", sequenceDesc: "Remember number and spatial sequences.",
    control: "Cognitive control", controlDesc: "Distinguish conflicting color and word information.",
    spatial: "Spatial challenge", spatialDesc: "Reconstruct a pattern and its positions.",
    prototype: "Prototype", back: "Back", startMemory: "Start a new session",
    memoryTitle: "Memory task", participantCode: "Participant code (do not enter a name or ID number)",
    codePlaceholder: "Example: P001", start: "Start", study: "Study the objects below and try to remember them.",
    continue: "Continue", question: "Which object appeared in the previous set?", submit: "Confirm answer",
    complete: "Session complete", correct: "Correct", incorrect: "Incorrect",
    response: "Response time", duration: "Total duration", sessionId: "Session ID",
    saved: "This attempt has been saved as its own session.", newSession: "Start another session",
    researcherTitle: "Researcher dashboard", sessionCount: "Recorded sessions", export: "Export CSV",
    noSessions: "No sessions have been recorded yet.", participantArea: "Participant area",
    participantInfo: "A separate study-information and informed-consent workflow must be implemented before participants begin research tasks.",
    researcherInfo: "Every attempt is recorded with its own session ID. Repeated attempts are not merged.",
    notice: "Research and ethics notice",
    noticeText: "This is a development prototype and has not been clinically validated. Do not use it for diagnosis. Session data is currently stored only in this browser's local storage. Before collecting real participant data, obtain ethics approval and informed consent, and implement secure server-side storage.",
    footer: "Research prototype · Demo data is stored in this browser only",
    taskComing: "This task will be added in a later development stage.",
    date: "Date", accuracy: "Accuracy", target: "Target", answer: "Answer",
    language: "Language",
    attentionTitle: "Attention finder", attentionPrompt: "Find the target symbol below and select every matching symbol in the grid.",
    targetInstruction: "Target symbol", selected: "Selected", hits: "Correct selections", errors: "Incorrect selections", misses: "Missed targets",
    attentionSaved: "This attention-task attempt was saved as its own session.", openAttention: "Start task", taskName: "Task"
  }
};

function readSessions(): SessionRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) as SessionRecord[] : [];
  } catch {
    return [];
  }
}

function makeId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `S${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function downloadCsv(records: SessionRecord[]) {
  const headers = ["sessionId", "participantCode", "task", "startedAt", "completedAt", "language", "target", "answer", "correct", "responseTimeMs", "durationMs", "correctSelections", "errors", "misses", "targetCount"];
  const rows = records.map((record) => headers.map((key) => {
    const value = String(record[key as keyof SessionRecord] ?? "");
    return `"${value.replace(/"/g, '""')}"`;
  }).join(","));
  const csv = [headers.join(","), ...rows].join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "cognistudy-demo-sessions.csv";
  anchor.click();
  URL.revokeObjectURL(url);
}

export default function App() {
  const [language, setLanguage] = useState<Language>("mn");
  const [view, setView] = useState<View>("home");
  const [stage, setStage] = useState<Stage>("study");
  const [participantCode, setParticipantCode] = useState("");
  const [targetId, setTargetId] = useState("key");
  const [answerId, setAnswerId] = useState("");
  const [startedAt, setStartedAt] = useState("");
  const [startedMs, setStartedMs] = useState(0);
  const [questionStartedMs, setQuestionStartedMs] = useState(0);
  const [responseMs, setResponseMs] = useState(0);
  const [attentionTarget, setAttentionTarget] = useState("●");
  const [attentionGrid, setAttentionGrid] = useState<string[]>([]);
  const [selectedCells, setSelectedCells] = useState<number[]>([]);
  const [attentionStats, setAttentionStats] = useState({ hits: 0, errors: 0, misses: 0, targetCount: 0 });
  const [sessions, setSessions] = useState<SessionRecord[]>([]);
  const t = copy[language];

  useEffect(() => setSessions(readSessions()), []);

  const choices = useMemo(() => {
    const distractors = objects.filter((item) => item.id !== targetId).slice(0, 2);
    return [objects.find((item) => item.id === targetId)!, ...distractors].sort((a, b) => a.id.localeCompare(b.id));
  }, [targetId]);

  const tasks = [
    { title: t.memory, description: t.memoryDesc },
    { title: t.attention, description: t.attentionDesc },
    { title: t.sequence, description: t.sequenceDesc },
    { title: t.control, description: t.controlDesc },
    { title: t.spatial, description: t.spatialDesc }
  ];

  function openMemory() {
    startSession();
    setView("memory");
  }

  function openAttention() {
    startAttentionSession();
    setView("attention");
  }

  function startSession() {
    const target = objects[Math.floor(Math.random() * objects.length)];
    setTargetId(target.id);
    setAnswerId("");
    setStartedAt(new Date().toISOString());
    setStartedMs(Date.now());
    setResponseMs(0);
    setStage("study");
  }

  function startAttentionSession() {
    const symbols = ["◆", "▲", "■", "★"];
    const target = ["●", ...symbols][Math.floor(Math.random() * 5)];
    const distractors = ["●", ...symbols].filter((symbol) => symbol !== target);
    const cells = [target, target, target, target, target];
    while (cells.length < 25) cells.push(distractors[Math.floor(Math.random() * distractors.length)]);
    for (let i = cells.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cells[i], cells[j]] = [cells[j], cells[i]];
    }
    setAttentionTarget(target); setAttentionGrid(cells); setSelectedCells([]);
    setAttentionStats({ hits: 0, errors: 0, misses: 0, targetCount: 5 });
    setStartedAt(new Date().toISOString()); setStartedMs(Date.now()); setResponseMs(0); setStage("study");
  }

  function toggleCell(index: number) {
    setSelectedCells((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);
  }

  function completeAttentionSession() {
    const now = Date.now();
    const targetIndexes = attentionGrid.map((symbol, index) => symbol === attentionTarget ? index : -1).filter((index) => index >= 0);
    const hits = selectedCells.filter((index) => targetIndexes.includes(index)).length;
    const errors = selectedCells.filter((index) => !targetIndexes.includes(index)).length;
    const misses = targetIndexes.length - hits;
    const responseTimeMs = Math.max(0, now - questionStartedMs);
    const record: SessionRecord = {
      sessionId: makeId(), participantCode: participantCode.trim() || "UNASSIGNED", task: "attention",
      startedAt, completedAt: new Date(now).toISOString(), language, target: attentionTarget,
      answer: selectedCells.slice().sort((a, b) => a - b).join(";"), correct: errors === 0 && misses === 0,
      responseTimeMs, durationMs: Math.max(0, now - startedMs), correctSelections: hits, errors, misses, targetCount: targetIndexes.length
    };
    const next = [record, ...readSessions()]; localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); setSessions(next);
    setResponseMs(responseTimeMs); setAttentionStats({ hits, errors, misses, targetCount: targetIndexes.length }); setStage("complete");
  }

  function showQuestion() {
    setQuestionStartedMs(Date.now());
    setStage("question");
  }

  function completeSession() {
    if (!answerId || !startedAt) return;
    const now = Date.now();
    const record: SessionRecord = {
      sessionId: makeId(),
      participantCode: participantCode.trim() || "UNASSIGNED",
      task: "memory",
      startedAt,
      completedAt: new Date(now).toISOString(),
      language,
      target: targetId,
      answer: answerId,
      correct: answerId === targetId,
      responseTimeMs: Math.max(0, now - questionStartedMs),
      durationMs: Math.max(0, now - startedMs)
    };
    const next = [record, ...readSessions()];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setSessions(next);
    setResponseMs(record.responseTimeMs);
    setStage("complete");
  }

  function goHome() {
    setView("home");
  }

  const targetObject = objects.find((item) => item.id === targetId)!;
  const answerObject = objects.find((item) => item.id === answerId);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={(event) => { event.preventDefault(); goHome(); }}>
          <span className="brand-mark">C</span><span>Cogni<span className="brand-light">Study</span></span>
        </a>
        <div className="top-actions">
          <span className="status"><span className="status-dot" />{t.prototype}</span>
          <div className="language-switch" aria-label="Language">
            <button className={language === "mn" ? "selected" : ""} onClick={() => setLanguage("mn")}>MN</button>
            <button className={language === "en" ? "selected" : ""} onClick={() => setLanguage("en")}>EN</button>
          </div>
        </div>
      </header>

      <main className="main-content">
        {view === "home" && <>
          <section className="hero">
            <div className="hero-copy">
              <p className="eyebrow">{t.eyebrow}</p><h1>{t.title}</h1><p className="hero-intro">{t.intro}</p>
              <div className="hero-actions">
                <button className="button button-primary" onClick={() => setView("participant")}>{t.participant}<span>→</span></button>
                <button className="button button-secondary" onClick={() => setView("researcher")}>{t.researcher}<span>↗</span></button>
              </div>
            </div>
            <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="brain-symbol">✳</div><div className="floating-note note-one">MEMORY</div><div className="floating-note note-two">FOCUS</div><div className="floating-note note-three">PATTERN</div></div>
          </section>
          <section className="tasks-section">
            <div className="section-heading"><div><p className="eyebrow">{t.eyebrow}</p><h2>{t.tasks}</h2></div><p>{t.tasksIntro}</p></div>
            <div className="task-grid">
              {tasks.map((task, index) => <article className="task-card" key={task.title}>
                <div className="task-icon">{["◉", "⌕", "▤", "◐", "◇"][index]}</div><div className="task-number">0{index + 1}</div>
                <h3>{task.title}</h3><p>{task.description}</p>
                {index === 0 && <button className="text-link" onClick={openMemory}>{t.startMemory} →</button>}
                {index === 1 && <button className="text-link" onClick={openAttention}>{t.openAttention} →</button>}
              </article>)}
            </div>
          </section>
        </>}

        {view === "participant" && <section className="subpage">
          <button className="back-button" onClick={goHome}>← {t.back}</button>
          <div className="task-panel"><p className="eyebrow">{t.prototype}</p><h1>{t.participantArea}</h1><p className="panel-intro">{t.participantInfo}</p>
            <label className="field-label" htmlFor="participant-code">{t.participantCode}</label>
            <input id="participant-code" className="text-field" value={participantCode} onChange={(event) => setParticipantCode(event.target.value)} placeholder={t.codePlaceholder} maxLength={40} />
            <div className="hero-actions"><button className="button button-primary" onClick={openMemory}>{t.startMemory}<span>→</span></button><button className="button button-secondary" onClick={openAttention}>{t.openAttention}<span>→</span></button></div>
          </div>
        </section>}

        {view === "attention" && <section className="subpage">
          <button className="back-button" onClick={goHome}>← {t.back}</button>
          <div className="task-panel attention-panel"><p className="eyebrow">{t.prototype} · ATTENTION</p><h1>{t.attentionTitle}</h1>
            {stage === "study" && <><p className="panel-intro">{t.attentionPrompt}</p><div className="target-instruction"><span>{t.targetInstruction}</span><strong>{attentionTarget}</strong></div><button className="button button-primary" onClick={() => { setQuestionStartedMs(Date.now()); setStage("question"); }}>{t.continue}<span>→</span></button></>}
            {stage === "question" && <><p className="panel-intro">{t.targetInstruction}: <strong className="inline-target">{attentionTarget}</strong></p><div className="attention-grid">{attentionGrid.map((symbol, index) => <button type="button" key={index} aria-label={`Cell ${index + 1}: ${symbol}`} aria-pressed={selectedCells.includes(index)} className={selectedCells.includes(index) ? "attention-cell attention-cell-selected" : "attention-cell"} onClick={() => toggleCell(index)}>{symbol}</button>)}</div><p className="selection-count">{t.selected}: {selectedCells.length}</p><button className="button button-primary" onClick={completeAttentionSession}>{t.submit}<span>→</span></button></>}
            {stage === "complete" && <><div className="result-mark">{attentionStats.errors === 0 && attentionStats.misses === 0 ? "✓" : "•"}</div><p className="panel-intro">{t.attentionSaved}</p><div className="session-summary">
              <div><small>{t.sessionId}</small><strong>{sessions[0]?.sessionId}</strong></div><div><small>{t.hits}</small><strong>{attentionStats.hits} / {attentionStats.targetCount}</strong></div><div><small>{t.errors}</small><strong>{attentionStats.errors}</strong></div><div><small>{t.misses}</small><strong>{attentionStats.misses}</strong></div><div><small>{t.response}</small><strong>{(responseMs / 1000).toFixed(2)} s</strong></div><div><small>{t.duration}</small><strong>{((Date.now() - startedMs) / 1000).toFixed(2)} s</strong></div>
            </div><button className="button button-primary" onClick={startAttentionSession}>{t.newSession}<span>↻</span></button></>}
          </div>
        </section>}

        {view === "memory" && <section className="subpage">
          <button className="back-button" onClick={goHome}>← {t.back}</button>
          <div className="task-panel">
            <p className="eyebrow">{t.prototype} · MEMORY</p><h1>{t.memoryTitle}</h1>
            {stage === "study" && <>
              <p className="panel-intro">{t.study}</p>
              <div className="stimulus-row">
                {[targetObject, ...objects.filter((item) => item.id !== targetId).slice(0, 2)].map((item) => <div className="stimulus" key={item.id}><span>{item.emoji}</span><small>{item[language]}</small></div>)}
              </div>
              <button className="button button-primary" onClick={showQuestion}>{t.continue}<span>→</span></button>
            </>}
            {stage === "question" && <>
              <p className="panel-intro">{t.question}</p>
              <div className="choice-grid">
                {choices.map((item) => <button key={item.id} className={answerId === item.id ? "choice selected-choice" : "choice"} onClick={() => setAnswerId(item.id)}>
                  <span>{item.emoji}</span>{item[language]}
                </button>)}
              </div>
              <button className="button button-primary" disabled={!answerId} onClick={completeSession}>{t.submit}<span>→</span></button>
            </>}
            {stage === "complete" && <>
              <div className="result-mark">{answerId === targetId ? "✓" : "•"}</div>
              <p className="panel-intro">{answerId === targetId ? t.correct : t.incorrect}</p>
              <div className="session-summary">
                <div><small>{t.sessionId}</small><strong>{sessions[0]?.sessionId}</strong></div>
                <div><small>{t.response}</small><strong>{(responseMs / 1000).toFixed(2)} s</strong></div>
                <div><small>{t.duration}</small><strong>{((Date.now() - startedMs) / 1000).toFixed(2)} s</strong></div>
              </div>
              <p className="saved-message">{t.saved}</p>
              <button className="button button-primary" onClick={startSession}>{t.newSession}<span>↻</span></button>
            </>}
          </div>
        </section>}

        {view === "researcher" && <section className="subpage">
          <button className="back-button" onClick={goHome}>← {t.back}</button>
          <div className="task-panel researcher-panel">
            <p className="eyebrow">{t.prototype}</p><h1>{t.researcherTitle}</h1><p className="panel-intro">{t.researcherInfo}</p>
            <div className="researcher-toolbar"><div className="session-count"><strong>{sessions.length}</strong><span>{t.sessionCount}</span></div><button className="button button-primary" disabled={!sessions.length} onClick={() => downloadCsv(sessions)}>{t.export}<span>↓</span></button></div>
            {sessions.length === 0 ? <p className="empty-state">{t.noSessions}</p> : <div className="table-wrap"><table className="session-table">
              <thead><tr><th>{t.sessionId}</th><th>{t.taskName}</th><th>{t.participant}</th><th>{t.date}</th><th>{t.accuracy}</th><th>{t.response}</th><th>{t.language}</th></tr></thead>
              <tbody>{sessions.map((record) => <tr key={record.sessionId}>
                <td><code>{record.sessionId.slice(0, 8)}</code></td><td>{record.task === "memory" ? t.memory : t.attention}</td><td>{record.participantCode}</td><td>{new Date(record.completedAt).toLocaleString()}</td>
                <td>{record.task === "attention" ? `${record.correctSelections ?? 0}/${record.targetCount ?? 0} · ${record.errors ?? 0} err · ${record.misses ?? 0} miss` : record.correct ? "1 / 1" : "0 / 1"}</td><td>{(record.responseTimeMs / 1000).toFixed(2)} s</td><td>{record.language.toUpperCase()}</td>
              </tr>)}</tbody>
            </table></div>}
          </div>
        </section>}

        <aside className="ethics-note"><span className="notice-icon">i</span><div><strong>{t.notice}</strong><p>{t.noticeText}</p></div></aside>
      </main>
      <footer className="footer"><span>© 2026 CogniStudy</span><span>{t.footer}</span></footer>
    </div>
  );
}

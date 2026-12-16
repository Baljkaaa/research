import { useState } from "react";

type Language = "mn" | "en";
type View = "home" | "participant" | "researcher" | "memory";

const copy = {
  mn: {
    eyebrow: "СУДАЛГААНЫ ПРОТОТИП",
    title: "Танин мэдэхүйн судалгааны платформ",
    intro: "Танин мэдэхүйн даалгавруудыг ойлгомжтой, хүртээмжтэй орчинд турших платформ.",
    participant: "Оролцогч",
    participantDesc: "Судалгааны даалгаврын танилцуулга болон туршилтын хувилбар.",
    researcher: "Судлаач",
    researcherDesc: "Даалгаврын бүтэц, судалгааны явцын мэдээлэл.",
    tasks: "Танин мэдэхүйн даалгаврууд",
    tasksIntro: "Судалгааны төлөвлөгөөнд тусгасан таван үндсэн чиглэл.",
    memory: "Ой тогтоолт",
    memoryDesc: "Зураг, дүрсийг тогтоох болон таних даалгавар.",
    attention: "Анхаарал",
    attentionDesc: "Зорилтот тэмдэгтийг бусдаас ялган олох.",
    sequence: "Дарааллын ой",
    sequenceDesc: "Тоон болон орон зайн дарааллыг санах.",
    control: "Танин мэдэхүйн хяналт",
    controlDesc: "Өнгө ба үгийн зөрүүтэй мэдээллийг ялгах.",
    spatial: "Орон зайн чадвар",
    spatialDesc: "Дүрс, байрлалыг загварын дагуу сэргээн байгуулах.",
    prototype: "Туршилтын хувилбар",
    back: "Буцах",
    tryMemory: "Жишээ даалгаврыг үзэх",
    memoryTitle: "Ой тогтоолтын жишээ",
    memoryPrompt: "Доорх дүрсүүдийг анхааралтай ажиглаарай. Дараагийн алхамд нэг дүрсийг танихыг хүснэ.",
    remember: "Ойлголоо, үргэлжлүүлэх",
    which: "Аль дүрс өмнө нь харагдсан бэ?",
    apple: "Алим",
    key: "Түлхүүр",
    leaf: "Навч",
    correct: "Зөв сонголт. Энэ бол зөвхөн интерфейсийн жишээ юм.",
    tryAgain: "Энэ бол жишээ даалгавар. Дахин оролдоод үзээрэй.",
    notice: "Судалгааны болон ёс зүйн санамж",
    noticeText: "Энэхүү програм нь судалгааны прототип бөгөөд эмнэлзүйн баталгаажуулалт хийгдээгүй. Онош тавих, эмчилгээний шийдвэр гаргахад ашиглахгүй. Оролцогчийн мэдээлэл цуглуулахын өмнө ёс зүйн зөвшөөрөл, мэдээлэлтэй зөвшөөрөл, нууцлалын хамгаалалтыг бүрдүүлэх шаардлагатай.",
    footer: "Судалгааны прототип · Одоогоор оролцогчийн мэдээлэл хадгалахгүй",
    coming: "Энэ даалгаврыг дараагийн хөгжүүлэлтийн үе шатанд нэмнэ.",
    researcherTitle: "Судлаачийн хэсэг",
    researcherText: "Энэ хэсэгт судалгааны тохиргоо, оролцогчийн кодчилол, даалгаврын үр дүнгийн хяналтын самбар нэмэгдэнэ. Одоогоор бодит мэдээлэл хадгалах эсвэл экспортлох боломжгүй.",
    participantTitle: "Оролцогчийн хэсэг",
    participantText: "Судалгаанд оролцохын өмнө зорилго, үйл явц, мэдээллийн нууцлал болон сайн дурын оролцооны талаар мэдээлэлтэй зөвшөөрөл авах дэлгэц шаардлагатай. Энэ хэсэг одоогоор демо төлөвт байна."
  },
  en: {
    eyebrow: "RESEARCH PROTOTYPE",
    title: "Cognitive Research Platform",
    intro: "A clear, accessible environment for exploring cognitive research tasks.",
    participant: "Participant",
    participantDesc: "Study-task introduction and prototype experience.",
    researcher: "Researcher",
    researcherDesc: "Task structure and research progress information.",
    tasks: "Cognitive task domains",
    tasksIntro: "Five core domains outlined in the research proposal.",
    memory: "Memory challenge",
    memoryDesc: "Remember and recognize images and objects.",
    attention: "Attention finder",
    attentionDesc: "Find target symbols among distractors.",
    sequence: "Sequence memory",
    sequenceDesc: "Remember number and spatial sequences.",
    control: "Cognitive control",
    controlDesc: "Distinguish conflicting color and word information.",
    spatial: "Spatial challenge",
    spatialDesc: "Reconstruct a pattern and its positions.",
    prototype: "Prototype",
    back: "Back",
    tryMemory: "Try the sample task",
    memoryTitle: "Memory task example",
    memoryPrompt: "Study the objects below. In the next step, you will be asked to recognize one of them.",
    remember: "Got it, continue",
    which: "Which object appeared earlier?",
    apple: "Apple",
    key: "Key",
    leaf: "Leaf",
    correct: "Correct choice. This is only an interface demonstration.",
    tryAgain: "This is a sample task. Please try again.",
    notice: "Research and ethics notice",
    noticeText: "This application is a research prototype and has not been clinically validated. It must not be used to diagnose a condition or guide treatment. Before collecting participant data, obtain ethics approval, informed consent, and appropriate privacy safeguards.",
    footer: "Research prototype · No participant data is stored at this stage",
    coming: "This task will be added in a later development stage.",
    researcherTitle: "Researcher area",
    researcherText: "This area will contain study configuration, participant coding, and a task-results dashboard. Saving or exporting real participant data is not available yet.",
    participantTitle: "Participant area",
    participantText: "Before participation, a dedicated informed-consent screen must explain the study purpose, procedures, privacy, and voluntary participation. This area is currently a demonstration only."
  }
};

const taskIcons = ["◉", "⌕", "▤", "◐", "◇"];

export default function App() {
  const [language, setLanguage] = useState<Language>("mn");
  const [view, setView] = useState<View>("home");
  const [step, setStep] = useState<"study" | "question" | "result">("study");
  const [answer, setAnswer] = useState<string | null>(null);
  const t = copy[language];

  const tasks = [
    { title: t.memory, description: t.memoryDesc },
    { title: t.attention, description: t.attentionDesc },
    { title: t.sequence, description: t.sequenceDesc },
    { title: t.control, description: t.controlDesc },
    { title: t.spatial, description: t.spatialDesc }
  ];

  function openMemory() {
    setStep("study");
    setAnswer(null);
    setView("memory");
  }

  function goHome() {
    setView("home");
    setAnswer(null);
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={(event) => { event.preventDefault(); goHome(); }}>
          <span className="brand-mark">C</span>
          <span>Cogni<span className="brand-light">Study</span></span>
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
        {view === "home" && (
          <>
            <section className="hero">
              <div className="hero-copy">
                <p className="eyebrow">{t.eyebrow}</p>
                <h1>{t.title}</h1>
                <p className="hero-intro">{t.intro}</p>
                <div className="hero-actions">
                  <button className="button button-primary" onClick={() => setView("participant")}>{t.participant}<span>→</span></button>
                  <button className="button button-secondary" onClick={() => setView("researcher")}>{t.researcher}<span>↗</span></button>
                </div>
              </div>
              <div className="hero-art" aria-hidden="true">
                <div className="orbit orbit-one" />
                <div className="orbit orbit-two" />
                <div className="brain-symbol">✳</div>
                <div className="floating-note note-one">MEMORY</div>
                <div className="floating-note note-two">FOCUS</div>
                <div className="floating-note note-three">PATTERN</div>
              </div>
            </section>

            <section className="tasks-section">
              <div className="section-heading">
                <div><p className="eyebrow">{t.eyebrow}</p><h2>{t.tasks}</h2></div>
                <p>{t.tasksIntro}</p>
              </div>
              <div className="task-grid">
                {tasks.map((task, index) => (
                  <article className="task-card" key={task.title}>
                    <div className="task-icon">{taskIcons[index]}</div>
                    <div className="task-number">0{index + 1}</div>
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>
                    {index === 0 && <button className="text-link" onClick={openMemory}>{t.tryMemory} <span>→</span></button>}
                  </article>
                ))}
              </div>
            </section>
          </>
        )}

        {view !== "home" && (
          <section className="subpage">
            <button className="back-button" onClick={goHome}>← {t.back}</button>
            {view === "memory" ? (
              <div className="task-panel">
                <p className="eyebrow">{t.prototype}</p>
                <h1>{t.memoryTitle}</h1>
                {step === "study" && <>
                  <p className="panel-intro">{t.memoryPrompt}</p>
                  <div className="stimulus-row">
                    <div className="stimulus"><span>🍎</span><small>{t.apple}</small></div>
                    <div className="stimulus"><span>🔑</span><small>{t.key}</small></div>
                    <div className="stimulus"><span>🍃</span><small>{t.leaf}</small></div>
                  </div>
                  <button className="button button-primary" onClick={() => setStep("question")}>{t.remember}<span>→</span></button>
                </>}
                {step === "question" && <>
                  <p className="panel-intro">{t.which}</p>
                  <div className="choice-grid">
                    {[{ id: "apple", icon: "🍎", label: t.apple }, { id: "key", icon: "🔑", label: t.key }, { id: "leaf", icon: "🍃", label: t.leaf }].map((choice) => (
                      <button key={choice.id} className={answer === choice.id ? "choice selected-choice" : "choice"} onClick={() => { setAnswer(choice.id); setStep("result"); }}>
                        <span>{choice.icon}</span>{choice.label}
                      </button>
                    ))}
                  </div>
                </>}
                {step === "result" && <>
                  <div className="result-mark">{answer === "key" ? "✓" : "↻"}</div>
                  <p className="panel-intro">{answer === "key" ? t.correct : t.tryAgain}</p>
                  <button className="button button-secondary" onClick={openMemory}>{t.back}</button>
                </>}
              </div>
            ) : (
              <div className="task-panel">
                <p className="eyebrow">{t.prototype}</p>
                <h1>{view === "researcher" ? t.researcherTitle : t.participantTitle}</h1>
                <p className="panel-intro">{view === "researcher" ? t.researcherText : t.participantText}</p>
                <div className="notice"><strong>{t.notice}</strong><p>{t.noticeText}</p></div>
              </div>
            )}
          </section>
        )}

        <aside className="ethics-note">
          <span className="notice-icon">i</span>
          <div><strong>{t.notice}</strong><p>{t.noticeText}</p></div>
        </aside>
      </main>

      <footer className="footer"><span>© 2026 CogniStudy</span><span>{t.footer}</span></footer>
    </div>
  );
}

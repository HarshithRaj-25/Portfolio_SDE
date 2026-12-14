import { type FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  Download,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

interface BotAction {
  label: string;
  type: 'scroll' | 'resume' | 'copy-email';
  target?: string;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  actions?: BotAction[];
}

interface KnowMeBotProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDownloadResume: () => void;
}

type BotIntent =
  | 'contact'
  | 'resume'
  | 'education'
  | 'personalProject'
  | 'projects'
  | 'experience'
  | 'skills'
  | 'intro';

interface IntentRule {
  intent: BotIntent;
  patterns: Array<{ regex: RegExp; weight?: number }>;
}

const INTENT_RULES: IntentRule[] = [
  {
    intent: 'contact',
    patterns: [
      { regex: /\bcontacts?\b/, weight: 2 },
      { regex: /\bemails?\b/, weight: 2 },
      { regex: /\bmails?\b/, weight: 2 },
      { regex: /\bphones?\b/, weight: 2 },
      { regex: /\bcall\b/ },
      { regex: /\bnumbers?\b/ },
      { regex: /\bhire\b/, weight: 2 },
      { regex: /\breach\b/, weight: 2 },
      { regex: /\blinkedin\b/, weight: 2 },
      { regex: /\bgithub\b/, weight: 2 },
      { regex: /\blocation\b/ },
      { regex: /\bbased\b/ },
      { regex: /\bcity\b/ },
    ],
  },
  {
    intent: 'resume',
    patterns: [
      { regex: /\bresumes?\b/, weight: 2 },
      { regex: /\bcvs?\b/, weight: 2 },
      { regex: /\bdownloads?\b/, weight: 2 },
      { regex: /\bpdfs?\b/, weight: 2 },
    ],
  },
  {
    intent: 'education',
    patterns: [
      { regex: /\beducation\b/, weight: 2 },
      { regex: /\bmca\b/, weight: 2 },
      { regex: /\bbca\b/, weight: 2 },
      { regex: /\bdegrees?\b/, weight: 2 },
      { regex: /\bcolleges?\b/, weight: 2 },
      { regex: /\buniversit(y|ies)\b/, weight: 2 },
      { regex: /\bcgpa\b/, weight: 2 },
      { regex: /\bjain\b/, weight: 2 },
      { regex: /\bcmr\b/, weight: 2 },
      { regex: /\bstud(y|ied|ies|ying)\b/, weight: 3 },
      { regex: /\bacademic\b/, weight: 2 },
    ],
  },
  {
    intent: 'personalProject',
    patterns: [
      { regex: /\bbook\s*stores?\b/, weight: 3 },
      { regex: /\bbook\s*shel(f|ves)\b/, weight: 3 },
      { regex: /\bbooks?\b/, weight: 2 },
      { regex: /\bopen\s*library\b/, weight: 2 },
      { regex: /\bpersonal\s+projects?\b/, weight: 3 },
      { regex: /\bnode(\.js)?\b/, weight: 2 },
      { regex: /\bmysql\b/, weight: 2 },
    ],
  },
  {
    intent: 'projects',
    patterns: [
      { regex: /\bprojects?\b/, weight: 3 },
      { regex: /\bworked\s+on\b/, weight: 3 },
      { regex: /\bepic(\s*id)?\b/, weight: 2 },
      { regex: /\bonboarding\b/, weight: 2 },
      { regex: /\bassessments?\b/, weight: 2 },
      { regex: /\bazalea\b/, weight: 2 },
      { regex: /\bazelea\b/, weight: 2 },
      { regex: /\bera\b/, weight: 2 },
      { regex: /\bhr\s*portals?\b/, weight: 2 },
      { regex: /\bexit\s*management\b/, weight: 2 },
      { regex: /\be-?commerce\b/, weight: 2 },
      { regex: /\bportals?\b/, weight: 2 },
      { regex: /\bapps?\b/ },
      { regex: /\bapplications?\b/ },
      { regex: /\bbuilt\b/ },
    ],
  },
  {
    intent: 'experience',
    patterns: [
      { regex: /\bexperiences?\b/, weight: 2 },
      { regex: /\bintern(ship)?s?\b/, weight: 3 },
      { regex: /\byears?\b/, weight: 2 },
      { regex: /\bcompan(y|ies)\b/, weight: 2 },
      { regex: /\bjobs?\b/, weight: 2 },
      { regex: /\broles?\b/, weight: 2 },
      { regex: /\beduphoenix\b/, weight: 3 },
      { regex: /\bmachine\s+learning\b/, weight: 2 },
      { regex: /\bcareer\b/, weight: 2 },
      { regex: /\bwork\s+history\b/, weight: 2 },
      { regex: /\bacn\s+healthcare\b/, weight: 2 },
    ],
  },
  {
    intent: 'skills',
    patterns: [
      { regex: /\bskills?\b/, weight: 3 },
      { regex: /\btechnolog\w*\b/, weight: 3 },
      { regex: /\btech\b/, weight: 2 },
      { regex: /\bstacks?\b/, weight: 2 },
      { regex: /\bt-?sql\b/, weight: 2 },
      { regex: /\bsql(\s*server)?\b/, weight: 2 },
      { regex: /(?<![a-z0-9_])\.?net(\s*core)?\b/, weight: 2 },
      { regex: /(?<![a-z0-9_])c#(?![a-z0-9_])/, weight: 3 },
      { regex: /\bcsharp\b/, weight: 2 },
      { regex: /\basp\.?net\b/, weight: 2 },
      { regex: /\bapis?\b/, weight: 2 },
      { regex: /\bentity\s*framework\b/, weight: 2 },
      { regex: /\bado\.?net\b/, weight: 2 },
      { regex: /\bstored\s+procedures?\b/, weight: 2 },
      { regex: /\bjwt\b/, weight: 2 },
      { regex: /\brbac\b/, weight: 2 },
      { regex: /\bpostman\b/, weight: 2 },
      { regex: /\bswagger\b/, weight: 2 },
      { regex: /\bssms\b/, weight: 2 },
      { regex: /\bhtml5?\b/, weight: 2 },
      { regex: /\bcss3?\b/, weight: 2 },
      { regex: /\bjavascript\b/, weight: 2 },
      { regex: /\btools?\b/, weight: 2 },
    ],
  },
  {
    intent: 'intro',
    patterns: [
      { regex: /\btell\s+me\s+about\b/, weight: 1 },
      { regex: /\bwho\s+is\b/, weight: 2 },
      { regex: /\bharshith\b/, weight: 1 },
      { regex: /\babout\s+him\b/, weight: 2 },
      { regex: /\bsummary\b/, weight: 2 },
      { regex: /\bintro(duction)?\b/, weight: 2 },
      { regex: /\b(hi|hello|hey)\b/, weight: 1 },
    ],
  },
];

function detectBotIntent(rawQuery: string): BotIntent | null {
  const q = rawQuery.toLowerCase().trim();
  if (!q) return null;

  let bestIntent: BotIntent | null = null;
  let bestScore = 0;

  for (const rule of INTENT_RULES) {
    let score = 0;
    for (const { regex, weight = 1 } of rule.patterns) {
      if (regex.test(q)) {
        score += weight;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestIntent = rule.intent;
    }
  }

  return bestIntent;
}

const SUGGESTED_PROMPTS = [
  { label: 'About', query: 'Tell me about Harshith' },
  { label: 'Skills', query: 'What are his skills?' },
  { label: 'Projects', query: 'Explain his ACN projects' },
  { label: 'Education', query: 'Where did he study?' },
  { label: 'Contact', query: 'How to contact him?' },
];

function PixelBotAvatar({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const dim = size === 'sm' ? 'h-7 w-7' : 'h-9 w-9';
  return (
    <svg
      viewBox="0 0 16 16"
      className={dim}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="7" y="1" width="2" height="1" fill="#D99B52" />
      <rect x="7" y="2" width="2" height="1" fill="#8B5A2B" />
      <rect x="3" y="3" width="10" height="9" fill="#3B271E" />
      <rect x="4" y="4" width="8" height="7" fill="#1C130E" />
      <rect x="5" y="6" width="2" height="2" fill="#F2C58A" />
      <rect x="9" y="6" width="2" height="2" fill="#F2C58A" />
      <rect x="6" y="9" width="4" height="1" fill="#9FD39E" />
      <rect x="2" y="6" width="1" height="3" fill="#C67D3B" />
      <rect x="13" y="6" width="1" height="3" fill="#C67D3B" />
      <rect x="5" y="12" width="6" height="2" fill="#8B5A2B" />
    </svg>
  );
}

function generateBotReply(rawQuery: string): {
  text: string;
  actions?: BotAction[];
} {
  const { personal, links, experience, companyProjects, personalProjects, education } =
    PORTFOLIO_CONFIG;

  const intent = detectBotIntent(rawQuery);

  if (!intent) {
    if (!rawQuery.trim()) {
      return {
        text: `Ask me about ${personal.name}: his C#, ASP.NET and SQL Server skills, his ACN Healthcare projects, education or contact details.`,
      };
    }
    return {
      text: `I can tell you about his .NET and SQL Server skills, his work at ACN Healthcare, his projects (EPIC ID Hub, Azalea Payments & ERA, Onboarding, HR Portals, Online Book Store), his MCA and BCA education, or how to reach him. Pick a prompt below to get started.`,
      actions: [
        { label: 'Skills', type: 'scroll', target: 'skills' },
        { label: 'Projects', type: 'scroll', target: 'projects' },
        { label: 'Contact', type: 'scroll', target: 'contact' },
      ],
    };
  }

  switch (intent) {
    case 'contact':
      return {
        text: `He is based in ${personal.location}. You can reach him here:\n• Email: ${links.email}\n• Phone: ${links.phone}\n• LinkedIn: ${links.linkedin}`,
        actions: [
          { label: 'Copy Email', type: 'copy-email' },
          { label: 'Go to Contact Form', type: 'scroll', target: 'contact' },
        ],
      };

    case 'resume':
      return {
        text: `You can download his original CV PDF directly below.`,
        actions: [{ label: 'Download CV (PDF)', type: 'resume' }],
      };

    case 'education': {
      const mca = education[0];
      const bca = education[1];
      return {
        text: `His education:\n• ${mca.degree} (${mca.specialization}) at ${mca.institution} (${mca.period})\n• ${bca.degree} at ${bca.institution} (${bca.period}, ${bca.score})`,
        actions: [{ label: 'View Education Section', type: 'scroll', target: 'education' }],
      };
    }

    case 'personalProject': {
      const book = personalProjects[0];
      return {
        text: `His personal full-stack project is "${book.title}", built with ${book.technologies.join(', ')}. It covers registration with password hashing, category browsing, a shopping cart, checkout and addresses, order management, admin book controls and Open Library API integration.`,
        actions: [
          { label: 'View Personal Project', type: 'scroll', target: 'personal-projects' },
        ],
      };
    }

    case 'projects': {
      const titles = companyProjects
        .map((p) => `• ${p.title} (${p.focusAreas.join(', ')})`)
        .join('\n');
      return {
        text: `At ${personal.company}, he has worked on these applications:\n${titles}\n\nHis work centers on ASP.NET, REST APIs, SQL Server stored procedures, T-SQL JSON responses, RBAC and query optimization.`,
        actions: [{ label: 'Explore All Projects', type: 'scroll', target: 'projects' }],
      };
    }

    case 'experience': {
      const current = experience[0];
      const intern = experience[1];
      return {
        text: `Harshith has a little over a year of experience:\n• ${current.role} at ${current.company} (${current.period}): C#, ASP.NET, REST APIs, SQL Server stored procedures, JSON T-SQL output and query tuning for healthcare RCM and internal websites.\n• ${intern.role} at ${intern.company} (${intern.period}): built a Stock Market Prediction model using machine learning.`,
        actions: [{ label: 'View Experience Timeline', type: 'scroll', target: 'experience' }],
      };
    }

    case 'skills':
      return {
        text: `His core technical skills:\n• .NET & Backend: C#, .NET, .NET Core, ASP.NET, ASP.NET Core, ASP.NET Web API, Entity Framework Core, ADO.NET, REST APIs, Dependency Injection, Async/Await\n• Databases & Tuning: Microsoft SQL Server, T-SQL, Stored Procedures, Functions, Triggers, Views, CTEs, Indexing, Execution Plan Analysis, MySQL\n• Security & Front End: JWT, RBAC, HTML5, CSS3, JavaScript, Bootstrap, Postman, Swagger/OpenAPI`,
        actions: [{ label: 'Browse Technical Skills', type: 'scroll', target: 'skills' }],
      };

    case 'intro':
      return {
        text: `He's a software engineer at ACN Healthcare in Bengaluru, working mostly with C#, ASP.NET and SQL Server, and studying for his MCA on the side.`,
        actions: [
          { label: 'About Section', type: 'scroll', target: 'about' },
          { label: 'View Projects', type: 'scroll', target: 'projects' },
        ],
      };
  }
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'bot',
  text: "Hi, I'm Harshith's assistant. Ask me about his skills, projects, education or how to reach him.",
  actions: [
    { label: 'Explore Projects', type: 'scroll', target: 'projects' },
    { label: 'Download CV', type: 'resume' },
  ],
};

export function KnowMeBot({
  open,
  onOpenChange,
  onDownloadResume,
}: KnowMeBotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState(false);

  const scrollEndRef = useRef<HTMLDivElement>(null);
  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    if (replyTimerRef.current !== null) {
      clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }
    if (copyTimerRef.current !== null) {
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, open]);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    if (replyTimerRef.current !== null) {
      clearTimeout(replyTimerRef.current);
    }

    replyTimerRef.current = setTimeout(() => {
      replyTimerRef.current = null;
      const reply = generateBotReply(trimmed);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: reply.text,
        actions: reply.actions,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 420);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuery(input);
  };

  const handleBotAction = async (action: BotAction) => {
    if (action.type === 'scroll' && action.target) {
      const el = document.getElementById(action.target);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (action.type === 'resume') {
      onDownloadResume();
    } else if (action.type === 'copy-email') {
      try {
        if (!navigator.clipboard?.writeText) {
          throw new Error('Clipboard unavailable');
        }
        await navigator.clipboard.writeText(PORTFOLIO_CONFIG.links.email);
        setCopiedNotice(true);
        if (copyTimerRef.current !== null) {
          clearTimeout(copyTimerRef.current);
        }
        copyTimerRef.current = setTimeout(() => {
          copyTimerRef.current = null;
          setCopiedNotice(false);
        }, 2000);
      } catch {
        setCopiedNotice(false);
        window.location.href = `mailto:${PORTFOLIO_CONFIG.links.email}`;
      }
    }
  };

  const handleReset = () => {
    clearTimers();
    setMessages([INITIAL_MESSAGE]);
    setInput('');
    setIsTyping(false);
    setCopiedNotice(false);
  };

  return (
    <div className="no-print fixed bottom-3 right-3 z-50 flex flex-col items-end sm:bottom-5 sm:right-5">
      <AnimatePresence mode="wait">
        {open ? (
          <motion.div
            key="bot-drawer"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Harshith's assistant"
            className="flex h-[min(560px,calc(100dvh-5.5rem))] min-h-[300px] w-[calc(100vw-1.5rem)] max-w-[400px] flex-col overflow-hidden rounded-2xl border-2 border-[#5C3A21]/30 bg-[#FAF7F2] shadow-[0_24px_50px_-14px_rgba(48,30,18,0.35)] sm:h-[min(560px,calc(100dvh-6.25rem))] dark:border-[#D99B52]/35 dark:bg-[#1B1410]"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-[#5C3A21]/15 bg-[#EFE6D8] px-3.5 py-2.5 sm:px-4 dark:border-[#D99B52]/20 dark:bg-[#261C16]">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#8B5A2B]/30 bg-[#FFFDF9] sm:h-9 sm:w-9 dark:border-[#D99B52]/30 dark:bg-[#16100C]">
                  <PixelBotAvatar size="sm" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-display text-xs font-bold text-[#3B271E] dark:text-[#FAF4EC]">
                      Harshith&apos;s assistant
                    </span>
                    <span className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                  </div>
                  <p className="font-mono text-[10px] text-[#7A5B47] dark:text-[#CBB7A3]">
                    Skills, projects &amp; CV guide
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset conversation"
                  title="Reset chat"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-[#6E4F3A] transition-colors hover:bg-[#5C3A21]/10 dark:text-[#CBB7A3] dark:hover:bg-white/10"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  aria-label="Close assistant"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-[#6E4F3A] transition-colors hover:bg-[#5C3A21]/10 dark:text-[#CBB7A3] dark:hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages Thread */}
            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-3.5 py-3.5 text-sm sm:px-4">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[90%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      msg.sender === 'user'
                        ? 'rounded-br-sm bg-[#5C3A21] text-[#FAF7F2] dark:bg-[#C67D3B] dark:text-[#16100C] dark:font-medium'
                        : 'rounded-bl-sm border border-[#6E4F3A]/18 bg-[#FFFDF9] text-[#241914] shadow-xs dark:border-[#D99B52]/20 dark:bg-[#251B15] dark:text-[#F5EFE6]'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {msg.actions.map((act) => (
                        <button
                          key={act.label}
                          type="button"
                          onClick={() => handleBotAction(act)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#8B5A2B]/30 bg-[#F2EAE0] px-2.5 py-1 text-[11px] font-semibold text-[#5C3A21] transition-colors hover:bg-[#E7D8C5] dark:border-[#D99B52]/30 dark:bg-[#2E221A] dark:text-[#F2C58A] dark:hover:bg-[#3B2B21]"
                        >
                          {act.type === 'copy-email' ? (
                            <Copy className="h-3 w-3" />
                          ) : act.type === 'resume' ? (
                            <Download className="h-3 w-3" />
                          ) : (
                            <ArrowRight className="h-3 w-3" />
                          )}
                          <span>
                            {act.type === 'copy-email' && copiedNotice
                              ? 'Email Copied!'
                              : act.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}

              {isTyping && (
                <div className="flex w-fit items-center gap-1.5 rounded-2xl rounded-bl-sm border border-[#6E4F3A]/18 bg-[#FFFDF9] px-3.5 py-2.5 dark:border-[#D99B52]/20 dark:bg-[#251B15]">
                  <span className="h-2 w-2 animate-bounce bg-[#8B5A2B] dark:bg-[#D99B52]" />
                  <span className="h-2 w-2 animate-bounce bg-[#8B5A2B] [animation-delay:120ms] dark:bg-[#D99B52]" />
                  <span className="h-2 w-2 animate-bounce bg-[#8B5A2B] [animation-delay:240ms] dark:bg-[#D99B52]" />
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Compact Quick Suggested Chips */}
            <div className="flex shrink-0 flex-wrap gap-1.5 border-t border-[#5C3A21]/10 bg-[#F4ECE1]/80 px-3 py-2 dark:border-[#D99B52]/15 dark:bg-[#221913]">
              {SUGGESTED_PROMPTS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => sendQuery(item.query)}
                  className="rounded-lg border border-[#8B5A2B]/25 bg-[#FFFDF9] px-2.5 py-1 text-[11px] font-medium text-[#5C3A21] transition-colors hover:border-[#8B5A2B] hover:bg-[#EFE5D7] dark:border-[#D99B52]/25 dark:bg-[#17110D] dark:text-[#E8C9A0] dark:hover:bg-[#2D2119]"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex shrink-0 items-center gap-2 border-t border-[#5C3A21]/15 bg-[#FFFDF9] px-3 py-2.5 dark:border-[#D99B52]/20 dark:bg-[#17110D]"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, ACN projects, CGPA..."
                className="w-full bg-transparent text-xs text-[#241914] placeholder-[#8E7461] outline-none dark:text-[#FAF4EC] dark:placeholder-[#9A8471]"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send question"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#5C3A21] text-[#FAF7F2] transition-all hover:bg-[#7A4D2B] disabled:opacity-40 dark:bg-[#D99B52] dark:text-[#16100C] dark:hover:bg-[#E7B675]"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        ) : (
          /* Floating Pixel Bot Trigger Button (shown only when drawer is closed) */
          <motion.button
            key="bot-trigger"
            type="button"
            onClick={() => onOpenChange(true)}
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            aria-label="Open Harshith's assistant"
            className="ml-auto flex shrink-0 items-center gap-2 rounded-2xl border-2 border-[#5C3A21] bg-[#3B271E] px-3 py-2 text-[#FAF7F2] shadow-[4px_4px_0px_0px_rgba(139,90,43,0.45)] transition-colors hover:bg-[#4D3327] sm:gap-2.5 sm:px-3.5 sm:py-2.5 dark:border-[#D99B52] dark:bg-[#261B15] dark:text-[#FAF4EC]"
          >
            <motion.div
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <PixelBotAvatar size="sm" />
            </motion.div>
            <div className="text-left">
              <p className="flex items-center gap-1 font-pixel text-[10px] text-[#F2C58A]">
                <Sparkles className="h-3 w-3" />
                <span>ASK ABOUT ME</span>
              </p>
              <p className="hidden text-[11px] font-medium text-[#EFE6D8] sm:block">
                Harshith&apos;s assistant
              </p>
            </div>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

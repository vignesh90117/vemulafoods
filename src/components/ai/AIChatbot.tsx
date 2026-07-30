'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCourseContext } from '@/context/CourseContext';
import {
  Sparkles,
  Bot,
  Send,
  X,
  User,
  Lightbulb,
  Code2,
  BookOpen,
  HelpCircle,
  Minimize2,
  Maximize2,
  RefreshCw,
  Copy,
  Check,
  Globe,
  BrainCircuit,
  Compass,
  ArrowRight,
  ShieldCheck,
  UserCheck,
  LayoutDashboard,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  category?: string;
  navTarget?: string;
}

export default function AIChatbot() {
  const router = useRouter();
  const { role, setRole, currentStudent, currentInstructor, courses } = useCourseContext();

  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [inputQuery, setInputQuery] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: `Hello ${
        role === 'Instructor'
          ? currentInstructor?.name || 'Instructor'
          : currentStudent?.name || 'Student'
      }! 👋 I am **EduNexus AI Site Copilot**.\n\nI can **answer any question** AND **control the website for you**! Tell me where you want to go or what task you want to perform (e.g. *"Take me to Python Course"*, *"Open Instructor Upload Studio"*, *"Show Admin Revenue Reports"*).`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isThinking]);

  // Site Control Directives & Navigation Quick Actions
  const siteControlActions = [
    { label: '🚀 Go to Home', target: '/', roleReq: 'Guest' },
    { label: '📚 Open Course Catalog', target: '/courses', roleReq: 'Guest' },
    { label: '🐍 Open Python Course (C101)', target: '/courses/C101', roleReq: 'Guest' },
    { label: '🎓 Launch LMS Learning Workspace', target: '/learn/C101', roleReq: 'Student' },
    { label: '📊 View Student Dashboard', target: '/dashboard', roleReq: 'Student' },
    { label: '📹 Open Instructor Upload Studio', target: '/instructor', roleReq: 'Instructor' },
    { label: '🛠 Open Admin Control Panel', target: '/admin', roleReq: 'Admin' },
  ];

  const studentPrompts = [
    '🧭 Take me to Python Course detail page',
    '🎓 Launch LMS workspace for C101',
    '📊 Open my Student Dashboard & Certificates',
    '🐍 Explain Python OOP & Class inheritance',
  ];

  const instructorPrompts = [
    '📹 Open Instructor Hub to upload Video & PDF',
    '📝 Generate 3 multiple choice questions for Data Science',
    '🛠 Open Admin Control Panel & Revenue Reports',
    '💡 Write an assignment grading feedback template',
  ];

  const activePrompts = role === 'Instructor' ? instructorPrompts : studentPrompts;

  // AI Intent Parser for Site Navigation & Q&A
  const processAICommand = (prompt: string): { replyText: string; navTarget?: string; changeRole?: 'Student' | 'Instructor' | 'Admin' } => {
    const p = prompt.trim();
    const pLower = p.toLowerCase();

    // 1. Navigation Commands
    if (pLower.includes('home') || pLower.includes('landing')) {
      return {
        replyText: `🚀 **AI Site Copilot Execution:** Navigating to **Home Page**...`,
        navTarget: '/',
      };
    }

    if (pLower.includes('catalog') || pLower.includes('all courses') || pLower.includes('view courses') || pLower.includes('explore course')) {
      return {
        replyText: `📚 **AI Site Copilot Execution:** Opening **Course Catalog** with 4 active courses...`,
        navTarget: '/courses',
      };
    }

    if (pLower.includes('python course') || pLower.includes('c101') || (pLower.includes('python') && pLower.includes('detail'))) {
      return {
        replyText: `🐍 **AI Site Copilot Execution:** Opening **C101: Python Programming Masterclass** detail page...`,
        navTarget: '/courses/C101',
      };
    }

    if (pLower.includes('web dev course') || pLower.includes('c102') || pLower.includes('react course')) {
      return {
        replyText: `⚛️ **AI Site Copilot Execution:** Opening **C102: Full-Stack Web Development** detail page...`,
        navTarget: '/courses/C102',
      };
    }

    if (pLower.includes('aws course') || pLower.includes('c103') || pLower.includes('cloud course')) {
      return {
        replyText: `☁️ **AI Site Copilot Execution:** Opening **C103: AWS Certified Solutions Architect** detail page...`,
        navTarget: '/courses/C103',
      };
    }

    if (pLower.includes('data science course') || pLower.includes('c104') || pLower.includes('pandas course')) {
      return {
        replyText: `📊 **AI Site Copilot Execution:** Opening **C104: Data Science & Machine Learning** detail page...`,
        navTarget: '/courses/C104',
      };
    }

    if (pLower.includes('lms') || pLower.includes('learn') || pLower.includes('start learning') || pLower.includes('workspace')) {
      return {
        replyText: `🎓 **AI Site Copilot Execution:** Switching to **Student Persona** and launching **Course LMS Workspace**...`,
        navTarget: '/learn/C101',
        changeRole: 'Student',
      };
    }

    if (pLower.includes('dashboard') || pLower.includes('my profile') || pLower.includes('progress') || pLower.includes('certificate')) {
      return {
        replyText: `📊 **AI Site Copilot Execution:** Switching to **Student Persona** and opening **Student Dashboard**...`,
        navTarget: '/dashboard',
        changeRole: 'Student',
      };
    }

    if (pLower.includes('instructor') || pLower.includes('upload video') || pLower.includes('upload pdf') || pLower.includes('attendance') || pLower.includes('grade student')) {
      return {
        replyText: `👨‍🏫 **AI Site Copilot Execution:** Switching role to **Instructor Persona** and opening **Instructor Upload Studio**...`,
        navTarget: '/instructor',
        changeRole: 'Instructor',
      };
    }

    if (pLower.includes('admin') || pLower.includes('revenue') || pLower.includes('payment ledger') || pLower.includes('financial report') || pLower.includes('crud')) {
      return {
        replyText: `🛠 **AI Site Copilot Execution:** Switching role to **Admin Control Center** and launching Operations Dashboard...`,
        navTarget: '/admin',
        changeRole: 'Admin',
      };
    }

    // 2. Q&A and Knowledge Synthesis for all other general prompts
    if (pLower.includes('python') || pLower.includes('oop') || pLower.includes('class')) {
      return {
        replyText: `### 🐍 Python Object-Oriented Programming (OOP) Guide\n\nObject-Oriented Programming structures code into modular **Classes** and **Objects**.\n\n\`\`\`python\nclass Student:\n    def __init__(self, name, student_id):\n        self.name = name\n        self.student_id = student_id\n        self.courses = []\n\n    def enroll(self, course_name):\n        self.courses.append(course_name)\n        return f"{self.name} enrolled in {course_name}"\n\ns1 = Student("Vignesh", "STU-2026")\nprint(s1.enroll("Python Masterclass"))\n\`\`\`\n\n**Core Pillars:** Encapsulation, Inheritance, Polymorphism.`,
      };
    }

    if (pLower.includes('react') || pLower.includes('next') || pLower.includes('javascript') || pLower.includes('js') || pLower.includes('hook')) {
      return {
        replyText: `### ⚛️ Modern Web Development & React Architecture\n\nReact uses a **Virtual DOM** and reactive state hooks to update UI components seamlessly.\n\n\`\`\`javascript\nimport { useState, useEffect } from 'react';\n\nexport default function DataFetcher() {\n  const [data, setData] = useState([]);\n  useEffect(() => {\n    fetch('/api/courses').then(res => res.json()).then(setData);\n  }, []);\n  return <div>Loaded {data.length} courses</div>;\n}\n\`\`\``,
      };
    }

    if (pLower.includes('aws') || pLower.includes('cloud') || pLower.includes('s3') || pLower.includes('ec2') || pLower.includes('docker')) {
      return {
        replyText: `### ☁️ Cloud Architecture & Infrastructure\n\n1. **AWS EC2**: Elastic compute virtual servers.\n2. **AWS S3**: Scalable object storage for videos and PDFs.\n3. **Docker**: Portable containerization environment.`,
      };
    }

    if (pLower.includes('quantum') || pLower.includes('ai') || pLower.includes('machine learning') || pLower.includes('neural')) {
      return {
        replyText: `### 🤖 Quantum Computing & Artificial Intelligence\n\n- **Superposition**: Qubits exist simultaneously in state \`0\` and \`1\`.\n- **Neural Networks**: Deep Learning algorithms modeled after biological brain synapses.`,
      };
    }

    if (pLower.includes('math') || pLower.includes('complexity') || pLower.includes('big o') || pLower.includes('calculus')) {
      return {
        replyText: `### 📐 Mathematics & Algorithmic Complexity\n\n- $O(1)$: Constant Lookup\n- $O(\\log n)$: Binary Search\n- $O(n \\log n)$: MergeSort\n- $O(n^2)$: Nested loops`,
      };
    }

    // Universal Synthesizer
    const topicTitle = p.length > 45 ? `${p.slice(0, 43)}...` : p;
    return {
      replyText: `### 💡 Universal AI Response: "${topicTitle}"\n\nHere is the complete analysis and execution strategy:\n\n1. **Core Definition:** ${p} forms an essential part of modern technical and domain knowledge.\n2. **Key Application:** Solves core operational bottlenecks with clean, scalable logic.\n3. **Recommendation:** You can ask me to navigate to any part of the site to manage courses, students, or video material!`,
    };
  };

  const handleSendMessage = (textToSend?: string, directNav?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim() && !directNav) return;

    if (directNav) {
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now()}`,
          sender: 'user',
          text: `Navigate to ${directNav}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
        {
          id: `msg-${Date.now() + 1}`,
          sender: 'ai',
          text: `🚀 **AI Site Copilot Execution:** Directing you to **${directNav}**...`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setTimeout(() => {
        router.push(directNav);
      }, 500);
      return;
    }

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputQuery('');
    setIsThinking(true);

    setTimeout(() => {
      const result = processAICommand(query);
      const aiMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'ai',
        text: result.replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        navTarget: result.navTarget,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsThinking(false);

      if (result.changeRole) {
        setRole(result.changeRole);
      }

      if (result.navTarget) {
        setTimeout(() => {
          router.push(result.navTarget!);
        }, 700);
      }
    }, 700);
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-3 px-5 py-3.5 rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-500 text-white font-extrabold text-xs shadow-2xl shadow-indigo-600/40 hover:scale-105 transition-all duration-300 border border-indigo-400/40"
        >
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center animate-pulse">
            <Compass className="w-4 h-4 text-amber-300" />
          </div>
          <div className="text-left">
            <span className="block font-bold text-white leading-tight">Ask & Control AI Copilot</span>
            <span className="text-[10px] text-indigo-200 font-normal">
              Full Site Controller & Q&A
            </span>
          </div>
        </button>
      )}

      {/* AI Chat & Site Control Window */}
      {isOpen && (
        <div
          className={`glass-card border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden flex flex-col transition-all duration-300 w-[92vw] sm:w-[450px] ${
            isMinimized ? 'h-[70px]' : 'h-[620px]'
          }`}
        >
          {/* Header */}
          <div className="p-4 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center shadow-md">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-white text-sm">EduNexus AI Site Copilot</h3>
                  <span className="text-[9px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    Active Controller
                  </span>
                </div>
                <p className="text-[10px] text-slate-400">
                  Role: <span className="text-indigo-300 font-semibold">{role} Mode</span> • Can Navigate & Execute
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                title={isMinimized ? 'Maximize' : 'Minimize'}
              >
                {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Main Content */}
          {!isMinimized && (
            <>
              {/* Site Controller Navigation Shortcuts Bar */}
              <div className="p-2.5 bg-slate-950/90 border-b border-slate-800 flex items-center gap-1.5 overflow-x-auto text-[10px]">
                <span className="text-slate-500 font-bold uppercase shrink-0 pl-1">Site Control:</span>
                {siteControlActions.map((act, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(undefined, act.target)}
                    className="px-2.5 py-1 bg-slate-900 hover:bg-indigo-600/40 text-indigo-300 rounded-lg border border-slate-800 font-semibold shrink-0 transition-colors flex items-center gap-1"
                  >
                    <span>{act.label}</span>
                    <ArrowRight className="w-3 h-3 text-indigo-400" />
                  </button>
                ))}
              </div>

              {/* Message List */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs bg-slate-950/60">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col space-y-1 ${
                      msg.sender === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                      {msg.sender === 'user' ? (
                        <>
                          <span>You</span>
                          <User className="w-3 h-3 text-indigo-400" />
                        </>
                      ) : (
                        <>
                          <Compass className="w-3 h-3 text-amber-400" />
                          <span className="font-bold text-indigo-300">EduNexus AI Copilot</span>
                        </>
                      )}
                      <span>• {msg.timestamp}</span>
                    </div>

                    <div
                      className={`p-3.5 rounded-2xl max-w-[90%] leading-relaxed border relative group ${
                        msg.sender === 'user'
                          ? 'bg-indigo-600 text-white border-indigo-500 rounded-tr-none'
                          : 'bg-slate-900 text-slate-200 border-slate-800 rounded-tl-none'
                      }`}
                    >
                      <div className="whitespace-pre-wrap font-sans text-xs">
                        {msg.text}
                      </div>

                      {msg.navTarget && (
                        <div className="mt-2.5 pt-2 border-t border-slate-800 flex items-center justify-between text-[11px]">
                          <span className="text-emerald-400 font-bold">Target Route: {msg.navTarget}</span>
                          <button
                            onClick={() => router.push(msg.navTarget!)}
                            className="px-2 py-0.5 bg-indigo-600 text-white rounded text-[10px] font-bold hover:bg-indigo-500 transition-colors"
                          >
                            Go Now
                          </button>
                        </div>
                      )}

                      {msg.sender === 'ai' && (
                        <button
                          onClick={() => handleCopyText(msg.id, msg.text)}
                          className="absolute top-2 right-2 p-1 text-slate-400 hover:text-white bg-slate-950/60 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                          title="Copy response"
                        >
                          {copiedId === msg.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {isThinking && (
                  <div className="flex items-center gap-2 text-xs text-indigo-300 bg-indigo-500/10 p-3 rounded-2xl border border-indigo-500/20 w-fit animate-pulse">
                    <Bot className="w-4 h-4 text-indigo-400 animate-spin" />
                    <span>EduNexus AI Copilot executing command & parsing intent...</span>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Universal Prompt Chips */}
              <div className="px-3 py-2 bg-slate-900/90 border-t border-slate-800 flex gap-2 overflow-x-auto">
                {activePrompts.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(p)}
                    className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-indigo-600/30 text-[10px] text-slate-300 hover:text-indigo-300 border border-slate-700/80 shrink-0 transition-all font-medium"
                  >
                    {p}
                  </button>
                ))}
              </div>

              {/* Chat Input Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2"
              >
                <input
                  type="text"
                  placeholder="Ask any question OR command AI (e.g. 'Take me to Python Course')..."
                  value={inputQuery}
                  onChange={(e) => setInputQuery(e.target.value)}
                  className="flex-1 bg-slate-800 text-xs text-slate-100 placeholder-slate-500 px-3.5 py-2.5 rounded-xl border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  disabled={!inputQuery.trim()}
                  className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white shadow-md shadow-indigo-600/30 transition-all shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </div>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { 
  Code, 
  Cpu, 
  Gamepad2, 
  Layers, 
  Terminal, 
  ExternalLink, 
  Mail, 
  MapPin, 
  Phone, 
  ChevronDown, 
  Award,
  Brain,
  Rocket
} from 'lucide-react';

// --- Components ---

// 1. Interactive Background (Particle Network)
const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width, height;
    let particles = [];

    const init = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      particles = [];
      const particleCount = Math.floor((width * height) / 15000);
      
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 2 + 1,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#0f172a'; // Dark Slate background base
      ctx.fillRect(0, 0, width, height);
      
      ctx.fillStyle = 'rgba(56, 189, 248, 0.5)'; // Light Blue particles
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.1)'; // Connectivity lines

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off walls
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Connect particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', init);
    init();
    draw();

    return () => {
      window.removeEventListener('resize', init);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
};

// 2. Skill Tag
const SkillTag = ({ icon: Icon, name, level }) => (
  <div className="group relative flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-full hover:border-cyan-400 transition-all duration-300 hover:shadow-[0_0_15px_rgba(34,211,238,0.3)] backdrop-blur-sm cursor-default">
    <Icon size={16} className="text-cyan-400 group-hover:animate-pulse" />
    <span className="text-slate-200 text-sm font-medium">{name}</span>
    {/* Tooltip-ish level indicator */}
    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-cyan-300 whitespace-nowrap bg-slate-900 px-2 py-1 rounded border border-cyan-900">
      {level}
    </div>
  </div>
);

// 3. Project Card with "Media Placeholder"
const ProjectCard = ({ title, role, date, desc, tags, placeholderType }) => {
  return (
    <div className="group relative bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden hover:border-cyan-500/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] flex flex-col md:flex-row h-full">
      {/* Visual/Media Placeholder Section - THIS IS THE INTERACTIVE AREA FOR FUTURE IMAGES */}
      <div className="w-full md:w-2/5 bg-slate-950 relative overflow-hidden min-h-[200px] md:min-h-auto flex items-center justify-center border-b md:border-b-0 md:border-r border-slate-800 group-hover:border-cyan-500/30 transition-colors">
        
        {/* The Placeholder Content */}
        <div className="text-center p-6 transition-transform duration-500 group-hover:scale-105">
          <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-slate-900 border border-dashed border-slate-600 flex items-center justify-center group-hover:border-cyan-400 group-hover:animate-spin-slow">
             {placeholderType === 'game' ? <Gamepad2 className="text-slate-500 group-hover:text-cyan-400" /> : <Brain className="text-slate-500 group-hover:text-cyan-400" />}
          </div>
          <p className="text-xs text-slate-500 font-mono group-hover:text-cyan-400/80 transition-colors">
            [ 项目演示 / 成果展示 ]
          </p>
          <p className="text-[10px] text-slate-600 mt-1 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
            Click to expand preview
          </p>
        </div>

        {/* Overlay effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </div>

      {/* Content Section */}
      <div className="p-6 md:w-3/5 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">{title}</h3>
            <p className="text-sm text-slate-400 font-mono">{role} | {date}</p>
          </div>
        </div>
        
        <div className="mt-4 mb-6 flex-grow">
          <ul className="space-y-2">
            {desc.map((item, idx) => (
              <li key={idx} className="text-slate-300 text-sm flex items-start gap-2">
                <span className="text-cyan-500 mt-1">▹</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2 mt-auto">
          {tags.map((tag, idx) => (
            <span key={idx} className="text-xs font-medium px-2 py-1 rounded bg-cyan-950/30 text-cyan-300 border border-cyan-900/50">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---

const App = () => {
  const [activeTab, setActiveTab] = useState('all');

  // Resume Data
  const heroData = {
    name: "徐宏臻",
    title: "AI 算法工程师 & 游戏开发者",
    edu: "江南大学 · 人工智能",
    location: "求职意向: 上海",
    phone: "+86 13840798779",
    email: "3171151464@qq.com"
  };

  const skills = [
    { name: "C++", icon: Code, level: "熟练" },
    { name: "Python", icon: Terminal, level: "熟练" },
    { name: "Unity", icon: Gamepad2, level: "熟练" },
    { name: "MindSpore", icon: Brain, level: "熟悉" },
    { name: "AI Agents", icon: Cpu, level: "熟练" },
    { name: "Crew AI", icon: Layers, level: "掌握" },
    { name: "MySQL/Neo4j", icon: Layers, level: "熟悉" },
  ];

  const projects = [
    {
      title: "6D 姿态估计 (GDRNPP) 复现",
      role: "独立开发者",
      date: "2025.11 - 2025.12",
      type: "ai",
      placeholderType: "ai",
      desc: [
        "针对BOP 6D姿态估计比赛优秀算法GDRN进行深度复现。",
        "深入研究6D计算数学模型，解析网络结构与创新点。",
        "完成模型训练与测试，实现可视化预测与结果分析。",
      ],
      tags: ["Python", "Deep Learning", "Computer Vision", "GDRN"]
    },
    {
      title: "AI 工具推荐智能系统",
      role: "个人全栈",
      date: "2025.10 - 2025.12",
      type: "ai",
      placeholderType: "ai",
      desc: [
        "基于 CrewAI 与 Streamlit 构建的多Agent智能体系统。",
        "整合 Google, Bing, 夸克等多个搜索引擎接口。",
        "设计编写4个Agent的具体框架与提示词(Prompt Engineering)。",
      ],
      tags: ["CrewAI", "Streamlit", "LLM", "Multi-Agent"]
    },
    {
      title: "Unity 射击游戏开发",
      role: "项目队长 & 核心开发",
      date: "2024.10 - 2024.12",
      type: "game",
      placeholderType: "game",
      desc: [
        "俯视角多角色RPG射击游戏，负责C#核心框架编写与父子类继承设计。",
        "实现双人操作适配及手柄支持，优化游戏手感。",
        "统筹云平台协作，管理20+次代码合并与冲突解决。",
      ],
      tags: ["Unity3D", "C#", "Game Design", "Team Lead"]
    }
  ];

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(p => p.type === activeTab);

  return (
    <div className="min-h-screen text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      <ParticleBackground />

      {/* Navigation / Header */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tighter text-white flex items-center gap-2">
            <div className="w-3 h-3 bg-cyan-500 rounded-full animate-pulse" />
            XU<span className="text-slate-500">HONGZHEN</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            <a href="#about" className="hover:text-cyan-400 transition-colors">关于</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">项目成果</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">技能栈</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">联系方式</a>
          </div>
          <a 
            href="mailto:3171151464@qq.com"
            className="px-4 py-2 text-xs font-bold bg-cyan-500 text-slate-900 rounded hover:bg-cyan-400 transition-all shadow-[0_0_10px_rgba(6,182,212,0.5)]"
          >
            HIRE ME
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20" id="about">
        <div className="max-w-4xl mx-auto px-6 text-center z-10">
          <div className="inline-block px-3 py-1 mb-6 rounded-full border border-cyan-500/30 bg-cyan-950/20 text-cyan-400 text-xs font-mono tracking-wide animate-fade-in-up">
            OPEN TO WORK: AI ALGORITHM & SOFTWARE DEV
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight animate-fade-in-up delay-100">
            你好，我是 <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">{heroData.name}</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-400 mb-8 font-light max-w-2xl mx-auto animate-fade-in-up delay-200">
            {heroData.title}
          </p>

          <p className="text-slate-500 mb-10 max-w-xl mx-auto animate-fade-in-up delay-300">
            来自江南大学的人工智能专业本科生。热衷于探索 <span className="text-slate-300">深度学习算法</span> 与 <span className="text-slate-300">沉浸式游戏体验</span> 的边界。
            <br />
            拥有扎实的 C++/Python 功底与丰富的团队协作经验。
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center items-center animate-fade-in-up delay-500">
            <button 
              onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
              className="group px-8 py-3 bg-white text-slate-900 rounded-lg font-bold hover:bg-cyan-50 transition-colors flex items-center gap-2"
            >
              <Rocket size={18} className="group-hover:-translate-y-1 transition-transform" />
              查看作品
            </button>
            <a 
              href="#contact"
              className="px-8 py-3 border border-slate-700 text-slate-300 rounded-lg font-medium hover:border-cyan-500 hover:text-cyan-400 transition-all backdrop-blur-sm"
            >
              联系我
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-600">
          <ChevronDown size={24} />
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 bg-slate-900/40 border-y border-white/5 backdrop-blur-sm" id="skills">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-3">
            <Terminal className="text-cyan-500" />
            技术栈 & 能力
          </h2>
          
          <div className="flex flex-wrap gap-4">
            {skills.map((skill, index) => (
              <SkillTag key={index} {...skill} />
            ))}
          </div>

          <div className="mt-12 p-6 bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-2xl border border-white/5 flex items-start gap-4">
             <Award className="text-yellow-500 shrink-0 mt-1" />
             <div>
               <h4 className="text-lg font-bold text-white">荣誉奖项</h4>
               <p className="text-slate-400">2024.3 蓝桥杯算法软件赛 (C++)</p>
               <p className="text-sm text-slate-500 mt-2">
                 证明了扎实的算法基础与编程逻辑能力。
               </p>
             </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20" id="projects">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                <Layers className="text-cyan-500" />
                精选项目
              </h2>
              <p className="text-slate-500 text-sm">点击类别筛选展示</p>
            </div>
            
            <div className="flex p-1 bg-slate-900/80 rounded-lg border border-slate-800">
              {['all', 'ai', 'game'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                    activeTab === tab 
                      ? 'bg-slate-700 text-white shadow-sm' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab === 'all' ? '全部' : tab === 'ai' ? 'AI 算法' : '游戏开发'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <div key={index} className="h-full">
                <ProjectCard {...project} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-slate-950 border-t border-slate-800" id="contact">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-8">准备好开始下一个挑战了吗？</h2>
          <p className="text-slate-400 mb-12 max-w-2xl mx-auto">
            我随时准备加入充满活力的团队，无论是深耕算法还是构建虚拟世界。
            <br />目前在上海求职中。
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-2xl mx-auto">
             <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 flex flex-col items-center gap-3 hover:border-cyan-500/50 transition-colors group">
               <Phone className="text-cyan-500 group-hover:scale-110 transition-transform" />
               <p className="text-slate-300 text-sm">{heroData.phone}</p>
             </div>
             <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 flex flex-col items-center gap-3 hover:border-cyan-500/50 transition-colors group">
               <Mail className="text-cyan-500 group-hover:scale-110 transition-transform" />
               <p className="text-slate-300 text-sm">{heroData.email}</p>
             </div>
             <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 flex flex-col items-center gap-3 hover:border-cyan-500/50 transition-colors group">
               <MapPin className="text-cyan-500 group-hover:scale-110 transition-transform" />
               <p className="text-slate-300 text-sm">意向城市: 上海</p>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-600 text-sm border-t border-slate-900 bg-slate-950">
        <p>© 2026 Xu Hongzhen. Built with React & Tailwind.</p>
      </footer>
    </div>
  );
};

export default App;
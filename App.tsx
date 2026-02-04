
import React, { useState, useEffect } from 'react';
import { HERO_CONTENT, ABOUT_ME, SKILLS, PROJECTS, STRENGTHS, VISION } from './constants';
import { Skill, Project, Strength } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-bold text-blue-600 tracking-tight">AI App Creator</div>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            <a href="#about" className="hover:text-blue-500 transition-colors">About</a>
            <a href="#skills" className="hover:text-blue-500 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-blue-500 transition-colors">Projects</a>
            <a href="#strengths" className="hover:text-blue-500 transition-colors">Strengths</a>
          </div>
          <button className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl active:scale-95">
            협업 제안하기
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="absolute top-0 right-0 -z-10 w-1/3 h-1/3 bg-blue-200 blur-[120px] rounded-full opacity-30"></div>
        <div className="absolute bottom-0 left-0 -z-10 w-1/4 h-1/4 bg-purple-200 blur-[120px] rounded-full opacity-30"></div>
        
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-block px-4 py-1.5 mb-6 bg-blue-100 text-blue-700 rounded-full text-xs font-bold tracking-widest uppercase">
            Product Focused Developer
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight text-gray-900">
            {HERO_CONTENT.tagline}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            {HERO_CONTENT.description}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#projects" className="bg-gray-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-black transition-all shadow-xl">프로젝트 보기</a>
            <a href="#about" className="bg-white border-2 border-gray-200 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all">스토리 읽기</a>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl font-bold border-l-4 border-blue-600 pl-4">일상의 불편을 발견하고<br/><span className="text-blue-600">아이디어로 전환</span>합니다</h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                {ABOUT_ME.story}
              </p>
              <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 italic text-gray-600">
                "{ABOUT_ME.philosophy}"
              </div>
            </div>
            <div className="bg-gradient-to-tr from-blue-600 to-indigo-700 p-8 rounded-3xl shadow-2xl text-white transform md:rotate-2">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <i className="fa-solid fa-microchip mr-2"></i> AI as a Co-pilot
              </h3>
              <p className="opacity-90 leading-relaxed mb-6">
                {ABOUT_ME.aiStrategy}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                  <div className="text-2xl font-bold mb-1">Fast</div>
                  <div className="text-xs opacity-75 uppercase tracking-wide">Prototyping</div>
                </div>
                <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
                  <div className="text-2xl font-bold mb-1">Deep</div>
                  <div className="text-xs opacity-75 uppercase tracking-wide">Analysis</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Tools Section */}
      <section id="skills" className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Core Capabilities</h2>
            <p className="text-gray-500">단순한 기술 나열이 아닌, 구현 가능한 가치를 중심으로 한 역량입니다.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {SKILLS.map((skill: Skill) => (
              <div key={skill.id} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <i className={skill.icon}></i>
                </div>
                <h3 className="text-lg font-bold mb-3">{skill.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl font-bold mb-4">Practical Projects</h2>
              <p className="text-gray-500">현재 기획 및 구현 중인 문제해결 중심의 앱 실습 사례입니다.</p>
            </div>
            <div className="flex bg-gray-100 p-1 rounded-xl">
              {['all', '교육', '보험/금융', '생활/라이프'].map((cat) => (
                <button 
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === cat ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-800'}`}
                >
                  {cat === 'all' ? '전체' : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.filter(p => activeTab === 'all' || p.category === activeTab).map((project: Project) => (
              <div key={project.id} className="flex flex-col bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group">
                <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-900 p-8 flex flex-col justify-end">
                  <span className="text-blue-400 text-xs font-bold tracking-widest uppercase mb-2">{project.category}</span>
                  <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <div className="mb-6">
                    <div className="text-xs font-bold text-red-500 uppercase tracking-tighter mb-1">Problem</div>
                    <p className="text-gray-700 text-sm leading-relaxed">{project.problem}</p>
                  </div>
                  <div className="mb-6">
                    <div className="text-xs font-bold text-blue-500 uppercase tracking-tighter mb-1">Thinking</div>
                    <p className="text-gray-700 text-sm leading-relaxed">{project.thinking}</p>
                  </div>
                  <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
                    <div className="text-xs font-bold text-blue-700 uppercase tracking-tighter mb-1">Solution</div>
                    <p className="text-blue-800 text-sm leading-relaxed font-medium">{project.solution}</p>
                  </div>
                  <div className="mt-auto">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-tighter mb-3">Service Flow</div>
                    <div className="flex flex-wrap gap-2">
                      {project.flow.map((step, idx) => (
                        <div key={idx} className="flex items-center">
                          <span className="text-[10px] bg-gray-100 px-2 py-1 rounded text-gray-600 whitespace-nowrap">{step}</span>
                          {idx < project.flow.length - 1 && <i className="fa-solid fa-chevron-right text-[10px] mx-1 text-gray-300"></i>}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 p-8 bg-blue-600 rounded-3xl text-center text-white shadow-xl">
             <h4 className="text-xl font-bold mb-2">"현재 진행 중이며 확장 가능한 프로젝트"</h4>
             <p className="opacity-80 text-sm">교육 과정의 진행에 따라 실제 구현도를 높이고 실사용자의 피드백을 반영하여 완성해 나갈 예정입니다.</p>
          </div>
        </div>
      </section>

      {/* Strengths Section */}
      <section id="strengths" className="py-24 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Core Strengths</h2>
            <p className="text-gray-400">제가 추구하는 개발자로서의 강점과 태도입니다.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {STRENGTHS.map((strength: Strength) => (
              <div key={strength.id} className="text-center p-6 hover:bg-white/5 rounded-2xl transition-colors">
                <div className="w-16 h-16 bg-blue-600/20 text-blue-400 rounded-full flex items-center justify-center text-3xl mx-auto mb-6">
                  <i className={strength.icon}></i>
                </div>
                <h3 className="text-xl font-bold mb-4">{strength.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {strength.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-32 bg-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <div className="w-12 h-1 bg-blue-600 mx-auto mb-12"></div>
          <h2 className="text-3xl md:text-4xl font-bold mb-8">{VISION.title}</h2>
          <p className="text-xl text-gray-700 leading-relaxed mb-12">
            {VISION.message}
          </p>
          <div className="inline-flex flex-col items-center">
            <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Get in touch</div>
            <div className="flex space-x-6 text-2xl text-gray-400">
               <i className="fa-brands fa-github hover:text-black cursor-pointer transition-colors"></i>
               <i className="fa-brands fa-linkedin hover:text-blue-600 cursor-pointer transition-colors"></i>
               <i className="fa-solid fa-envelope hover:text-blue-400 cursor-pointer transition-colors"></i>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-gray-400 text-sm">
            © {new Date().getFullYear()} AI App Creator Portfolio. All Rights Reserved.
          </div>
          <div className="flex space-x-6 text-xs font-bold text-gray-400 uppercase">
             <span>AI 활용</span>
             <span>문제해결 중심</span>
             <span>사용자 경험 우선</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

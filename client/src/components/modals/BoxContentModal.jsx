import React, { useEffect, useRef } from 'react';
import { 
  X, 
  ExternalLink, 
  Mail, 
  Sparkles, 
  FolderGit2, 
  GraduationCap, 
  Briefcase, 
  Layers, 
  ArrowUpRight,
  Code2,
  Cpu,
  Globe
} from 'lucide-react';
import gsap from 'gsap';

export default function BoxContentModal({ section, isOpen, onClose }) {
  const modalRef = useRef(null);
  const backdropRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      const tl = gsap.timeline();
      tl.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.22, ease: 'power2.out' }
      ).fromTo(
        modalRef.current,
        { scale: 0.93, y: 20, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.38, ease: 'back.out(1.2)' },
        '-=0.12'
      );
    }
  }, [isOpen]);

  if (!isOpen || !section) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop blur */}
      <div
        ref={backdropRef}
        onClick={onClose}
        className="fixed inset-0 bg-claw-black/55 backdrop-blur-sm transition-opacity"
      />

      {/* Main Cardboard Dossier Folder */}
      <div
        ref={modalRef}
        className="relative w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl bg-[#CCA46E] border border-[#B58C54] shadow-2xl flex flex-col z-10"
        style={{
          boxShadow: '0 25px 60px -15px rgba(0,0,0,0.4), inset 0 1px 2px rgba(255,255,255,0.3)',
        }}
      >
        {/* Top Folder Header */}
        <div className="px-6 sm:px-10 pt-6 pb-4 flex items-center justify-between border-b border-[#B58C54]/40 flex-shrink-0">
          <div className="flex items-center gap-2 font-mono text-xs sm:text-sm text-[#5D3F14] font-bold tracking-wider">
            <span>{section.code}</span>
            <span>/</span>
            <span className="uppercase">{section.fullTitle}</span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal and lower box"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-claw-black hover:bg-claw-orange text-white text-xs sm:text-sm font-mono transition-colors cursor-pointer shadow-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-claw-orange" />
            <span>Close</span>
            <span className="opacity-60 text-[11px]">ESC</span>
          </button>
        </div>

        {/* Modal Scrollable Content Area */}
        <div className="px-6 sm:px-10 py-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Main Headline */}
          <div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-claw-black tracking-tight leading-tight">
              {section.id === 'home' ? (
                <>Hi, I'm <span className="text-claw-orange">Basil Thomas.</span></>
              ) : section.id === 'about' ? (
                <>About <span className="text-claw-orange">Basil Thomas.</span></>
              ) : section.id === 'projects' ? (
                <>Selected <span className="text-claw-orange">Projects & Works.</span></>
              ) : section.id === 'skills' ? (
                <>Technical <span className="text-claw-orange">Tool Kit.</span></>
              ) : section.id === 'experience' ? (
                <>Team & Client <span className="text-claw-orange">Contributions.</span></>
              ) : section.id === 'currently-building' ? (
                <>Currently <span className="text-claw-orange">Building.</span></>
              ) : section.id === 'research' ? (
                <>Research & <span className="text-claw-orange">Innovation.</span></>
              ) : (
                <>Get in <span className="text-claw-orange">Touch.</span></>
              )}
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#463116] font-medium leading-relaxed">
              {section.summary}
            </p>
          </div>

          {/* ================= SECTION-SPECIFIC VIEWS ================= */}

          {/* 1. HOME */}
          {section.id === 'home' && (
            <div className="space-y-4">
              <div className="p-5 rounded-xl bg-[#FAF6EE] border border-[#E5DAC8] shadow-xs">
                <span className="font-mono text-xs text-claw-steel uppercase block mb-1">Professional Positioning</span>
                <p className="font-display font-bold text-xl sm:text-2xl text-claw-black">{section.details.role}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {section.details.interests.map((item, i) => (
                    <span key={i} className="px-3 py-1 rounded-full text-xs sm:text-sm font-mono bg-white text-claw-black border border-[#E5DAC8]">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {section.details.education.map((edu, i) => (
                  <div key={i} className="p-4 rounded-xl bg-[#FAF6EE] border border-[#E5DAC8]">
                    <span className="font-mono text-xs text-claw-orange font-bold uppercase block">Education</span>
                    <p className="font-display font-bold text-sm sm:text-base text-claw-black mt-1">{edu.degree}</p>
                    <p className="text-xs sm:text-sm font-mono text-claw-steel mt-1">{edu.institution}</p>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-[#FAF6EE]/80 border border-[#E5DAC8] text-xs sm:text-sm font-mono text-claw-steel flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-claw-orange flex-shrink-0" />
                <span>{section.details.navigationGuide}</span>
              </div>
            </div>
          )}

          {/* 2. ABOUT */}
          {section.id === 'about' && (
            <div className="space-y-4">
              <div className="p-5 rounded-xl bg-[#FAF6EE] border border-[#E5DAC8] text-sm sm:text-base text-claw-darkCharcoal leading-relaxed">
                {section.details.bio}
              </div>

              <div className="p-5 rounded-xl bg-[#FAF6EE] border border-[#E5DAC8]">
                <span className="font-mono text-xs sm:text-sm font-bold text-claw-orange uppercase block mb-2.5">Areas of Interest</span>
                <div className="flex flex-wrap gap-2">
                  {section.details.interests.map((item, i) => (
                    <span key={i} className="px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-mono bg-white text-claw-black border border-[#E5DAC8]">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {section.details.educationList.map((edu, i) => (
                  <div key={i} className="p-4 rounded-xl bg-[#FAF6EE] border border-[#E5DAC8]">
                    <div className="flex items-center gap-1.5 text-claw-orange text-xs font-mono font-bold uppercase mb-1">
                      <GraduationCap className="w-4 h-4" />
                      <span>Formal Academic Degree</span>
                    </div>
                    <p className="font-display font-bold text-sm sm:text-base text-claw-black">{edu.degree}</p>
                    <p className="text-xs sm:text-sm font-mono text-claw-steel mt-1">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. SKILLS */}
          {section.id === 'skills' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {section.details.skillGroups.map((group, idx) => (
                <div key={idx} className="p-4 sm:p-5 rounded-xl bg-[#FAF6EE] border border-[#E5DAC8]">
                  <h4 className="font-mono text-xs sm:text-sm font-bold text-claw-black mb-2.5 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-claw-orange" />
                    {group.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item, itemIdx) => (
                      <span
                        key={itemIdx}
                        className="px-2.5 py-1 rounded text-xs sm:text-sm font-mono bg-white text-claw-black border border-[#E5DAC8]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 4. PROJECTS */}
          {section.id === 'projects' && (
            <div className="space-y-4">
              {section.details.projectsList.map((proj, idx) => (
                <div key={idx} className="p-5 rounded-xl bg-[#FAF6EE] border border-[#E5DAC8] space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-display font-bold text-lg sm:text-xl text-claw-black">{proj.name}</h4>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-claw-orange/15 text-claw-orange font-semibold">
                          {proj.context}
                        </span>
                      </div>
                    </div>
                    {proj.links && proj.links.length > 0 && (
                      <div className="flex items-center gap-1.5">
                        {proj.links.map((link, lIdx) => (
                          <a
                            key={lIdx}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-claw-black hover:bg-claw-orange text-white text-xs font-mono transition-colors"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  <p className="text-sm sm:text-base text-claw-darkCharcoal leading-relaxed">
                    {proj.description}
                  </p>

                  <div className="p-3 rounded-lg bg-white/80 border border-[#E5DAC8]/80 text-xs sm:text-sm text-claw-darkCharcoal leading-relaxed">
                    <strong className="text-claw-orange font-mono">My Contribution:</strong> {proj.contribution}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.tech.map((t, ti) => (
                      <span key={ti} className="px-2.5 py-1 rounded text-xs font-mono bg-claw-black text-white">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 5. EXPERIENCE */}
          {section.id === 'experience' && (
            <div className="space-y-4">
              <div className="p-5 rounded-xl bg-[#FAF6EE] border border-[#E5DAC8]">
                <div className="flex items-center gap-2 text-claw-orange font-mono text-xs sm:text-sm font-bold uppercase mb-1.5">
                  <Briefcase className="w-4 h-4" />
                  <span>Freelancing Team Collaboration</span>
                </div>
                <h4 className="font-display font-bold text-lg sm:text-xl text-claw-black">{section.details.team}</h4>
                <p className="text-sm sm:text-base text-claw-steel mt-1.5">{section.details.roleDescription}</p>
              </div>

              <h4 className="font-mono text-xs sm:text-sm font-bold text-claw-black uppercase tracking-wider">
                Client Project Contributions
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {section.details.clientContributions.map((contrib, idx) => (
                  <div key={idx} className="p-4 sm:p-5 rounded-xl bg-[#FAF6EE] border border-[#E5DAC8]">
                    <span className="font-mono text-sm sm:text-base font-bold text-claw-black flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-claw-orange" />
                      {contrib.name}
                    </span>
                    <p className="text-sm text-claw-darkCharcoal mt-2 leading-relaxed">
                      {contrib.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. CURRENTLY BUILDING */}
          {section.id === 'currently-building' && (
            <div className="space-y-4">
              {section.details.activeWork.map((item, idx) => (
                <div key={idx} className="p-5 rounded-xl bg-[#FAF6EE] border border-[#E5DAC8] space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display font-bold text-lg sm:text-xl text-claw-black">{item.title}</h4>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-claw-orange text-white font-semibold">
                      {item.status}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-claw-darkCharcoal leading-relaxed">
                    {item.description}
                  </p>

                  {item.highlights && (
                    <p className="text-xs sm:text-sm font-mono text-claw-steel bg-white/70 p-3 rounded-lg border border-[#E5DAC8]">
                      ⚡ {item.highlights}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {item.stack.map((s, si) => (
                      <span key={si} className="px-2.5 py-1 rounded text-xs font-mono bg-claw-black text-white">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 7. RESEARCH */}
          {section.id === 'research' && (
            <div className="space-y-4">
              {section.details.topics.map((item, idx) => (
                <div key={idx} className="p-5 rounded-xl bg-[#FAF6EE] border border-[#E5DAC8]">
                  <span className="font-mono text-xs text-claw-orange font-bold uppercase block mb-1">
                    {item.domain}
                  </span>
                  <h4 className="font-display font-bold text-base sm:text-lg text-claw-black">{item.title}</h4>
                  <p className="text-sm sm:text-base text-claw-darkCharcoal mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* 8. CONTACT */}
          {section.id === 'contact' && (
            <div className="space-y-4">
              <div className="p-5 rounded-xl bg-[#FAF6EE] border border-[#E5DAC8]">
                <h4 className="font-display font-bold text-lg sm:text-xl text-claw-black">{section.details.name}</h4>
                <p className="text-sm text-claw-steel font-mono mt-0.5">{section.details.title}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {section.details.links.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-4 sm:p-5 rounded-xl bg-[#FAF6EE] hover:bg-white border border-[#E5DAC8] transition-all group"
                  >
                    <div>
                      <span className="font-mono text-xs text-claw-steel uppercase block">{link.platform}</span>
                      <span className="font-mono text-sm sm:text-base font-bold text-claw-black group-hover:text-claw-orange transition-colors">
                        {link.handle}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-claw-steel group-hover:text-claw-orange transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Bottom Return Bar */}
        <div className="px-6 sm:px-10 py-3.5 bg-[#BD925A] border-t border-[#A87E46] flex items-center justify-between text-xs sm:text-sm font-mono text-[#3E290E]">
          <span>MODULE: {section.code}</span>
          <button
            onClick={onClose}
            className="font-bold underline hover:text-white transition-colors cursor-pointer"
          >
            RETURN CARGO TO GANTRY ↑
          </button>
        </div>

      </div>
    </div>
  );
}

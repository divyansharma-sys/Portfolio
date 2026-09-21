import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Code2,
  Terminal,
  Database,
  Layers,
  Copy,
  Check,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  ExternalLink,
  FileDown,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden scroll-mt-24"
    >
      {/* Subtle background ambient mesh */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[450px] bg-gradient-to-tr from-cyan-950/25 via-blue-900/15 to-transparent rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-950/20 rounded-full blur-3xl opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:28px_28px] opacity-25" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Strong Positioning & Typography */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col text-left"
          >
            {/* Editorial Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/80 w-fit mb-6 shadow-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
              </span>
              <span className="text-xs font-mono tracking-wider text-slate-300 uppercase">
                {PERSONAL_INFO.subTagline}
              </span>
            </div>

            {/* Main Heading Hierarchy */}
            <div className="space-y-1 mb-6">
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-cyan-400 font-semibold">
                Hi, I'm
              </p>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.05]">
                DIVYANSH <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400">SHARMA</span>
              </h1>
              <div className="flex items-center gap-3 pt-1">
                <span className="h-[2px] w-8 bg-cyan-400"></span>
                <h2 className="font-mono text-base sm:text-xl font-bold tracking-widest text-slate-300 uppercase">
                  FULL STACK DEVELOPER
                </h2>
              </div>
            </div>

            {/* Strong Positioning Statement */}
            <div className="mb-6 p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 backdrop-blur-sm">
              <p className="text-lg sm:text-xl text-slate-200 font-medium leading-relaxed">
                Building thoughtful web experiences with{' '}
                <span className="text-cyan-300 font-semibold">Python</span>,{' '}
                <span className="text-emerald-300 font-semibold">Django</span>,{' '}
                <span className="text-indigo-300 font-semibold">DRF</span> &{' '}
                <span className="text-sky-300 font-semibold">React</span>.
              </p>
            </div>

            {/* Short Introduction Paragraph */}
            <p className="text-base text-slate-300 leading-relaxed max-w-2xl mb-8">
              {PERSONAL_INFO.bio}
            </p>

            {/* CTAs & Actions */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <a
                href="#projects"
                id="hero-explore-projects-cta"
                className="group flex items-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm tracking-wide shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 transition-all cursor-pointer"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                id="hero-contact-cta"
                className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-sm border border-slate-700/90 transition-all"
              >
                <span>Get in Touch</span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                id="hero-resume-download-cta"
                className="flex items-center gap-2 px-4 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-300 hover:text-cyan-200 font-semibold text-sm border border-cyan-500/30 hover:border-cyan-500/50 transition-all cursor-pointer"
                title="View and Download Resume / CV"
              >
                <FileDown className="w-4 h-4 text-cyan-400" />
                <span>Resume / CV</span>
              </button>

              <button
                onClick={copyEmail}
                id="hero-copy-email-btn"
                className="flex items-center gap-2 px-4 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800/80 text-slate-300 hover:text-white text-xs font-mono border border-slate-800 transition-all cursor-pointer"
                title="Copy email to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-400" />
                    <span>{PERSONAL_INFO.email}</span>
                  </>
                )}
              </button>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-linkedin-cta"
                className="flex items-center gap-2 px-4 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white text-xs font-mono border border-slate-700/80 transition-all cursor-pointer group"
                title="Open Divyansh's LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4 text-[#0a66c2] group-hover:scale-110 transition-transform" />
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-slate-300" />
              </a>
            </div>

            {/* Quick Tech Badges */}
            <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-slate-400 mr-2">Core Stack:</span>
              {[
                { name: 'Python', color: 'text-amber-300 border-amber-500/30 bg-amber-950/20' },
                { name: 'Django & DRF', color: 'text-emerald-300 border-emerald-500/30 bg-emerald-950/20' },
                { name: 'React.js', color: 'text-cyan-300 border-cyan-500/30 bg-cyan-950/20' },
                { name: 'JavaScript ES6+', color: 'text-yellow-300 border-yellow-500/30 bg-yellow-950/20' },
                { name: 'REST APIs', color: 'text-sky-300 border-sky-500/30 bg-sky-950/20' },
                { name: 'PostgreSQL', color: 'text-blue-300 border-blue-500/30 bg-blue-950/20' },
              ].map((tech) => (
                <span
                  key={tech.name}
                  className={`text-xs px-2.5 py-1 rounded-md border font-mono ${tech.color}`}
                >
                  {tech.name}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Architectural Hero Portrait Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end relative"
          >
            <div className="relative w-full max-w-md">
              {/* Decorative background glow that complements his photo's warm light */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-amber-500/20 via-cyan-500/20 to-indigo-500/20 rounded-3xl blur-xl opacity-60" />

              {/* Main Portrait Glass Composition Card */}
              <div className="relative rounded-2xl bg-gradient-to-b from-slate-900/90 to-[#0c121e] border border-slate-700/80 p-3 shadow-2xl overflow-hidden backdrop-blur-md">
                {/* Header bar inside frame */}
                <div className="flex items-center justify-between px-3 py-2 border-b border-slate-800/80 mb-3 text-xs font-mono text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
                    <span className="ml-2 text-slate-300 text-[11px]">divyansh.portrait</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-[10px]">
                      BCA (2023-2026)
                    </span>
                  </div>
                </div>

                {/* Fixed Portrait Container without modification options */}
                <div
                  className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-slate-950 border border-slate-800 transition-all duration-300 group"
                >
                  <img
                    src="./profile.jpg"
                    alt="Divyansh Sharma — Full Stack Developer"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ objectPosition: 'center 70%' }}
                  />

                  {/* Subtle dark vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f17] via-transparent to-transparent opacity-65 pointer-events-none" />

                  {/* Floating Badge 1: Backend Architecture */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-700/80 backdrop-blur-md flex items-center gap-1.5 shadow-lg pointer-events-none">
                    <Database className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-[10px] font-mono text-slate-200">Django & DRF</span>
                  </div>

                  {/* Floating Badge 2: Quick Status Bar */}
                  <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-slate-950/85 border border-slate-800/90 backdrop-blur-md flex items-center justify-between shadow-lg">
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-white">Divyansh Sharma</span>
                      <span className="text-[10px] font-mono text-cyan-400">Full Stack Engineer</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Available
                    </span>
                  </div>
                </div>

                {/* Footer specs inside card */}
                <div className="mt-3 pt-2 px-1 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Ready for Production
                  </span>
                  <span>REST · DRF · React</span>
                </div>
              </div>

              {/* Floating Accents */}
              <div className="absolute -bottom-4 -right-4 p-3 rounded-xl bg-slate-900/90 border border-slate-700/90 shadow-xl backdrop-blur-md hidden sm:flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Code2 className="w-4 h-4" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Specialization</span>
                  <span className="text-xs font-semibold text-slate-100">REST APIs & Full Stack</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

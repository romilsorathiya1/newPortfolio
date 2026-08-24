'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ToolsIoProject() {
    const [theme, setTheme] = useState('dark');
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') || 'dark';
        setTheme(savedTheme);
        document.documentElement.setAttribute('data-theme', savedTheme);

        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    };

    const toolsList = [
        { name: 'Image Generation', icon: '🎨', desc: 'Generate unique images from text descriptions using AI.' },
        { name: 'Image BG Remover', icon: '🖼️', desc: 'Instantly remove backgrounds from images with precision.' },
        { name: 'Resume Builder', icon: '📝', desc: 'Create professional resumes with AI-assisted content suggestions.' },
        { name: 'Resume Analyzer', icon: '🔍', desc: 'Get detailed feedback and scoring for your resume.' },
        { name: 'Chatbot', icon: '💬', desc: 'Interactive AI assistant for general conversational queries.' },
        { name: 'Codexa (Coding Bot)', icon: '💻', desc: 'Specialized AI assistant for helping with programming tasks.' },
        { name: 'QR Code Generator', icon: '📱', desc: 'Generate custom QR codes for various types of data.' },
        { name: 'Answer Book', icon: '📚', desc: 'Ask questions one-by-one and get answers. Supports PDF download of the Q&A session.' }
    ];

    return (
        <>
            <div className="bg-pattern">
                <div className="bg-gradient-1"></div>
                <div className="bg-gradient-2"></div>
                <div className="bg-gradient-3"></div>
            </div>

            <nav className={`navbar project-navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="container">
                    <Link href="/" className="nav-logo">Romil</Link>
                    <div className="nav-actions" style={{ marginLeft: 'auto' }}>
                        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
                            {theme === 'light' ? (
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                                </svg>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="5"></circle>
                                    <line x1="12" y1="1" x2="12" y2="3"></line>
                                    <line x1="12" y1="21" x2="12" y2="23"></line>
                                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                                    <line x1="1" y1="12" x2="3" y2="12"></line>
                                    <line x1="21" y1="12" x2="23" y2="12"></line>
                                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                                </svg>
                            )}
                        </button>
                        <Link href="/#projects" className="btn btn-secondary" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>
                            Back to Home
                        </Link>
                    </div>
                </div>
            </nav>

            <main className="section" style={{ paddingTop: '120px', minHeight: '100vh' }}>
                <div className="container">
                    <div className="project-header" style={{ marginBottom: '60px', textAlign: 'center' }}>
                        <span className="section-badge">Final Year Project</span>
                        <h1 className="section-title" style={{ marginTop: '20px' }}>
                            Tools <span className="gradient-text">.io</span>
                        </h1>
                        <p className="section-description">
                            A comprehensive AI-powered tools library featuring 8 powerful utilities in one platform.
                        </p>
                    </div>

                    <div className="project-main-card">
                        {/* Video Section */}
                        <div style={{
                            position: 'relative',
                            paddingBottom: '56.25%', /* 16:9 Aspect Ratio */
                            height: 0,
                            overflow: 'hidden',
                            borderRadius: '16px',
                            marginBottom: '40px',
                            border: '1px solid var(--border)',
                            boxShadow: 'var(--shadow-card)'
                        }}>
                            <iframe
                                src="https://www.youtube.com/embed/pDoAOsPbcjI?si=Qu-pMn-WQDYAJBOx"
                                title="Tools.io Project Video"
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    border: 0
                                }}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            ></iframe>
                        </div>

                        <div className="project-details-grid" style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                            gap: '40px'
                        }}>
                            <div className="project-info">
                                <h2 style={{ fontSize: '1.8rem', marginBottom: '20px', color: 'var(--text-primary)' }}>Project Overview</h2>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: '1.7' }}>
                                    Tools.io is my final year project, a robust AI tool library designed to provide users with a suite of utility tools powered by artificial intelligence. From generating images to analyzing resumes, it serves as a one-stop solution for various productivity needs.
                                </p>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', lineHeight: '1.7' }}>
                                    The platform features history tracking for each tool, allowing users to revisit their past generations and interactions. It also includes an admin panel for management and secure authentication via Google.
                                </p>

                                <h3 style={{ fontSize: '1.4rem', marginBottom: '20px', color: 'var(--text-primary)' }}>AI Tools Suite (8 Tools)</h3>
                                <div className="ai-tools-grid">
                                    {toolsList.map((tool, i) => (
                                        <div key={i} className="ai-tool-card">
                                            <span style={{ fontSize: '1.5rem', lineHeight: 1 }}>{tool.icon}</span>
                                            <div>
                                                <h4 style={{ color: 'var(--text-primary)', marginBottom: '4px', fontWeight: '600' }}>{tool.name}</h4>
                                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{tool.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="project-meta">
                                <div style={{ padding: '30px', background: 'var(--bg-elevated)', borderRadius: '16px', border: '1px solid var(--border)' }}>
                                    <h3 style={{ fontSize: '1.2rem', marginBottom: '20px', color: 'var(--text-primary)' }}>Tech Stack</h3>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '30px' }}>
                                        {[
                                            'Next.js', 'MongoDB', 'Gemini API',
                                            'Hugging Face API', 'Google Auth',
                                            'Remove.bg API', 'Cloudinary'
                                        ].map((tech) => (
                                            <span key={tech} style={{
                                                padding: '6px 14px',
                                                borderRadius: '100px',
                                                background: 'rgba(139, 92, 246, 0.1)',
                                                color: 'var(--primary-light)',
                                                fontSize: '0.9rem',
                                                fontWeight: '500',
                                                border: '1px solid rgba(139, 92, 246, 0.2)'
                                            }}>
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <h3 style={{ fontSize: '1.2rem', marginBottom: '20px', color: 'var(--text-primary)' }}>Key Features</h3>
                                    <ul style={{ listStyle: 'none', color: 'var(--text-secondary)', gap: '10px', display: 'flex', flexDirection: 'column', marginBottom: '30px' }}>
                                        {[
                                            'User History Management',
                                            'Admin Panel',
                                            'Secure Authentication',
                                            'PDF Download (Answer Book)',
                                            'Responsive Design'
                                        ].map((feature, i) => (
                                            <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    <h3 style={{ fontSize: '1.2rem', marginBottom: '20px', color: 'var(--text-primary)' }}>Links</h3>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                        <a
                                            href="https://github.com/romilsorathiya1/tools.io"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-secondary"
                                            style={{ width: '100%', justifyContent: 'center' }}
                                        >
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                                            GitHub Repository
                                        </a>

                                        <a
                                            href="https://romilstools-io.vercel.app/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-primary"
                                            style={{ width: '100%', justifyContent: 'center' }}
                                        >
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3m-2 16H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7h-2v7z" /></svg>
                                            View Live Demo
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="project-navigation" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '40px' }}>
                        <Link href="/projects/essence-clean" className="btn btn-secondary">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
                                <line x1="19" y1="12" x2="5" y2="12"></line>
                                <polyline points="12 19 5 12 12 5"></polyline>
                            </svg>
                            Previous Project
                        </Link>
                        <Link href="/projects/us-agrishield" className="btn btn-secondary">
                            Next Project
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '8px' }}>
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                            </svg>
                        </Link>
                    </div>
                </div>
            </main>
        </>
    );
}

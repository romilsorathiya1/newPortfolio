'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function USAgrishieldProject() {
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
                        <span className="section-badge">Freelance Project</span>
                        <h1 className="section-title" style={{ marginTop: '20px' }}>
                            US <span className="gradient-text">Agrishield</span>
                        </h1>
                        <p className="section-description">
                            Branding website for an agrochemicals business. Built with Next.js and CSS to showcase products and provide contact/support.
                        </p>
                    </div>

                    <div style={{
                        background: 'var(--bg-card)',
                        borderRadius: '24px',
                        border: '1px solid var(--border)',
                        padding: '40px',
                        boxShadow: 'var(--shadow-lg)',
                        marginBottom: '40px'
                    }}>
                        <div style={{
                            width: '100%',
                            borderRadius: '16px',
                            overflow: 'hidden',
                            marginBottom: '30px',
                            border: '1px solid var(--border)',
                            boxShadow: 'var(--shadow-card)'
                        }}>
                            <Image
                                src="/images/p4.png"
                                alt="US Agrishield"
                                width={1600}
                                height={900}
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </div>
                        <div className="project-details-grid" style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                            gap: '40px'
                        }}>
                            <div className="project-info">
                                <h2 style={{ fontSize: '1.8rem', marginBottom: '20px', color: 'var(--text-primary)' }}>Project Overview</h2>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: '1.7' }}>
                                    US Agrishield is a branding and informational website created for an agrochemicals company. The site highlights product details, use-cases, and provides contact/support channels for customers.
                                </p>

                                <h3 style={{ fontSize: '1.4rem', marginBottom: '15px', color: 'var(--text-primary)' }}>Key Features</h3>
                                <ul style={{ listStyle: 'none', color: 'var(--text-secondary)', gap: '10px', display: 'flex', flexDirection: 'column' }}>
                                    {[
                                        'Product detail pages',
                                        'Branding and marketing content',
                                        'Responsive design',
                                        'Contact & support form',
                                        'SEO-friendly structure',
                                    ].map((feature, i) => (
                                        <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="project-meta">
                                <div style={{ padding: '30px', background: 'var(--bg-elevated)', borderRadius: '16px', border: '1px solid var(--border)' }}>
                                    <h3 style={{ fontSize: '1.2rem', marginBottom: '20px', color: 'var(--text-primary)' }}>Tech Stack</h3>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '30px' }}>
                                        {['Next.js', 'CSS'].map((tech) => (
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

                                    <h3 style={{ fontSize: '1.2rem', marginBottom: '20px', color: 'var(--text-primary)' }}>Links</h3>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                        <a
                                            href="https://www.usagrishield.com/"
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
                        <Link href="/projects/tools-io" className="btn btn-secondary">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
                                <line x1="19" y1="12" x2="5" y2="12"></line>
                                <polyline points="12 19 5 12 12 5"></polyline>
                            </svg>
                            Previous Project
                        </Link>
                        <Link href="/projects/gemini-clone" className="btn btn-secondary">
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

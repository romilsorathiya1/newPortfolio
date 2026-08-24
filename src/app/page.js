'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Portfolio() {
  const [theme, setTheme] = useState('light');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 400);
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

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMobileMenu = () => setMobileMenuOpen(false);
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      subject: e.target.subject.value,
      message: e.target.message.value,
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setNotification({
          type: 'success',
          message: 'Message sent successfully! I\'ll get back to you soon.'
        });
        e.target.reset();
      } else {
        setNotification({
          type: 'error',
          message: 'Something went wrong. Please try again later.'
        });
      }
    } catch (error) {
      console.error('Error:', error);
      setNotification({
        type: 'error',
        message: 'Error sending message. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const experience = [
    {
      role: 'Software Developer Intern',
      company: 'Spinnovate Ltd (Remote)',
      period: 'Dec 2025 – Mar 2026',
      description: '• Developed two eCommerce platforms including a custom perfume products and an eco-friendly cleaning products store.\n• Built scalable backend features using Next.js API Routes for product management, cart handling, and order processing.\n• Implemented Redis caching and Cloudflare caching to improve performance and reduce server load.\n• Optimized the system to handle ~150 concurrent users placing orders simultaneously without performance issues.',
      skills: ['Next.js', 'Next.js API Routes', 'JavaScript', 'CSS', 'Redis', 'Cloudflare', 'Brevo', 'PostgreSQL', 'MongoDB']
    },
    {
      role: 'Software Development Intern',
      company: 'Shreyarth Aaspas Ltd. (GSTV News Channel)',
      period: 'Nov 2025 – Apr 2026',
      description: '• Developed and implemented an Attendance Management Module as part of the university’s internal ERP system.\n• Designed features to record, manage, and track student attendance digitally, improving accuracy and reducing manual work.\n• Collaborated with team members to improve digital content management and technical operations.',
      skills: ['Next.js', 'Next API Routes', 'JavaScript', 'CSS', 'MongoDB']
    }
  ];

  const skills = [
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>,
      title: 'Frontend',
      tags: ['Next.js', 'React.js', 'Java', 'React Native', 'JavaScript', 'HTML', 'CSS', 'Tailwind']
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2" /><rect x="2" y="14" width="20" height="8" rx="2" ry="2" /><line x1="6" y1="6" x2="6.01" y2="6" /><line x1="6" y1="18" x2="6.01" y2="18" /></svg>,
      title: 'Backend',
      tags: ['Node.js', 'Express.js', 'Python', 'Django']
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" /></svg>,
      title: 'Database',
      tags: ['MongoDB', 'SQL', 'PostgreSQL']
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" /></svg>,
      title: 'DevOps',
      tags: ['Git/GitHub', 'Docker', 'CI/CD']
    }
  ];

  const projects = [
    {
      title: 'Essence-of-You',
      description: 'Customized perfume selling e-commerce platform developed during Spinnovate internship. Currently in active development.',
      image: '/images/p1.png',
      tech: ['Next.js', 'MongoDB'],
      internalLink: '/projects/essence-of-you'
    },
    {
      title: 'Essence-Clean',
      description: 'E-commerce website for cleaning products created during Spinnovate internship with authentication.',
      image: '/images/p2.png',
      tech: ['Next.js', 'MongoDB', 'Google Auth'],
      internalLink: '/projects/essence-clean'
    },
    {
      title: 'Tools.io',
      description: 'AI-powered tools library featuring 8 tools: Resume Builder, QR Generator, Image Generator, BG Remover, Codexa Bot, Answer Book, Resume Analyzer, and Chatbot. Final year project.',
      image: '/images/p3.png',
      tech: ['Next.js', 'MongoDB', 'Gemini API', 'Remove.bg', 'Hugging Face', 'Cloudinary'],
      internalLink: '/projects/tools-io'
    },
    {
      title: 'US Agrishield',
      description: 'Branding website for an agrochemicals business (freelance). Product pages and support.',
      image: '/images/p4.png',
      tech: ['Next.js', 'CSS'],
      internalLink: '/projects/us-agrishield'
    },
    {
      title: 'Gemini Clone',
      description: 'Clone of Google Gemini AI with exact UI/UX, built using React, Tailwind CSS and integrated with real Gemini API for responses.',
      image: '/images/p5.png',
      tech: ['React', 'Gemini API', 'Tailwind CSS'],
      internalLink: '/projects/gemini-clone'
    },
    {
      title: 'SU Attendance',
      description: 'College ERP attendance module for streamlined student tracking and management.',
      image: '/images/p6.png',
      tech: ['Next.js', 'MongoDB'],
      internalLink: '/projects/attendance-system'
    },
    {
      title: 'Ingenious Techworks',
      description: 'Company website for a new tech startup with modern design and AI-powered chatbot.',
      image: '/images/p7.png',
      tech: ['Next.js', 'MongoDB', 'Llama 3.3'],
      internalLink: '/projects/ingenious-techworks'
    },
    {
      title: 'University Website',
      description: 'Complete college website with information portal, student resources, and administration features. College project.',
      image: '/images/p8.png',
      tech: ['PHP', 'HTML', 'CSS', 'MySQL'],
      internalLink: '/projects/university-website'
    },
    {
      title: 'Job Portal',
      description: 'Job listing and application platform with search, filtering, and applicant tracking. College project.',
      image: '/images/p9.png',
      tech: ['Django', 'SQLite3'],
      internalLink: '/projects/job-portal'
    },
    {
      title: 'Basti-ki-pathshala Foundation',
      description: 'NGO website promoting educational initiatives and community development programs.',
      image: '/images/p10.png',
      tech: ['HTML', 'CSS', 'JavaScript'],
      internalLink: '/projects/basti-ki-pathshala'
    },
    {
      title: 'Tic-Tac-Toe Game',
      description: 'Interactive two-player game with score tracking and responsive design. 2nd semester project.',
      image: '/images/p11.png',
      tech: ['HTML', 'CSS', 'JavaScript'],
      internalLink: '/projects/tic-tac-toe'
    },
    {
      title: 'QR Code Generator',
      description: 'React-based application for generating customizable QR codes instantly.',
      image: '/images/p12.png',
      tech: ['React', 'CSS'],
      internalLink: '/projects/qr-code-generator'
    }
    
  ];

  const achievements = [
    {
      title: 'Certifications & Activities',
      description: 'I actively participate in various tech activities, hackathons, and verify my skills through industry-recognized certifications.',
      images: [
        '/certificates/c1.jpg',
        '/certificates/c2.jpg',
        '/certificates/c3.jpg',
        '/certificates/c4.jpg',
        '/certificates/c5.jpg',
        '/certificates/c6.jpg',
        '/certificates/c7.jpg',
        '/certificates/c8.jpeg',
        '/certificates/c9.jpeg',
        '/certificates/c10.jpg',
        '/certificates/c11.jpg'
      ],
      variant: 'collection',
      issuer: 'Various Platforms',
      date: '2024-2025',
      type: 'Collection'
    },
    {
      title: 'GLS Cyber Shadez 2026 Hackathon',
      issuer: 'GLS University',
      date: '2026',
      description: 'Participated in GLS Cyber Shadez 2026 Hackathon',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>,
      type: 'Participation',
      variant: 'compact'
    },
    {
      title: 'Higher Secondary (12th)',
      issuer: 'GSEB Board',
      date: '2023',
      description: 'Passed 12th grade with 97.01 PR',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>,
      type: 'Education',
      variant: 'compact'
    },
    {
      title: 'iMSc IT',
      issuer: 'Shreyarth University, Ahmedabad',
      date: 'Present',
      description: 'Pursuing Integrated M.Sc. IT. Currently in 3rd Year. 4th Sem SGPA: 9.36',
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 0 6-1 6-1v-4" /></svg>,
      type: 'Degree',
      variant: 'compact'
    }
  ];

  return (
    <>
      {/* Animated Background */}
      <div className="bg-pattern">
        <div className="bg-gradient-1"></div>
        <div className="bg-gradient-2"></div>
        <div className="bg-gradient-3"></div>
      </div>

      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <a href="#home" className="nav-logo">Romil</a>
          <ul className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
            <li><a href="#about" className="nav-link" onClick={closeMobileMenu}>About</a></li>
            <li><a href="#experience" className="nav-link" onClick={closeMobileMenu}>Experience</a></li>
            <li><a href="#skills" className="nav-link" onClick={closeMobileMenu}>Skills</a></li>
            <li><a href="#projects" className="nav-link" onClick={closeMobileMenu}>Projects</a></li>
            <li><a href="#achievements" className="nav-link" onClick={closeMobileMenu}>Achievements</a></li>
            <li><a href="#contact" className="nav-link" onClick={closeMobileMenu}>Contact</a></li>
          </ul>
          <div className="nav-actions">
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
          </div>

          {/* Mobile Theme Toggle */}
          <button className="theme-toggle mobile-theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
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

          <button className={`mobile-toggle ${mobileMenuOpen ? 'active' : ''}`} onClick={toggleMobileMenu}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <div className="hero-badge-dot"></div>
              <span>Open for opportunities</span>
            </div>
            <h1 className="hero-title">
              I'm <span className="gradient-text">Romil Sorathiya</span>
            </h1>
            <p className="hero-subtitle">
              <span className="highlight">Full Stack Developer</span> & Problem Solver
            </p>
            <p className="hero-description">
              I craft exceptional digital experiences through clean code and creative design.
              Specializing in building modern, scalable web applications that make an impact.
            </p>
            <div className="hero-buttons">
              <a href="/Resume.pdf" download="Romil_Sorathiya_Resume.pdf" target="_blank" className="btn btn-primary">
                Download Resume
                <span className="btn-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                </span>
              </a>
              <a href="#projects" className="btn btn-secondary">
                Explore Work
              </a>
            </div>

          </div>
          <div className="hero-visual">
            <div className="hero-image-wrapper">
              <div className="hero-image-bg"></div>
              <div className="hero-image-card">
                <div className="hero-image-inner">
                  <Image
                    src="/images/img1.png"
                    alt="Romil Sorathiya"
                    width={500}
                    height={500}
                    className="hero-img"
                    priority
                  />
                </div>
              </div>
              <div className="hero-floating-card card-1">
                <div className="floating-card-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
                </div>
                <div className="floating-card-text">
                  <strong>Fast Learner</strong>
                  <span>Always Growing</span>
                </div>
              </div>
              <div className="hero-floating-card card-2">
                <div className="floating-card-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.1 2.1 0 0 0-2.91-.09z" /><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /><path d="M9 12l-4.7 4.7a2 2 0 0 0-.2 1.48 2.32 2.32 0 0 1-.2 2.92 2.32 2.32 0 0 1-2.92.2 2 2 0 0 0-1.48.2l-1.3 1.3" /></svg>
                </div>
                <div className="floating-card-text">
                  <strong>10+ Projects</strong>
                  <span>Created</span>
                </div>
              </div>
              <div className="hero-floating-card card-3">
                <div className="floating-card-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="9" y1="18" x2="15" y2="18" /><line x1="10" y1="22" x2="14" y2="22" /><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 9.5 6 4.65 4.65 0 0 0 7.5 11.5c.76.76 1.23 1.52 1.41 2.5h6.18z" /></svg>
                </div>
                <div className="floating-card-text">
                  <strong>Creative</strong>
                  <span>Solutions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section about" id="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-visual">
              <div className="about-image-wrapper">
                <div className="about-image-glow"></div>
                <div className="about-image">
                  <Image
                    src="/images/img2.png"
                    alt="About Romil"
                    fill
                    style={{ objectFit: 'cover', borderRadius: '30px' }}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>
              <div className="about-experience-badge">
                <span className="number">Fresher</span>
                <span className="text">Ready to<br />Work</span>
              </div>
            </div>
            <div className="about-content">
              <h2>I build <span className="gradient-text">digital products</span> that people love</h2>
              <p className="about-text">
                Hello! I'm Romil, a passionate Full Stack Developer based in India. I specialize in
                building exceptional websites, applications, and everything in between. My focus is
                on creating seamless user experiences backed by clean, efficient code.
                <br /><br />
                I love tackling complex problems and transforming ideas into reality. Whether it's
                a brand new project or improving an existing one, I bring creativity, technical
                expertise, and attention to detail to everything I do.
              </p>
              <div className="about-info-grid">

                <div className="about-info-item">
                  <div className="about-info-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 0 6-1 6-1v-4" /></svg>
                  </div>
                  <div className="about-info-text">
                    <strong>Degree</strong>
                    <span>Pursuing BSc. IT</span>
                  </div>
                </div>
                <div className="about-info-item">
                  <div className="about-info-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
                  </div>
                  <div className="about-info-text">
                    <strong>Languages</strong>
                    <span>English, Hindi, Gujarati</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="section experience" id="experience">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">My Journey</span>
            <h2 className="section-title">Work <span className="gradient-text">Experience</span></h2>
            <p className="section-description">
              My professional career and the value I've delivered along the way
            </p>
          </div>
          <div className="experience-timeline">
            {experience.map((exp, i) => (
              <div className="experience-card" key={i}>
                <div className="experience-date">{exp.period}</div>
                <div className="experience-content">
                  <h3>{exp.role}</h3>
                  <h4>{exp.company}</h4>
                  <p style={{ whiteSpace: 'pre-line' }}>{exp.description}</p>
                  <div className="experience-tags">
                    {exp.skills.map((skill, j) => (
                      <span key={j}>{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="section skills" id="skills">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">What I Do</span>
            <h2 className="section-title">My <span className="gradient-text">Expertise</span></h2>
            <p className="section-description">
              Technologies and tools I master to build exceptional digital experiences
            </p>
          </div>
          <div className="skills-grid">
            {skills.map((skill, i) => (
              <div className="skill-card" key={i}>
                <div className="skill-icon">{skill.icon}</div>
                <h3>{skill.title}</h3>
                <div className="skill-tags">
                  {skill.tags.map((tag, j) => (
                    <span className="skill-tag" key={j}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="section projects" id="projects">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Portfolio</span>
            <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
            <p className="section-description">
              A showcase of my best work and creative solutions
            </p>
          </div>
          <div className="projects-grid">
            {projects.map((project, i) => (
              <Link href={project.internalLink || "#"} className="project-card block" key={i}>
                <div className="project-image">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    style={{ objectFit: 'cover' }}
                    className="project-img"
                  />
                  <div className="project-overlay">
                    <span
                      className="project-link"
                      aria-label="View Project"
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" y1="14" x2="21" y2="3"></line>
                      </svg>
                    </span>
                  </div>
                </div>
                <div className="project-content">
                  <h3 className="project-title">
                    {project.title}
                  </h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((tech, j) => (
                      <span className="tech-tag" key={j}>{tech}</span>
                    ))}
                  </div>
                  <div className="mobile-project-btn">
                    View Full Project
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="section achievements" id="achievements">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Recognition</span>
            <h2 className="section-title">My <span className="gradient-text">Achievements</span></h2>
            <p className="section-description">
              Certifications and awards that reflect my dedication to excellence
            </p>
          </div>
          <div className="achievements-grid">
            {achievements.map((item, i) => (
              <div className={`achievement-card ${item.variant === 'horizontal' ? 'horizontal' : ''} ${item.variant === 'collection' ? 'collection' : ''} ${item.variant === 'compact' ? 'compact' : ''}`} key={i}>
                {item.variant === 'collection' ? (
                  <>
                    <h3 className="achievement-title">{item.title}</h3>
                    <p className="achievement-description" style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>{item.description}</p>
                    <div className="certificate-gallery">
                      {item.images.map((img, idx) => (
                        <div
                          key={idx}
                          className="gallery-thumbnail"
                          onClick={() => setSelectedImage(img)}
                        >
                          <Image
                            src={img}
                            alt={`Certificate ${idx + 1}`}
                            fill
                            style={{ objectFit: 'cover' }}
                            className="thumbnail-img"
                          />
                          <div className="thumbnail-overlay">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : item.variant === 'compact' ? (
                  <>
                    <div className="achievement-icon">{item.icon}</div>
                    <div style={{ flex: 1 }}>
                      <h3 className="achievement-title">{item.title}</h3>
                      <p className="achievement-issuer">{item.issuer}</p>
                      {item.description && <p className="achievement-description">{item.description}</p>}
                      <p className="achievement-date">{item.date}</p>
                      <span className="achievement-badge">✓ {item.type}</span>
                    </div>
                    {item.image && (
                      <div
                        className="gallery-thumbnail"
                        onClick={() => setSelectedImage(item.image)}
                        style={{ width: '80px', height: '60px', flexShrink: 0, marginLeft: '15px' }}
                      >
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          style={{ objectFit: 'cover' }}
                          className="thumbnail-img"
                        />
                        <div className="thumbnail-overlay">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <div className="achievement-icon">{item.icon}</div>
                    <h3 className="achievement-title">{item.title}</h3>
                    <p className="achievement-issuer">{item.issuer}</p>
                    <div
                      className="achievement-thumbnail"
                      onClick={() => setSelectedImage(item.image)}
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        style={{ objectFit: 'cover' }}
                        className="thumbnail-img"
                      />
                      <div className="thumbnail-overlay">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
                      </div>
                    </div>
                    <p className="achievement-date">{item.date}</p>
                    <span className="achievement-badge">✓ {item.type}</span>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section contact" id="contact">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Get In Touch</span>
            <h2 className="section-title">Let's <span className="gradient-text">Connect</span></h2>
            <p className="section-description">
              Have a project in mind? I'd love to hear from you
            </p>
          </div>
          <div className="contact-grid">
            <div className="contact-info">
              <h3>Let's Build Something Amazing</h3>
              <p>
                I'm always excited to work on new projects and collaborate with
                innovative teams. Whether you have a question or just want to say hi,
                feel free to reach out!
              </p>
              <div className="contact-item">
                <div className="contact-item-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                </div>
                <div className="contact-item-text">
                  <strong>Email</strong>
                  <a href="mailto:romilsorathiya9497@gmail.com">romilsorathiya9497@gmail.com</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></svg>
                </div>
                <div className="contact-item-text">
                  <strong>Phone</strong>
                  <span>+91 93270 80837</span>
                </div>
              </div>

              <div className="contact-social">
                <a href="https://github.com/romilsorathiya1" target="_blank" rel="noopener noreferrer" className="social-link">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
                <a href="https://www.linkedin.com/in/romil-sorathiya-1b187b303" target="_blank" rel="noopener noreferrer" className="social-link">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a href="https://wa.me/919327080837" target="_blank" rel="noopener noreferrer" className="social-link">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.506-.669-.514-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.084 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                  </svg>
                </a>
                <a href="https://www.instagram.com/mr_romil_sorathiya" target="_blank" rel="noopener noreferrer" className="social-link">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input type="text" id="name" name="name" placeholder="Romil Sorathiya" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Your Email</label>
                  <input type="email" id="email" name="email" placeholder="romil@example.com" required />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" name="subject" placeholder="Project Inquiry" required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" placeholder="Tell me about your project..." required></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
                {!isSubmitting && (
                  <span className="btn-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                    </svg>
                  </span>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p className="footer-text">
            © 2025 <a href="#">Romil</a>. Crafted with passion & code.
          </p>
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>

      {/* Scroll to Top */}
      <button
        className={`scroll-top ${showScrollTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15" /></svg>
      </button>
      {/* Notification Toast */}
      {
        notification && (
          <div className={`notification-toast ${notification.type}`}>
            <div className="notification-icon">
              {notification.type === 'success' ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
              )}
            </div>
            <p className="notification-message">{notification.message}</p>
          </div>
        )
      }
      {/* Image Modal */}
      {
        selectedImage && (
          <div className="modal-overlay" onClick={() => setSelectedImage(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelectedImage(null)}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
              <div className="modal-image-container">
                <Image
                  src={selectedImage}
                  alt="Certificate"
                  fill
                  style={{ objectFit: 'contain' }}
                  className="modal-img"
                />
              </div>
            </div>
          </div>
        )
      }
    </>
  );
}

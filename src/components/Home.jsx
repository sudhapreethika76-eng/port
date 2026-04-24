import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import resumePdf from '../assets/images/PREETHIKA , Resume.pdf';

function Home() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
    } else {
      document.body.style.overflow = 'unset';
      document.body.style.position = 'static';
      document.body.style.width = 'auto';
    }
    return () => {
      document.body.style.overflow = 'unset';
      document.body.style.position = 'static';
      document.body.style.width = 'auto';
    };
  }, [isMenuOpen]);

  // Close menu when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && window.innerWidth <= 768) {
        const navbar = document.querySelector('.navbar');
        if (navbar && !navbar.contains(event.target)) {
          setIsMenuOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);
  const [formStatus, setFormStatus] = useState(''); // 'success', 'error', 'sending', ''

  useEffect(() => {
    AOS.init({ duration: 1000, once: false });

    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      let current = 'home';
      for(const section of sections) {
        const element = document.getElementById(section);
        if(element) {
          const rect = element.getBoundingClientRect();
          // Adjust 150 offset based on navbar height
          if(rect.top <= 150) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if(el) {
      // Close mobile menu if open
      if (isMenuOpen) {
        setIsMenuOpen(false);
      }
      // Small delay to ensure menu closes before scrolling
      setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, isMenuOpen ? 300 : 0);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    setFormStatus('sending');

    // Use FormSubmit direct submission
    const formData = new FormData(form);
    
    // Submit the form directly
    fetch(form.action, {
      method: 'POST',
      body: formData
    })
    .then(response => {
      if (response.ok) {
        setFormStatus('success');
        form.reset();
        setTimeout(() => setFormStatus(''), 5000);
      } else {
        setFormStatus('error');
        setTimeout(() => setFormStatus(''), 5000);
      }
    })
    .catch(error => {
      setFormStatus('error');
      setTimeout(() => setFormStatus(''), 5000);
    });
  };

  return (
    <div className="portfolio-container">
      {/* Sticky Navbar */}
      <nav className={`navbar ${isMenuOpen ? 'menu-open' : ''}`}>
        <div className="logo" onClick={() => scrollTo('home')}>
          PREETHIKA
        </div>

        {/* Hamburger Icon */}
        <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>

        <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          {['home', 'about', 'skills', 'projects', 'contact'].map(item => (
            <li key={item}>
              <a 
                href={`#${item}`} 
                className={activeSection === item ? 'active' : ''}
                onClick={(e) => { 
                  e.preventDefault(); 
                  scrollTo(item); 
                }}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-text" data-aos="fade-right">
          <h2>Frontend & Full Stack Developer</h2>
          <h1>Hi, I'm <span style={{color: 'var(--accent)'}}>PREETHIKA</span></h1>
          <p>
            I craft highly interactive, innovative, and functional web experiences. Passionate about building excellent software that improves the lives of those around me. Let's create something amazing together!
          </p>
          <div className="cta-container d-flex">
            <a href={resumePdf} target="_blank" rel="noopener noreferrer" className="btn-primary">Download CV</a>
            
            
          </div>
          
          <div className="social-icons" style={{marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap'}}>
             {[
               { name: 'GitHub', url: 'https://github.com/sudhapreethika76-eng' },
              
            
               
             ].map(social => (
                <a key={social.name} href={social.url} target={social.url !== '#' ? '_blank' : '_self'} rel="noopener noreferrer" className="glass-panel" style={{padding: '10px 15px', color: '#fff', textDecoration: 'none', borderRadius: '8px', fontSize: '0.9rem'}}>
                    {social.name}
                </a>
             ))}
          </div>
        </div>
        
        <div className="hero-image" data-aos="fade-left">
          <img src="https://img.freepik.com/free-photo/3d-illustration-cute-cartoon-girl-blue-jacket-glasses_1142-41044.jpg" alt="Developer Avatar" />
          
          <div className="floating-icon icon-1">⚛️</div>
          </div>
      </section>

      {/* About Section */}
      <section id="about">
        <h2 className="section-title" data-aos="fade-down">About Me</h2>
        <div className="about-grid">
           <div className="about-visual" data-aos="fade-right">
              <div className="about-image-container">
                 <img src="https://img.freepik.com/free-photo/3d-illustration-cute-cartoon-girl-blue-jacket-glasses_1142-41044.jpg" alt="About Me Avatar" />
              </div>
           </div>
           <div className="about-content" data-aos="fade-left">
              <p style={{fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.8'}}>
                I am a passionate Frontend and Full Stack Developer dedicated to creating visually striking and highly interactive web applications. With a strong foundation in HTML, CSS, JavaScript, React, and Bootstrap, I specialize in crafting seamless, performant user interfaces. Alongside my web development expertise, I hold a Master's degree in Physics and a Microsoft Power Platform certification, allowing me to bring a unique analytical mindset to my projects through complementary data visualization and Power BI skills.
              </p>
              
              <div className="stats-container">
                <div className="stat-box glass-panel">
                  <h3>Frontend</h3>
                  <p>Developer</p>
                </div>
                <div className="stat-box glass-panel">
                  <h3>M.Sc.</h3>
                  <p>Physics</p>
                </div>
                <div className="stat-box glass-panel">
                  <h3>Certified</h3>
                  <p>Power Platform</p>
                </div>
              </div>
           </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills">
        <h2 className="section-title" data-aos="fade-down">My Skills</h2>
        <div className="skills-grid">
           {[
             { name: 'HTML5', progress: '98%', icon: <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 512 512"><path fill="#e34f26" d="M71,460 L30,4 L482,4 L441,460 L256,512 Z" /><path fill="#ef652a" d="M256,472 L405,431 L440,37 L256,37 Z" /><path fill="#ebebeb" d="M256,208 L181,208 L176,150 L256,150 L256,94 L112,94 L127,265 L256,265 Z M256,355 L256,414 L163,389 L155,302 L99,302 L112,431 L256,472 Z" /><path fill="#ffffff" d="M256,208 L256,265 L325,265 L316,355 L256,389 L256,414 L256,472 L400,431 L418,208 Z M256,150 L256,94 L429,94 L424,150 Z" /></svg> },

             { name: 'React.js', progress: '90%', icon: '⚛️' },
             { name: 'JavaScript', progress: '95%', icon: '🟨' },
             
    
             { name: 'Bootstrap', progress: '92%', icon: <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="#7952b3" viewBox="0 0 16 16"><path d="M5.062 12h3.475c1.804 0 2.888-.908 2.888-2.396 0-1.102-.761-1.916-1.904-2.034v-.1c.832-.14 1.482-.93 1.482-1.816 0-1.3-.955-2.11-2.542-2.11H5.062V12zm1.313-4.875V4.658h1.819c1.235 0 1.902.68 1.902 1.54 0 1.112-.729 1.545-1.881 1.545H6.375zM6.375 11v-2.66h1.996c1.242 0 2.02.66 2.02 1.692 0 1.18-.845 1.614-2.008 1.614H6.375z"/><path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zm0 14A6 6 0 1 1 8 2a6 6 0 0 1 0 12z"/></svg> },
           ].map((skill, index) => (
             <div className="skill-card glass-panel" key={skill.name} data-aos="fade-up" data-aos-delay={index * 100}>
                <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>{skill.icon}</div>
                <h4>{skill.name}</h4>
                <div className="progress-container">
                  <div className="progress-bar" style={{width: activeSection === 'skills' || activeSection === 'projects' || activeSection === 'contact' ? skill.progress : '0%'}}></div>
                </div>
             </div>
           ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects">
        <h2 className="section-title" data-aos="fade-down">Featured Projects</h2>
        <div className="projects-grid">
           {[
             {
               title: 'Roof service Futuristic UI',
               desc: 'A full-stack online store fully optimized with 3D elements and cart.',
               img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&q=80',
               link: 'https://sudhapreethika76-eng.github.io/roof/#/'
             },
             {
               title: 'Butcher Shop Website',
               desc: 'Premium frontend design for a modern butcher shop featuring elegant product categories and styling.',
               img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&q=80',
               link: 'https://sudhapreethika76-eng.github.io/butcher/#/'
             },
             {
               title: 'Parcel Service Tracker',
               desc: 'A minimal corporate UI built with a blue and white theme, delivering clean and simple data animations.',
               img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80',
               link: 'https://sudhapreethika76-eng.github.io/par/#/'
             }
           ].map((project, index) => (
             <div className="project-card glass-panel" key={project.title} data-aos="zoom-in" data-aos-delay={index * 150}>
                <div style={{position: 'relative', overflow: 'hidden'}}>
                  <img src={project.img} alt={project.title} />
                  <div className="project-hover-overlay">
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{margin: 0, textDecoration: 'none'}}>View Project</a>
                  </div>
                </div>
                <div className="project-info">
                  <h3 style={{marginBottom: '0.5rem', color: '#fff'}}>{project.title}</h3>
                  <p style={{color: 'var(--text-muted)'}}>{project.desc}</p>
                </div>
             </div>
           ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{textAlign: 'center', marginBottom: '4rem'}}>
        <h2 className="section-title" data-aos="fade-down">Get In Touch</h2>
        <div className="glass-panel" data-aos="fade-up" style={{maxWidth: '600px', margin: '0 auto', padding: '3rem'}}>
           <h3 style={{marginBottom: '1rem', color: '#fff'}}>Ready to start a project?</h3>
           <p style={{color: 'var(--text-muted)', marginBottom: '2rem'}}>
             I'm currently available for freelance work and open to new opportunities. Let's build something awesome together!
           </p>
           {/* Status Notification */}
           {formStatus && (
             <div style={{
               padding: '1rem',
               borderRadius: '8px',
               marginTop: '1rem',
               backgroundColor: formStatus === 'success' ? 'rgba(34, 197, 94, 0.2)' : 
                              formStatus === 'sending' ? 'rgba(59, 130, 246, 0.2)' :
                              'rgba(239, 68, 68, 0.2)',
               border: `1px solid ${formStatus === 'success' ? '#22c55e' : 
                                   formStatus === 'sending' ? '#3b82f6' :
                                   '#ef4444'}`,
               color: formStatus === 'success' ? '#22c55e' : 
                      formStatus === 'sending' ? '#3b82f6' :
                      '#ef4444',
               textAlign: 'center',
               animation: 'fadeIn 0.3s ease-in'
             }}>
               {formStatus === 'success' 
                 ? '✅ Message sent successfully! I\'ll get back to you soon at sudhapreethika76@gmail.com'
                 : formStatus === 'sending'
                 ? '📤 Sending your message...'
                 : '❌ Failed to send message. Please try again.'}
             </div>
           )}

           <form action="https://formsubmit.co/sudhapreethika76@gmail.com" 
          method="POST" 
          onSubmit={handleFormSubmit} 
          style={{display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem', textAlign: 'left', width: '100%'}}>
             <input type="hidden" name="_subject" value="Portfolio Contact Form Message" />
             <input type="hidden" name="_template" value="table" />
             
             <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
               <label htmlFor="name" style={{color: '#fff', fontSize: '0.9rem', fontWeight: '500'}}>Your Name</label>
               <input type="text" id="name" name="user_name" placeholder="John Doe" required 
                      style={{padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--glass-border)', 
                              background: 'rgba(255, 255, 255, 0.05)', color: '#fff', outline: 'none',
                              transition: 'all 0.3s ease'}} 
                      onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
                      onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'} />
             </div>

             <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
               <label htmlFor="email" style={{color: '#fff', fontSize: '0.9rem', fontWeight: '500'}}>Email Address</label>
               <input type="email" id="email" name="user_email" placeholder="john@example.com" required 
                      style={{padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--glass-border)', 
                              background: 'rgba(255, 255, 255, 0.05)', color: '#fff', outline: 'none',
                              transition: 'all 0.3s ease'}} 
                      onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
                      onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'} />
             </div>

             <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
               <label htmlFor="message" style={{color: '#fff', fontSize: '0.9rem', fontWeight: '500'}}>Your Message</label>
               <textarea id="message" name="message" rows="4" placeholder="Tell me about your project..." required 
                         style={{padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--glass-border)', 
                                 background: 'rgba(255, 255, 255, 0.05)', color: '#fff', resize: 'vertical', 
                                 outline: 'none', transition: 'all 0.3s ease',
                                 fontFamily: 'inherit'}} 
                         onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
                         onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}></textarea>
             </div>

             <button type="submit" className="btn-primary" 
                     style={{marginTop: '1rem', width: '100%', border: 'none', cursor: 'pointer', 
                             display: 'flex', justifyContent: 'center', alignItems: 'center',
                             padding: '14px 24px', fontSize: '1rem', fontWeight: '600',
                             transition: 'all 0.3s ease', position: 'relative',
                             disabled: formStatus === 'sending'}}
                     disabled={formStatus === 'sending'}>
               {formStatus === 'sending' ? (
                 <>
                   <span style={{display: 'inline-block', marginRight: '8px', animation: 'spin 1s linear infinite'}}>⏳</span>
                   Sending...
                 </>
               ) : (
                 <>
                   <span style={{marginRight: '8px'}}>📧</span>
                   Send Message
                 </>
               )}
             </button>
           </form>

           <div style={{marginTop: '2rem', padding: '1rem', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid var(--glass-border)'}}>
             <p style={{color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0}}>
               <strong>📱 Direct Contact:</strong> You can also reach me directly at <a href="mailto:sudhapreethika76@gmail.com" style={{color: 'var(--accent)', textDecoration: 'none'}}>sudhapreethika76@gmail.com</a>
             </p>
           </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer style={{textAlign: 'center', padding: '2rem', borderTop: '1px solid var(--glass-border)'}}>
        <p style={{color: 'var(--text-muted)'}}>© {new Date().getFullYear()} Generated Portfolio. Built with React & Vanilla CSS.</p>
      </footer>
    </div>
  );
}

export default Home;

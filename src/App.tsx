import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import GithubDashboard from './components/GithubDashboard';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChatbot from './components/AIChatbot';
import { ThemeProvider } from './context/ThemeContext';

export const AppContent: React.FC = () => {
  // Dynamically configure Title and Meta tags for SEO best practices
  useEffect(() => {
    document.title = 'Kaviyadharshini M | Applied AI & Data Science Engineer Portfolio';
    
    // Set meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute(
      'content',
      'Professional portfolio of Kaviyadharshini M, a Computer Science Engineering student specializing in Applied AI, LLM Applications, RAG systems, Machine Learning, and n8n Workflow Automation.'
    );

    // Set meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute(
      'content',
      'Kaviyadharshini M, AI Engineer, Data Scientist, Machine Learning Student, RAG System, LangChain, FAISS, n8n, Model Context Protocol, Python, Spring Boot'
    );
  }, []);

  return (
    <div className="min-h-screen bg-lightBg-primary text-slate-800 dark:bg-darkBg-primary dark:text-slate-100 transition-colors duration-300 flex flex-col font-sans select-none sm:select-text">
      {/* Header Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <GithubDashboard />
        <Contact />
      </main>

      {/* Footer Details */}
      <Footer />

      {/* Interactive AI Chatbot Agent */}
      <AIChatbot />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;

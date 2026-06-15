import React from 'react';
import { Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="header-container glass-panel">
      <h1 className="header-logo">
        <div className="logo-icon">
          <Sparkles size={20} />
        </div>
        <span className="logo-text">TalentAI</span>
      </h1>
      <div className="header-meta">
        <div className="system-status">
          <span className="status-dot"></span>
          <span>IA Online & Analisando</span>
        </div>
      </div>
    </header>
  );
};

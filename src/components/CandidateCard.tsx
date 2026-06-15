import React from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import type { Candidate } from '../data/candidates';
import { mockJobs } from '../data/jobs';

interface CandidateCardProps {
  candidate: Candidate;
  activeJobId: string | null;
  onViewDetails: (candidate: Candidate) => void;
}

export const CandidateCard: React.FC<CandidateCardProps> = ({
  candidate,
  activeJobId,
  onViewDetails,
}) => {
  // Determina o score de match e a legenda correspondente
  let matchScore = 0;
  let matchLabel = '';

  if (activeJobId) {
    const evalData = candidate.evaluations[activeJobId];
    matchScore = evalData ? evalData.matchPercentage : 0;

    matchLabel = `Match para Vaga`;
  } else {
    // Se não há filtro ativo, encontra o melhor match geral
    let bestScore = 0;
    let bestJobTitle = '';
    
    Object.entries(candidate.evaluations).forEach(([jobId, evalData]) => {
      if (evalData.matchPercentage > bestScore) {
        bestScore = evalData.matchPercentage;
        bestJobTitle = mockJobs.find((j) => j.id === jobId)?.title || '';
      }
    });
    
    matchScore = bestScore;
    matchLabel = `Melhor Match (${bestJobTitle.split(' ')[0]})`;
  }

  // Configurações do círculo SVG de Progresso Radial
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (matchScore / 100) * circumference;

  // Determinar a cor baseada no percentual de Match
  let strokeColor = 'var(--accent-rose)';
  let glowColor = 'rgba(244, 63, 94, 0.2)';
  if (matchScore >= 80) {
    strokeColor = 'var(--accent-emerald)';
    glowColor = 'rgba(16, 185, 129, 0.2)';
  } else if (matchScore >= 60) {
    strokeColor = 'var(--accent-orange)';
    glowColor = 'rgba(249, 115, 22, 0.2)';
  }

  // Iniciais do candidato para o Avatar
  const initials = candidate.name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('');

  return (
    <div 
      className="glass-panel candidate-card animate-fade-in"
      onClick={() => onViewDetails(candidate)}
    >
      <div className="candidate-card-header">
        <div className="candidate-info-block">
          <div className="candidate-avatar">
            {initials}
          </div>
          <div className="candidate-name-role">
            <span className="candidate-name">{candidate.name}</span>
            <span className="candidate-current-role">{candidate.currentRole}</span>
          </div>
        </div>

        {/* Circular Progress Gauge */}
        <div className="match-score-circle-wrapper" title={`${matchLabel}: ${matchScore}%`}>
          <svg className="match-score-circle-svg">
            <circle
              className="match-score-circle-bg"
              cx="26"
              cy="26"
              r={radius}
            />
            <circle
              className="match-score-circle-value"
              cx="26"
              cy="26"
              r={radius}
              stroke={strokeColor}
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{ filter: `drop-shadow(0 0 4px ${glowColor})` }}
            />
          </svg>
          <span className="match-score-text" style={{ color: strokeColor }}>
            {matchScore}%
          </span>
        </div>
      </div>

      <div className="candidate-skills-list">
        {candidate.skills.slice(0, 5).map((skill, index) => (
          <span key={index} className="skill-tag">
            {skill}
          </span>
        ))}
        {candidate.skills.length > 5 && (
          <span className="skill-tag" style={{ background: 'rgba(139, 92, 246, 0.1)', color: '#c084fc' }}>
            +{candidate.skills.length - 5}
          </span>
        )}
      </div>

      <div className="card-footer">
        <div className="card-footer-location">
          <MapPin size={12} />
          <span>{candidate.location.split('(')[0].trim()}</span>
        </div>
        <button className="btn-view-details" onClick={(e) => {
          e.stopPropagation();
          onViewDetails(candidate);
        }}>
          <span>Ver IA</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { 
  X, Mail, Phone, MapPin, Link, Code, 
  Briefcase, GraduationCap, CheckCircle2, AlertTriangle, 
  MessageSquare, Brain, User
} from 'lucide-react';
import type { Candidate } from '../data/candidates';
import { mockJobs } from '../data/jobs';

interface CandidateDetailDrawerProps {
  candidate: Candidate | null;
  isOpen: boolean;
  onClose: () => void;
  activeJobId: string | null;
}

export const CandidateDetailDrawer: React.FC<CandidateDetailDrawerProps> = ({
  candidate,
  isOpen,
  onClose,
  activeJobId,
}) => {
  const [activeTab, setActiveTab] = useState<'ai' | 'cv'>('ai');
  const [selectedJobId, setSelectedJobId] = useState<string>('');

  // Sincroniza a vaga selecionada no drawer com a vaga do filtro ativo
  useEffect(() => {
    if (candidate) {
      if (activeJobId && candidate.evaluations[activeJobId]) {
        setSelectedJobId(activeJobId);
      } else {
        // Se não há filtro ativo, seleciona a vaga com maior pontuação de match
        let bestJobId = Object.keys(candidate.evaluations)[0] || '';
        let highestScore = 0;
        
        Object.entries(candidate.evaluations).forEach(([jobId, evalData]) => {
          if (evalData.matchPercentage > highestScore) {
            highestScore = evalData.matchPercentage;
            bestJobId = jobId;
          }
        });
        
        setSelectedJobId(bestJobId);
      }
    }
  }, [candidate, activeJobId, isOpen]);

  if (!candidate) return null;

  // Busca a avaliação do candidato para a vaga selecionada
  const evaluation = candidate.evaluations[selectedJobId];
  const currentJobTitle = mockJobs.find((j) => j.id === selectedJobId)?.title || '';

  // Configuração do círculo grande de Match
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const scoreValue = evaluation ? evaluation.matchPercentage : 0;
  const strokeDashoffset = circumference - (scoreValue / 100) * circumference;

  // Cor dinâmica do Match
  let strokeColor = 'var(--accent-rose)';
  let glowColor = 'rgba(244, 63, 94, 0.25)';
  if (scoreValue >= 80) {
    strokeColor = 'var(--accent-emerald)';
    glowColor = 'rgba(16, 185, 129, 0.25)';
  } else if (scoreValue >= 60) {
    strokeColor = 'var(--accent-orange)';
    glowColor = 'rgba(249, 115, 22, 0.25)';
  }

  const initials = candidate.name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('');

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`drawer-backdrop ${isOpen ? 'open' : ''}`} 
        onClick={onClose} 
      />

      {/* Drawer Container */}
      <div className={`drawer-container ${isOpen ? 'open' : ''}`}>
        
        {/* Header */}
        <div className="drawer-header">
          <div className="drawer-title-wrapper">
            <div className="drawer-avatar">
              {initials}
            </div>
            <div className="drawer-title-details">
              <h2 className="drawer-name">{candidate.name}</h2>
              <span className="drawer-role">{candidate.currentRole}</span>
            </div>
          </div>
          <button 
            className="btn-close-drawer" 
            onClick={onClose}
            aria-label="Fechar painel"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tabs switcher */}
        <div className="drawer-tabs">
          <button 
            className={`drawer-tab ${activeTab === 'ai' ? 'active' : ''}`}
            onClick={() => setActiveTab('ai')}
          >
            <Brain size={16} />
            <span>Análise da IA</span>
          </button>
          <button 
            className={`drawer-tab ${activeTab === 'cv' ? 'active' : ''}`}
            onClick={() => setActiveTab('cv')}
          >
            <User size={16} />
            <span>Currículo Detalhado</span>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="drawer-body">
          
          {activeTab === 'ai' && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              {/* Seletor de Vagas Avaliadas pela IA */}
              <div className="glass-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <span className="filter-title" style={{ margin: 0 }}>Visualizar análise de IA para:</span>
                <div className="filter-badges">
                  {Object.keys(candidate.evaluations).map((jobId) => {
                    const job = mockJobs.find((j) => j.id === jobId);
                    if (!job) return null;
                    return (
                      <button
                        key={jobId}
                        onClick={() => setSelectedJobId(jobId)}
                        className={`filter-badge ${selectedJobId === jobId ? 'active' : ''}`}
                        style={{ fontSize: '0.8rem', padding: '6px 12px' }}
                      >
                        {job.title} ({candidate.evaluations[jobId].matchPercentage}%)
                      </button>
                    );
                  })}
                </div>
              </div>

              {evaluation ? (
                <>
                  {/* Match Score Display */}
                  <div className="ai-match-score-card">
                    <div className="ai-match-score-large">
                      <svg className="ai-match-score-large-svg">
                        <circle
                          className="ai-match-score-large-bg"
                          cx="45"
                          cy="45"
                          r={radius}
                        />
                        <circle
                          className="ai-match-score-large-value"
                          cx="45"
                          cy="45"
                          r={radius}
                          stroke={strokeColor}
                          strokeDasharray={circumference}
                          strokeDashoffset={strokeDashoffset}
                          style={{ filter: `drop-shadow(0 0 6px ${glowColor})` }}
                        />
                      </svg>
                      <span className="ai-match-score-large-text" style={{ color: strokeColor }}>
                        {scoreValue}%
                      </span>
                    </div>
                    <div className="ai-match-meta">
                      <h4 className="ai-match-title" style={{ color: strokeColor }}>
                        {scoreValue >= 80 ? 'Excelente Compatibilidade' : scoreValue >= 60 ? 'Compatibilidade Média' : 'Necessita Avaliação Crítica'}
                      </h4>
                      <p className="ai-match-description">
                        Este índice indica o cruzamento automatizado dos requisitos da vaga de <strong>{currentJobTitle}</strong> com as habilidades comprovadas do candidato.
                      </p>
                    </div>
                  </div>

                  {/* Fit Cultural e Técnico */}
                  <div className="glass-panel ai-fit-card">
                    <h3 className="section-box-title" style={{ marginBottom: '12px' }}>
                      <Brain size={18} />
                      Fit Técnico e Cultural
                    </h3>
                    <p className="ai-fit-text">{evaluation.fitSummary}</p>
                  </div>

                  {/* Pontos Fortes e Pontos de Melhoria */}
                  <div className="ai-insights-grid">
                    <div className="insight-box strengths">
                      <h4 className="insight-box-title">
                        <CheckCircle2 size={16} />
                        Pontos Fortes
                      </h4>
                      {evaluation.strengths.length > 0 ? (
                        <ul className="insight-list">
                          {evaluation.strengths.map((str, idx) => (
                            <li key={idx} className="insight-list-item">
                              <CheckCircle2 size={14} />
                              <span>{str}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span className="insight-list-item" style={{ fontStyle: 'italic' }}>Nenhum ponto forte em destaque identificado para esta vaga.</span>
                      )}
                    </div>

                    <div className="insight-box improvements">
                      <h4 className="insight-box-title">
                        <AlertTriangle size={16} />
                        Pontos de Melhoria
                      </h4>
                      {evaluation.improvements.length > 0 ? (
                        <ul className="insight-list">
                          {evaluation.improvements.map((imp, idx) => (
                            <li key={idx} className="insight-list-item">
                              <AlertTriangle size={14} />
                              <span>{imp}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span className="insight-list-item" style={{ fontStyle: 'italic' }}>Nenhuma lacuna crítica de conhecimento identificada para esta vaga.</span>
                      )}
                    </div>
                  </div>

                  {/* Sugestão de Perguntas da IA para Entrevista */}
                  {evaluation.interviewQuestions.length > 0 && (
                    <div className="ai-rec-box">
                      <h4 className="ai-rec-title">
                        <MessageSquare size={16} />
                        Recomendações para Entrevista (Validar Pontos de Melhoria)
                      </h4>
                      <p className="ai-fit-text" style={{ fontSize: '0.8rem', opacity: 0.8 }}>
                        Sugerimos fazer as seguintes perguntas durante a entrevista para avaliar o nível real das lacunas apontadas acima:
                      </p>
                      <div className="ai-rec-questions">
                        {evaluation.interviewQuestions.map((q, idx) => (
                          <div key={idx} className="ai-rec-question-item">
                            <span>{q}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="no-candidates">
                  <Brain size={40} />
                  <p>Sem análise de IA disponível para esta vaga.</p>
                </div>
              )}

            </div>
          )}

          {activeTab === 'cv' && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              {/* Contatos */}
              <div className="contact-grid">
                <div className="contact-item">
                  <Mail size={16} />
                  <a href={`mailto:${candidate.email}`}>{candidate.email}</a>
                </div>
                <div className="contact-item">
                  <Phone size={16} />
                  <span>{candidate.phone}</span>
                </div>
                <div className="contact-item">
                  <MapPin size={16} />
                  <span>{candidate.location}</span>
                </div>
                <div className="contact-item">
                  <Link size={16} />
                  <a href={`https://${candidate.linkedin}`} target="_blank" rel="noopener noreferrer">
                    {candidate.linkedin.split('/').pop() || 'LinkedIn'}
                  </a>
                </div>
                <div className="contact-item">
                  <Code size={16} />
                  <a href={`https://${candidate.github}`} target="_blank" rel="noopener noreferrer">
                    {candidate.github.split('/').pop() || 'GitHub'}
                  </a>
                </div>
              </div>

              {/* Perfil Profissional */}
              <div className="section-box">
                <h3 className="section-box-title">
                  <User size={18} />
                  Resumo Profissional
                </h3>
                <p className="summary-text">{candidate.summary}</p>
              </div>

              {/* Todas as Competências */}
              <div className="section-box">
                <h3 className="section-box-title">
                  <Brain size={18} />
                  Habilidades & Competências
                </h3>
                <div className="candidate-skills-list" style={{ margin: 0 }}>
                  {candidate.skills.map((skill, index) => (
                    <span key={index} className="skill-tag" style={{ fontSize: '0.8rem', padding: '4px 10px' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Experiência Profissional */}
              <div className="section-box">
                <h3 className="section-box-title">
                  <Briefcase size={18} />
                  Experiência Profissional
                </h3>
                <div className="timeline">
                  {candidate.experience.map((exp, idx) => (
                    <div key={idx} className="timeline-item">
                      <div className="timeline-dot" />
                      <div className="timeline-header">
                        <span className="timeline-role">{exp.role}</span>
                        <span className="timeline-company-period">{exp.company} | {exp.period}</span>
                      </div>
                      <p className="timeline-desc">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Educação */}
              <div className="section-box">
                <h3 className="section-box-title">
                  <GraduationCap size={18} />
                  Formação Acadêmica
                </h3>
                <div className="timeline">
                  {candidate.education.map((edu, idx) => (
                    <div key={idx} className="timeline-item">
                      <div className="timeline-dot" style={{ background: 'var(--accent-blue)', boxShadow: '0 0 10px var(--accent-blue)' }} />
                      <div className="timeline-header">
                        <span className="timeline-role">{edu.degree}</span>
                        <span className="timeline-company-period">{edu.institution} | {edu.period}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>
      </div>
    </>
  );
};

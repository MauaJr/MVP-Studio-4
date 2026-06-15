import React from 'react';
import { Users, Briefcase, Brain, Award } from 'lucide-react';

interface DashboardMetricsProps {
  totalCandidates: number;
  totalJobs: number;
  averageMatch: number;
  topCandidatesCount: number;
}

export const DashboardMetrics: React.FC<DashboardMetricsProps> = ({
  totalCandidates,
  totalJobs,
  averageMatch,
  topCandidatesCount,
}) => {
  return (
    <div className="metrics-grid">
      <div className="glass-panel metric-card purple">
        <div className="metric-icon-wrapper">
          <Users size={22} />
        </div>
        <div className="metric-info">
          <span className="metric-value">{totalCandidates}</span>
          <span className="metric-label">Candidatos no Banco</span>
        </div>
      </div>

      <div className="glass-panel metric-card blue">
        <div className="metric-icon-wrapper">
          <Briefcase size={22} />
        </div>
        <div className="metric-info">
          <span className="metric-value">{totalJobs}</span>
          <span className="metric-label">Vagas Ativas</span>
        </div>
      </div>

      <div className="glass-panel metric-card emerald">
        <div className="metric-icon-wrapper">
          <Brain size={22} />
        </div>
        <div className="metric-info">
          <span className="metric-value">{Math.round(averageMatch)}%</span>
          <span className="metric-label">Média de Match IA</span>
        </div>
      </div>

      <div className="glass-panel metric-card orange">
        <div className="metric-icon-wrapper">
          <Award size={22} />
        </div>
        <div className="metric-info">
          <span className="metric-value">{topCandidatesCount}</span>
          <span className="metric-label">Candidatos Altamente Qualificados</span>
        </div>
      </div>
    </div>
  );
};

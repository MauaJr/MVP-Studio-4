import React from 'react';
import { Search } from 'lucide-react';
import type { Job } from '../data/jobs';

interface JobFilterProps {
  jobs: Job[];
  activeJobId: string | null;
  onSelectJob: (jobId: string | null) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const JobFilter: React.FC<JobFilterProps> = ({
  jobs,
  activeJobId,
  onSelectJob,
  searchQuery,
  onSearchChange,
}) => {
  return (
    <div className="glass-panel control-panel animate-fade-in">
      <div className="control-panel-row">
        <div className="search-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Buscar por nome ou competência (ex: React, AWS)..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="search-input"
          />
        </div>
      </div>
      
      <div>
        <h3 className="filter-title">Filtrar Vaga e Ranqueamento de IA</h3>
        <div className="filter-badges">
          <button
            onClick={() => onSelectJob(null)}
            className={`filter-badge ${activeJobId === null ? 'active' : ''}`}
          >
            Todos os Candidatos
          </button>
          {jobs.map((job) => (
            <button
              key={job.id}
              onClick={() => onSelectJob(job.id)}
              className={`filter-badge ${activeJobId === job.id ? 'active' : ''}`}
            >
              {job.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

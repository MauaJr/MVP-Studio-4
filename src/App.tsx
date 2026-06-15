import { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { DashboardMetrics } from './components/DashboardMetrics';
import { JobFilter } from './components/JobFilter';
import { CandidateCard } from './components/CandidateCard';
import { CandidateDetailDrawer } from './components/CandidateDetailDrawer';
import { mockJobs } from './data/jobs';
import { mockCandidates } from './data/candidates';
import type { Candidate } from './data/candidates';
import { FilterX } from 'lucide-react';

function App() {
  const [activeJobId, setActiveJobId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  // Filtra e ordena candidatos dinamicamente
  const filteredAndSortedCandidates = useMemo(() => {
    let result = [...mockCandidates];

    // 1. Filtro por busca textual (Nome ou Skill)
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(query) ||
          c.skills.some((s) => s.toLowerCase().includes(query))
      );
    }

    // 2. Ordenação por match de IA
    if (activeJobId) {
      // Ordena decrescente pelo percentual de match da vaga ativa
      result.sort((a, b) => {
        const scoreA = a.evaluations[activeJobId]?.matchPercentage || 0;
        const scoreB = b.evaluations[activeJobId]?.matchPercentage || 0;
        return scoreB - scoreA;
      });
    } else {
      // Ordena decrescente pela melhor nota de match geral de cada um
      result.sort((a, b) => {
        const bestScoreA = Math.max(...Object.values(a.evaluations).map((e) => e.matchPercentage));
        const bestScoreB = Math.max(...Object.values(b.evaluations).map((e) => e.matchPercentage));
        return bestScoreB - bestScoreA;
      });
    }

    return result;
  }, [searchQuery, activeJobId]);

  // Calcula estatísticas para os cards de métricas
  const metrics = useMemo(() => {
    const totalCands = mockCandidates.length;
    const totalJ = mockJobs.length;
    
    const scores: number[] = [];
    let topCount = 0;

    if (activeJobId) {
      mockCandidates.forEach((c) => {
        const score = c.evaluations[activeJobId]?.matchPercentage || 0;
        scores.push(score);
        if (score >= 80) topCount++;
      });
    } else {
      mockCandidates.forEach((c) => {
        const bestScore = Math.max(...Object.values(c.evaluations).map((e) => e.matchPercentage));
        scores.push(bestScore);
        if (bestScore >= 80) topCount++;
      });
    }

    const avg = scores.length > 0 ? scores.reduce((sum, s) => sum + s, 0) / scores.length : 0;

    return {
      totalCandidates: totalCands,
      totalJobs: totalJ,
      averageMatch: avg,
      topCandidatesCount: topCount,
    };
  }, [activeJobId]);

  const handleViewDetails = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setActiveJobId(null);
  };

  return (
    <div className="dashboard-container">
      {/* Top Header */}
      <Header />

      {/* Main Dashboard Panel */}
      <main className="dashboard-content">
        
        {/* Metric Summary Cards */}
        <DashboardMetrics
          totalCandidates={metrics.totalCandidates}
          totalJobs={metrics.totalJobs}
          averageMatch={metrics.averageMatch}
          topCandidatesCount={metrics.topCandidatesCount}
        />

        {/* Filter and Search Panel */}
        <JobFilter
          jobs={mockJobs}
          activeJobId={activeJobId}
          onSelectJob={(jobId) => setActiveJobId(jobId)}
          searchQuery={searchQuery}
          onSearchChange={(query) => setSearchQuery(query)}
        />

        {/* Candidate Cards Grid Section */}
        {filteredAndSortedCandidates.length > 0 ? (
          <div className="candidates-grid">
            {filteredAndSortedCandidates.map((candidate) => (
              <CandidateCard
                key={candidate.id}
                candidate={candidate}
                activeJobId={activeJobId}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
        ) : (
          <div className="glass-panel no-candidates animate-fade-in">
            <FilterX size={44} />
            <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '1.2rem', fontWeight: 600 }}>
              Nenhum candidato encontrado
            </h3>
            <p style={{ maxWidth: '400px', fontSize: '0.9rem', marginBottom: '12px' }}>
              Não encontramos currículos correspondentes à busca por "{searchQuery}". Experimente usar termos mais amplos ou limpar os filtros.
            </p>
            <button 
              onClick={handleClearFilters}
              className="filter-badge active"
              style={{ padding: '8px 20px', fontSize: '0.85rem' }}
            >
              Limpar Filtros e Busca
            </button>
          </div>
        )}
      </main>

      {/* Candidate Drawer details sliding out */}
      <CandidateDetailDrawer
        candidate={selectedCandidate}
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        activeJobId={activeJobId}
      />
    </div>
  );
}

export default App;

import React, { useState } from 'react';
import { BentoGrid } from './components/BentoGrid';
import { HeroCard } from './components/HeroCard';
import { TechStackCard } from './components/TechStackCard';
import { ToolsCard } from './components/ToolsCard';
import { LinksCard } from './components/LinksCard';
import { ProjectsCard } from './components/ProjectsCard';
import { ProjectsPage } from './components/ProjectsPage';

function App() {
  const [page, setPage] = useState('home'); // 'home' or 'projects'

  return (
    <main className="min-h-screen flex items-center justify-center relative mx-auto max-w-5xl font-spaceGrotesk">
      <div className="flex items-center justify-center max-sm:flex-col sm:flex-row bg-transparent w-full">
        {page === 'home' ? (
          <BentoGrid>
            <TechStackCard />
            <HeroCard />
            <ToolsCard />
            <LinksCard />
            <ProjectsCard onNavigate={() => setPage('projects')} />
          </BentoGrid>
        ) : (
          <ProjectsPage onBack={() => setPage('home')} />
        )}
      </div>
    </main>
  );
}

export default App;

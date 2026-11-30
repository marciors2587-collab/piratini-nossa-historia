/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { AppDownloadSection } from './components/AppDownloadSection';
import { BeyondTimeSection } from './components/BeyondTimeSection';
import { CultureSection } from './components/CultureSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ExplorerSection } from './components/ExplorerSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { HistorySection } from './components/HistorySection';
import { LandmarksSection } from './components/LandmarksSection';
import { Navbar } from './components/Navbar';
import { OntemHojeSection } from './components/OntemHojeSection';
import { ProjectAboutSection } from './components/ProjectAboutSection';
import { SecretsSection } from './components/SecretsSection';
import { TourismSection } from './components/TourismSection';
import {
  EXPLORER_POINTS,
  ONTEM_HOJE_COMPARISONS,
} from './data/piratiniData';

export default function App() {
  const [selectedLandmarkId, setSelectedLandmarkId] = useState<string | null>(
    null
  );
  const [selectedExplorerPointId, setSelectedExplorerPointId] =
    useState<string>(EXPLORER_POINTS[0].id);
  const [selectedComparisonId, setSelectedComparisonId] = useState<string>(
    ONTEM_HOJE_COMPARISONS[0].id
  );
  const [activeGalleryPlateId, setActiveGalleryPlateId] = useState<
    string | null
  >(null);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenLandmarkDossier = useCallback((landmarkId: string) => {
    setActiveGalleryPlateId(null);
    setSelectedLandmarkId(landmarkId);
  }, []);

  const handleFocusExplorerPoint = useCallback(
    (pointId: string) => {
      setSelectedLandmarkId(null);
      setActiveGalleryPlateId(null);
      setSelectedExplorerPointId(pointId);
      scrollToSection('explorador');
    },
    [scrollToSection]
  );

  const handleOpenComparison = useCallback(
    (comparisonId: string) => {
      setSelectedLandmarkId(null);
      setActiveGalleryPlateId(null);
      setSelectedComparisonId(comparisonId);
      scrollToSection('ontem-e-hoje');
    },
    [scrollToSection]
  );

  const handleInspectGalleryPlate = useCallback(
    (plateId: string) => {
      setSelectedLandmarkId(null);
      setActiveGalleryPlateId(plateId);
      scrollToSection('galeria');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen bg-[#0A110C] text-[#F2F4F0] flex flex-col pb-[62px] lg:pb-0">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#42D392] focus:text-[#07160E] focus:rounded-full focus:text-xs focus:font-semibold"
      >
        Ir para o conteúdo principal
      </a>

      <Navbar />

      <main id="conteudo-principal" className="flex-1">
        <ErrorBoundary>
          <HeroSection />
          <ProjectAboutSection />
          <HistorySection />
          <BeyondTimeSection onOpenLandmarkDossier={handleOpenLandmarkDossier} />
          <OntemHojeSection
            selectedComparisonId={selectedComparisonId}
            onSelectComparisonId={setSelectedComparisonId}
            onOpenLandmarkDossier={handleOpenLandmarkDossier}
            onFocusExplorerPoint={handleFocusExplorerPoint}
          />
          <LandmarksSection
            selectedLandmarkId={selectedLandmarkId}
            onSelectLandmarkId={setSelectedLandmarkId}
            onFocusExplorerPoint={handleFocusExplorerPoint}
          />
          <ExplorerSection
            selectedPointId={selectedExplorerPointId}
            onSelectPointId={setSelectedExplorerPointId}
            onOpenLandmarkDossier={handleOpenLandmarkDossier}
            onInspectGalleryPlate={handleInspectGalleryPlate}
          />
          <GallerySection
            activePlateId={activeGalleryPlateId}
            onActivePlateIdChange={setActiveGalleryPlateId}
            onOpenLandmarkDossier={handleOpenLandmarkDossier}
            onFocusExplorerPoint={handleFocusExplorerPoint}
            onOpenComparison={handleOpenComparison}
          />
          <SecretsSection onOpenLandmarkDossier={handleOpenLandmarkDossier} />
          <CultureSection />
          <TourismSection />
          <AppDownloadSection />
        </ErrorBoundary>
      </main>

      <Footer />
    </div>
  );
}

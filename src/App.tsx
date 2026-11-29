/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useCallback, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import {
  EXPLORER_POINTS,
  ONTEM_HOJE_COMPARISONS,
} from './data/piratiniData';

const AndroidAppSection = lazy(() =>
  import('./components/AndroidAppSection').then((m) => ({ default: m.AndroidAppSection }))
);
const BeyondTimeSection = lazy(() =>
  import('./components/BeyondTimeSection').then((m) => ({ default: m.BeyondTimeSection }))
);
const CultureSection = lazy(() =>
  import('./components/CultureSection').then((m) => ({ default: m.CultureSection }))
);
const ExplorerSection = lazy(() =>
  import('./components/ExplorerSection').then((m) => ({ default: m.ExplorerSection }))
);
const GallerySection = lazy(() =>
  import('./components/GallerySection').then((m) => ({ default: m.GallerySection }))
);
const HistorySection = lazy(() =>
  import('./components/HistorySection').then((m) => ({ default: m.HistorySection }))
);
const LandmarksSection = lazy(() =>
  import('./components/LandmarksSection').then((m) => ({ default: m.LandmarksSection }))
);
const OntemHojeSection = lazy(() =>
  import('./components/OntemHojeSection').then((m) => ({ default: m.OntemHojeSection }))
);
const ProjectAboutSection = lazy(() =>
  import('./components/ProjectAboutSection').then((m) => ({ default: m.ProjectAboutSection }))
);
const SecretsSection = lazy(() =>
  import('./components/SecretsSection').then((m) => ({ default: m.SecretsSection }))
);
const TourismSection = lazy(() =>
  import('./components/TourismSection').then((m) => ({ default: m.TourismSection }))
);

function SectionFallback() {
  return (
    <div
      className="min-h-[180px] flex items-center justify-center bg-[#070A09]"
      role="status"
      aria-live="polite"
    >
      <span className="text-xs tracking-widest text-[#C9A86A]">
        CARREGANDO CONTEÚDO...
      </span>
    </div>
  );
}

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
    <div className="min-h-screen bg-[#070A09] text-[#EAE6DF] flex flex-col">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#C9A86A] focus:text-[#070A09] focus:text-xs focus:font-semibold"
      >
        Ir para o conteúdo principal
      </a>

      <Navbar />

      <main id="conteudo-principal" className="flex-1">
        <ErrorBoundary>
          <HeroSection />

          <Suspense fallback={<SectionFallback />}>
            <ProjectAboutSection />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <HistorySection />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <BeyondTimeSection
              onOpenLandmarkDossier={handleOpenLandmarkDossier}
            />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <OntemHojeSection
              selectedComparisonId={selectedComparisonId}
              onSelectComparisonId={setSelectedComparisonId}
              onOpenLandmarkDossier={handleOpenLandmarkDossier}
              onFocusExplorerPoint={handleFocusExplorerPoint}
            />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <LandmarksSection
              selectedLandmarkId={selectedLandmarkId}
              onSelectLandmarkId={setSelectedLandmarkId}
              onFocusExplorerPoint={handleFocusExplorerPoint}
            />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <ExplorerSection
              selectedPointId={selectedExplorerPointId}
              onSelectPointId={setSelectedExplorerPointId}
              onOpenLandmarkDossier={handleOpenLandmarkDossier}
              onInspectGalleryPlate={handleInspectGalleryPlate}
            />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <GallerySection
              activePlateId={activeGalleryPlateId}
              onActivePlateIdChange={setActiveGalleryPlateId}
              onOpenLandmarkDossier={handleOpenLandmarkDossier}
              onFocusExplorerPoint={handleFocusExplorerPoint}
              onOpenComparison={handleOpenComparison}
            />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <SecretsSection
              onOpenLandmarkDossier={handleOpenLandmarkDossier}
            />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <CultureSection />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <TourismSection />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <AndroidAppSection />
          </Suspense>
        </ErrorBoundary>
      </main>

      <Footer />
    </div>
  );
}
0

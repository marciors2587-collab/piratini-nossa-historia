export type FrameMotif =
  | 'palacio'
  | 'museu'
  | 'garibaldi'
  | 'matriz'
  | 'conjunto'
  | 'panorama'
  | 'tradicao'
  | 'coxilhas';

export interface HistoryChapter {
  id: string;
  index: string;
  period: string;
  title: string;
  subtitle: string;
  summary: string;
  narrative: string[];
  quote: {
    text: string;
    attribution: string;
  };
  keyFact: string;
}

export interface LandmarkImage {
  src: string;
  alt: string;
  credit: string;
  caption?: string;
}

export interface HistoricLandmark {
  id: string;
  code: string;
  name: string;
  alternateName?: string;
  era: string;
  location: string;
  protection: string;
  shortDescription: string;
  fullDescription: string[];
  visitingInfo?: string;
  motif: FrameMotif;
  aspectRatio: '16:9' | '4:3' | '3:4';
  imageSrc?: string;
  imageAlt?: string;
  photoCredit?: string;
  objectPosition?: 'object-center' | 'object-top' | 'object-bottom';
  galleryImages?: LandmarkImage[];
  preservationStatus?: string;
  historicalSource?: string;
  explorerPointId?: string;
  coordinates?: ConfirmedCoordinates;
  // Etapa 2: Dossiê Histórico enriquecido
  architecture: string;
  culturalImportance: string;
  documentedCuriosities: string[];
  relatedLandmarkIds: string[];
}

export type GalleryCategory =
  | 'todas'
  | 'historicas'
  | 'atuais'
  | 'sobrados'
  | 'arquitetura'
  | 'patrimonio'
  | 'igrejas'
  | 'museus'
  | 'ruas-pracas'
  | 'paisagens'
  | 'cultura';

export type GalleryIdentificationStatus = 'identificada' | 'em-identificacao';

export interface GalleryPlate {
  id: string;
  plateNumber: string;
  title: string;
  category: Exclude<GalleryCategory, 'todas'>;
  tags: Exclude<GalleryCategory, 'todas'>[];
  categoryLabel: string;
  location: string;
  eraOrYear?: string;
  caption: string;
  archivalNote: string;
  motif: FrameMotif;
  span?: 'featured' | 'standard';
  identificationStatus: GalleryIdentificationStatus;
  imageSrc?: string;
  imageAlt?: string;
  photoCredit?: string;
  objectPosition?: 'object-center' | 'object-top' | 'object-bottom';
  relatedLandmarkId?: string;
  relatedExplorerPointId?: string;
  relatedComparisonId?: string;
}

export interface CulturalTradition {
  id: string;
  index: string;
  title: string;
  origin: string;
  description: string;
  highlights: string[];
  motif: FrameMotif;
  imageSrc?: string;
  imageAlt?: string;
  photoCredit?: string;
}

export interface ItineraryStop {
  step: string;
  title: string;
  context: string;
  focus: string;
}

// Etapa 2: Piratini Além do Tempo & Linha do Tempo Interativa
export interface HistoricalCharacter {
  id: string;
  name: string;
  role: string;
  connectionToPiratini: string;
  imageSrc?: string;
  imageAlt?: string;
  photoCredit?: string;
}

export interface TimelinePeriod {
  id: string;
  yearLabel: string;
  eraTitle: string;
  context: string;
  events: string[];
  characters: HistoricalCharacter[];
  relatedLandmarkIds: string[];
  stories: string;
  frameMotif: FrameMotif;
  frameCaption: string;
  imageSrc?: string;
  imageAlt?: string;
  photoCredit?: string;
}

// Etapa 2: Piratini Ontem e Hoje
export interface OntemHojeComparison {
  id: string;
  landmarkId: string;
  title: string;
  location: string;
  yesterdayYear: string;
  yesterdayContext: string;
  yesterdayImageSrc?: string;
  yesterdayImageAlt?: string;
  yesterdayPhotoCredit?: string;
  todayYear: string;
  todayContext: string;
  todayImageSrc?: string;
  todayImageAlt?: string;
  todayPhotoCredit?: string;
  motif: FrameMotif;
  archivalStatusNote: string;
}

// Etapa 2: Você Sabia? — Segredos de Piratini
export type SecretStatus = 'documentado' | 'curadoria';

export interface PiratiniSecret {
  id: string;
  code: string;
  status: SecretStatus;
  category: string;
  question: string;
  teaser: string;
  revealText: string;
  sourceNote: string;
  relatedLandmarkId?: string;
}

// Etapa 3: Explorador de Piratini (Mapa, Filtros, Lista Sincronizada e Roteiros)
export type ExplorerCategory =
  | 'todos'
  | 'patrimonio'
  | 'museus'
  | 'arquitetura'
  | 'cultura'
  | 'paisagens'
  | 'turismo';

export interface ConfirmedCoordinates {
  lat: number;
  lng: number;
  source: string;
}

export interface ExplorerPoint {
  id: string;
  landmarkId?: string; // Conecta ao dossiê existente sem duplicar fichas
  galleryPlateId?: string; // Conecta à prancha da galeria fotográfica
  sectionAnchor?: string; // Link opcional para seção existente quando não há dossiê individual
  name: string;
  addressOrArea: string;
  description: string;
  historicalContext: string;
  categories: Exclude<ExplorerCategory, 'todos'>[];
  primaryCategoryLabel: string;
  motif: FrameMotif;
  coordinateStatus: 'confirmada' | 'pendente';
  coordinates?: ConfirmedCoordinates;
  pendingReason?: string;
  imageSrc?: string;
  imageAlt?: string;
  photoCredit?: string;
  objectPosition?: 'object-center' | 'object-top' | 'object-bottom';
}

export interface ExplorerRoute {
  id: string;
  title: string;
  categoryLabel: string;
  summary: string;
  pointIds: string[];
  verificationNote: string;
}

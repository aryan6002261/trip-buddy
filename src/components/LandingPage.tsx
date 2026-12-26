import React, { useState, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Calculator,
  Calendar,
  CloudSun,
  Compass,
  Gem,
  Globe,
  Headphones,
  Map as MapIcon,
  MapPin,
  Menu,
  MessageSquare,
  Navigation,
  PiggyBank,
  Route,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Wallet,
  Wand2,
  X,
} from 'lucide-react';
import { CockpitTab, TripWorkspace, WorkspaceMode } from '../types';

export type PlannerWidgetMode = 'itinerary' | 'budget' | 'live';

export interface LandingLaunchPayload {
  prompt: string;
  destination: string;
  dates: string;
  travelersLabel: string;
  travelersCount: number;
  targetTab: CockpitTab;
  workspaceMode: WorkspaceMode;
}

interface DestinationItem {
  id: string;
  name: string;
  country: string;
  rating: string;
  image: string;
  prompt: string;
  dates: string;
  travelers: string;
  alt: string;
}

const DESTINATIONS: DestinationItem[] = [
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    rating: '4.8',
    image: '/images/dest-santorini.jpg',
    prompt: '5 days in Santorini for cliffside sunset walks, local tavernas, volcanic beaches & boat tour',
    dates: 'Jun 10 – Jun 15',
    travelers: '2 Adults',
    alt: 'Santorini, Greece cliffside whitewashed buildings and blue domes at dusk',
  },
  {
    id: 'kyoto',
    name: 'Kyoto',
    country: 'Japan',
    rating: '4.9',
    image: '/images/dest-kyoto.jpg',
    prompt: '6 days in Kyoto for quiet temples, specialty coffee shops, bamboo groves & hidden alleyways',
    dates: 'Oct 14 – Oct 20',
    travelers: '2 Adults',
    alt: 'Kyoto, Japan wooden pagoda silhouetted at dusk',
  },
  {
    id: 'swiss-alps',
    name: 'Swiss Alps',
    country: 'Switzerland',
    rating: '4.8',
    image: '/images/dest-swiss-alps.jpg',
    prompt: '5 days in the Swiss Alps for scenic rail routes, turquoise lakes & relaxed alpine hikes',
    dates: 'Jul 08 – Jul 13',
    travelers: '2 Adults',
    alt: 'Swiss Alps turquoise alpine lake reflecting mountain peaks',
  },
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    rating: '4.9',
    image: '/images/dest-bali.jpg',
    prompt: '7 days in Bali for coastal hikes, hidden cafes & sunset temples',
    dates: 'May 20 – May 27',
    travelers: '2 Adults',
    alt: 'Bali, Indonesia coastal cliffs at sunset',
  },
  {
    id: 'lisbon',
    name: 'Lisbon',
    country: 'Portugal',
    rating: '4.8',
    image: '/images/dest-lisbon.jpg',
    prompt: '5 days in Lisbon for hilltop viewpoints, pastel de nata spots, trams & Alfama backstreets',
    dates: 'Sep 12 – Sep 17',
    travelers: '2 Adults',
    alt: 'Lisbon, Portugal terracotta rooftops and river at twilight',
  },
];

interface LandingPageProps {
  activeTrip: TripWorkspace | null;
  savedTripsCount: number;
  hasActivePlan: boolean;
  activeModelLabel: string;
  onLaunchFromWidget: (payload: LandingLaunchPayload) => void;
  onOpenWorkspace: (tab?: CockpitTab, mode?: WorkspaceMode) => void;
}

function parseTravelersCount(label: string): number {
  const match = label.match(/\d+/);
  if (!match) return 2;
  const parsed = parseInt(match[0], 10);
  return Number.isFinite(parsed) && parsed > 0 ? Math.min(20, parsed) : 2;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  activeTrip,
  savedTripsCount,
  hasActivePlan,
  activeModelLabel,
  onLaunchFromWidget,
  onOpenWorkspace,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [widgetMode, setWidgetMode] = useState<PlannerWidgetMode>('itinerary');
  const [prompt, setPrompt] = useState('7 days in Bali for coastal hikes, hidden cafes & sunset temples');
  const [destination, setDestination] = useState('Bali, Indonesia');
  const [dates, setDates] = useState('May 20 – May 27');
  const [travelers, setTravelers] = useState('2 Adults');
  const [destOffset, setDestOffset] = useState(0);
  const [highlightedDestId, setHighlightedDestId] = useState<string>('bali');
  const [widgetPulse, setWidgetPulse] = useState(false);

  const promptInputRef = useRef<HTMLInputElement>(null);
  const widgetRef = useRef<HTMLElement>(null);

  const maxOffset = Math.max(0, DESTINATIONS.length - 4);
  const visibleDestinations = DESTINATIONS.slice(destOffset, destOffset + 4);

  const focusPlannerWidget = () => {
    widgetRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setWidgetPulse(true);
    setTimeout(() => {
      promptInputRef.current?.focus();
    }, 280);
    setTimeout(() => setWidgetPulse(false), 1100);
  };

  const handleSelectDestination = (dest: DestinationItem) => {
    setDestination(`${dest.name}, ${dest.country}`);
    setPrompt(dest.prompt);
    setDates(dest.dates);
    setTravelers(dest.travelers);
    setHighlightedDestId(dest.id);
    focusPlannerWidget();
  };

  const handleModeTab = (mode: PlannerWidgetMode) => {
    setWidgetMode(mode);
    if (mode === 'budget' && !prompt.toLowerCase().includes('budget')) {
      setPrompt((prev) => `${prev.replace(/\.$/, '')} — audit realistic costs & budget`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanDest = destination.trim() || 'Bali, Indonesia';
    const cleanPrompt = prompt.trim() || `Plan a trip to ${cleanDest}`;
    const cleanDates = dates.trim();
    const cleanTravelers = travelers.trim() || '2 Adults';

    const targetTab: CockpitTab =
      widgetMode === 'budget' ? 'budget' : widgetMode === 'live' ? 'live' : 'itinerary';
    const workspaceMode: WorkspaceMode = widgetMode === 'live' ? 'live' : 'planning';

    onLaunchFromWidget({
      prompt: cleanPrompt,
      destination: cleanDest,
      dates: cleanDates,
      travelersLabel: cleanTravelers,
      travelersCount: parseTravelersCount(cleanTravelers),
      targetTab,
      workspaceMode,
    });
  };

  const ctaText =
    widgetMode === 'budget'
      ? 'Audit Trip Budget'
      : widgetMode === 'live'
      ? 'Open Live Copilot'
      : 'Generate My Trip';

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased">
      {/* HERO SECTION */}
      <div className="relative min-h-screen flex flex-col justify-between overflow-hidden">
        {/* Background Destination Photography + Dark Teal Scrims */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="/images/hero-coast.jpg"
            alt="Aerial view of dramatic coastal sea stacks and turquoise ocean bay at sunset"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface/95 via-surface/60 to-surface/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/25 to-surface/60" />
        </div>

        {/* Subtle Animated Map Routes & Location Pins */}
        <svg
          className="absolute inset-0 w-full h-full z-10 pointer-events-none opacity-80 hidden md:block"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path
            d="M 650 220 Q 760 230 795 360"
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="1.75"
            strokeDasharray="6 6"
            className="animate-route-dash"
          />
          <path
            d="M 635 555 Q 720 675 875 725"
            stroke="#6EE7B7"
            strokeOpacity="0.65"
            strokeWidth="1.75"
            strokeDasharray="6 6"
            className="animate-route-dash"
          />
          <g transform="translate(638, 210) rotate(-14)">
            <path d="M2 12L22 2L16 22L12 14L2 12Z" fill="#FFFFFF" fillOpacity="0.88" />
          </g>
          <g transform="translate(617, 515)">
            <circle cx="18" cy="40" r="14" fill="#6EE7B7" fillOpacity="0.22" />
            <path
              d="M18 0C8.06 0 0 8.06 0 18C0 31.5 18 44 18 44C18 44 36 31.5 36 18C36 8.06 27.94 0 18 0ZM18 24.5C14.41 24.5 11.5 21.59 11.5 18C11.5 14.41 14.41 11.5 18 11.5C21.59 11.5 24.5 14.41 24.5 18C24.5 21.59 21.59 24.5 18 24.5Z"
              fill="#6EE7B7"
            />
          </g>
        </svg>

        {/* Top Navigation */}
        <header className="relative z-30 w-full max-w-7xl mx-auto px-6 pt-6 pb-4">
          <nav className="flex items-center justify-between gap-4" aria-label="Primary navigation">
            {/* Brand Logo */}
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-3 group shrink-0"
            >
              <div className="w-10 h-10 rounded-[12px] bg-surface-container/80 border border-outline backdrop-blur-md flex items-center justify-center text-primary group-hover:border-primary transition-colors">
                <Compass className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col">
                <span className="font-headline text-[18px] font-semibold leading-tight text-on-surface tracking-wide">
                  TRIPBUDDY
                </span>
                <span className="font-label text-[11px] font-semibold text-on-surface-variant uppercase tracking-[0.14em]">
                  AI TRAVEL COPILOT
                </span>
              </div>
            </a>

            {/* Center Links (Desktop) */}
            <div className="hidden lg:flex items-center gap-8">
              <a
                href="#destinations"
                className="font-label text-[14px] font-semibold text-on-surface hover:text-primary transition-colors"
              >
                Explore
              </a>
              <button
                type="button"
                onClick={() => onOpenWorkspace('discover', 'planning')}
                className="font-label text-[14px] font-semibold text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                Discover
              </button>
              <button
                type="button"
                onClick={() => onOpenWorkspace('itinerary', 'planning')}
                className="font-label text-[14px] font-semibold text-on-surface-variant hover:text-primary transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>My Trips</span>
                {savedTripsCount > 0 && hasActivePlan && (
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30 tabular-nums">
                    {savedTripsCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => onOpenWorkspace('live', 'live')}
                className="font-label text-[14px] font-semibold text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                Live Companion
              </button>
              <a
                href="#about"
                className="font-label text-[14px] font-semibold text-on-surface-variant hover:text-primary transition-colors"
              >
                About
              </a>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Search destinations"
                onClick={focusPlannerWidget}
                className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container/70 border border-outline text-on-surface backdrop-blur-md hover:bg-surface-container-high hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-container/70 border border-outline backdrop-blur-md text-on-surface-variant">
                <Globe className="w-4 h-4 text-primary" aria-hidden="true" />
                <span className="font-label text-[12px] font-semibold text-on-surface">EN</span>
              </div>

              <button
                type="button"
                onClick={() => onOpenWorkspace('itinerary', 'planning')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-[14px] font-semibold hover:bg-tertiary hover:text-on-tertiary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors shrink-0 cursor-pointer"
              >
                <span>Plan Your Trip</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container/80 border border-outline text-on-surface backdrop-blur-md cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </nav>

          {/* Mobile Drawer Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-4 rounded-[20px] bg-surface-container/95 border border-outline backdrop-blur-xl p-4 flex flex-col gap-1 shadow-2xl">
              <a
                href="#destinations"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-[8px] font-label text-[14px] font-semibold text-on-surface hover:bg-surface-container-high"
              >
                Explore
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWorkspace('discover', 'planning');
                }}
                className="text-left px-3 py-2.5 rounded-[8px] font-label text-[14px] font-semibold text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface cursor-pointer"
              >
                Discover
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWorkspace('itinerary', 'planning');
                }}
                className="text-left px-3 py-2.5 rounded-[8px] font-label text-[14px] font-semibold text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface cursor-pointer"
              >
                My Trips
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWorkspace('live', 'live');
                }}
                className="text-left px-3 py-2.5 rounded-[8px] font-label text-[14px] font-semibold text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface cursor-pointer"
              >
                Live Companion
              </button>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-[8px] font-label text-[14px] font-semibold text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
              >
                About
              </a>
            </div>
          )}
        </header>

        {/* Main Hero Content Split */}
        <main
          id="top"
          className="relative z-20 w-full max-w-7xl mx-auto px-6 py-6 lg:py-10 flex-1 flex items-center"
        >
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Editorial Headline & CTAs */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="inline-flex items-center gap-3">
                <span className="w-8 h-0.5 bg-primary rounded-full" aria-hidden="true" />
                <span className="font-label text-[12px] font-semibold uppercase tracking-[0.14em] text-primary">
                  YOUR AI TRAVEL COPILOT
                </span>
              </div>

              <h1 className="font-display text-[44px] leading-[48px] sm:text-[56px] sm:leading-[60px] lg:text-[64px] lg:leading-[68px] font-semibold tracking-[-0.75px] text-on-surface text-balance max-w-xl">
                Every Journey, Perfectly Planned.
              </h1>

              <p className="font-body text-[16px] leading-[25px] text-on-surface-variant max-w-prose text-pretty">
                Experience autonomous AI itineraries crafted around your pace, transparent budget
                reality checks, and real-time travel assistance from takeoff to hidden local gems.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenWorkspace('itinerary', 'planning')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary text-on-primary font-label text-[14px] font-semibold hover:bg-tertiary hover:text-on-tertiary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors cursor-pointer"
                >
                  <span>Start Planning</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#features"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-surface-container/75 border border-outline text-on-surface font-label text-[14px] font-semibold backdrop-blur-md hover:bg-surface-container-high hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span>Explore Features</span>
                </a>
              </div>

              {hasActivePlan && activeTrip && (
                <button
                  type="button"
                  onClick={() => onOpenWorkspace('itinerary', activeTrip.mode)}
                  className="self-start inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-surface-container/70 border border-primary/35 backdrop-blur-md text-xs text-on-surface-variant hover:text-on-surface hover:border-primary transition-colors cursor-pointer"
                >
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" aria-hidden="true" />
                  <span>
                    Resume <strong className="text-on-surface font-semibold">{activeTrip.title}</strong>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Right Column: Floating Glassmorphism AI Trip-Planning Widget */}
            <div className="lg:col-span-5 flex justify-start lg:justify-end">
              <article
                ref={widgetRef}
                id="planner-widget"
                className={`w-full max-w-md rounded-[24px] bg-surface-container/80 border backdrop-blur-xl p-6 flex flex-col gap-4 shadow-2xl transition-all ${
                  widgetPulse
                    ? 'border-primary shadow-[0_0_0_4px_rgba(110,231,183,0.18)]'
                    : 'border-outline'
                }`}
              >
                <header className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-title text-[18px] font-semibold leading-[24px] text-on-surface">
                      Where to next?
                    </h2>
                    <p className="font-body text-[12px] leading-[18px] text-on-surface-variant">
                      Describe your dream trip to TripBuddy AI
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-high border border-outline text-primary font-label text-[11px] font-semibold shrink-0 max-w-[140px] truncate">
                    <Bot className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">
                      {activeModelLabel.replace(/^Gemini\s*/i, 'Gemini ') || 'Gemini AI'}
                    </span>
                  </span>
                </header>

                {/* Mode Tabs */}
                <div
                  className="grid grid-cols-3 gap-1 p-1 rounded-[12px] bg-surface-container-low/90 border border-outline-variant"
                  role="tablist"
                  aria-label="Planning mode"
                >
                  {([
                    { id: 'itinerary', label: 'Itinerary', icon: Route },
                    { id: 'budget', label: 'Budget', icon: Wallet },
                    { id: 'live', label: 'Copilot', icon: Compass },
                  ] as const).map((tab) => {
                    const Icon = tab.icon;
                    const active = widgetMode === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleModeTab(tab.id)}
                        className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-[8px] font-label text-[12px] font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-surface-container-high text-primary'
                            : 'text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Conversational AI Form */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-[12px] font-semibold text-on-surface-variant">
                      Conversational prompt
                    </span>
                    <div className="relative flex items-center">
                      <span
                        aria-hidden="true"
                        className="absolute left-3 text-primary pointer-events-none"
                      >
                        <MessageSquare className="w-4 h-4" />
                      </span>
                      <input
                        ref={promptInputRef}
                        id="ai-prompt-input"
                        type="text"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Ask TripBuddy anything..."
                        className="w-full rounded-[12px] bg-surface-container-low/90 border border-outline pl-10 pr-4 py-2.5 font-body text-[14px] text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                      />
                    </div>
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="font-label text-[12px] font-semibold text-on-surface-variant">
                      Destination
                    </span>
                    <div className="relative flex items-center">
                      <span
                        aria-hidden="true"
                        className="absolute left-3 text-primary pointer-events-none"
                      >
                        <MapPin className="w-4 h-4" />
                      </span>
                      <input
                        id="destination-input"
                        type="text"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder="City, country, or region"
                        className="w-full rounded-[12px] bg-surface-container-low/90 border border-outline pl-10 pr-4 py-2.5 font-body text-[14px] text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                      />
                    </div>
                  </label>

                  <div className="grid grid-cols-2 gap-2.5">
                    <label className="flex flex-col gap-1">
                      <span className="font-label text-[12px] font-semibold text-on-surface-variant">
                        Travel dates
                      </span>
                      <div className="relative flex items-center">
                        <span
                          aria-hidden="true"
                          className="absolute left-3 text-primary pointer-events-none"
                        >
                          <Calendar className="w-4 h-4" />
                        </span>
                        <input
                          id="dates-input"
                          type="text"
                          value={dates}
                          onChange={(e) => setDates(e.target.value)}
                          placeholder="Flexible"
                          className="w-full rounded-[12px] bg-surface-container-low/90 border border-outline pl-9 pr-2.5 py-2.5 font-mono text-[12px] text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none tabular-nums"
                        />
                      </div>
                    </label>

                    <label className="flex flex-col gap-1">
                      <span className="font-label text-[12px] font-semibold text-on-surface-variant">
                        Travelers
                      </span>
                      <div className="relative flex items-center">
                        <span
                          aria-hidden="true"
                          className="absolute left-3 text-primary pointer-events-none"
                        >
                          <Users className="w-4 h-4" />
                        </span>
                        <input
                          id="travelers-input"
                          type="text"
                          value={travelers}
                          onChange={(e) => setTravelers(e.target.value)}
                          placeholder="2 Adults"
                          className="w-full rounded-[12px] bg-surface-container-low/90 border border-outline pl-9 pr-2.5 py-2.5 font-body text-[14px] text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                        />
                      </div>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[12px] bg-primary text-on-primary font-label text-[14px] font-semibold hover:bg-tertiary hover:text-on-tertiary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors mt-1 cursor-pointer"
                  >
                    <Wand2 className="w-4 h-4" aria-hidden="true" />
                    <span>{ctaText}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </form>
              </article>
            </div>
          </div>
        </main>

        {/* Bottom Hero Row: Popular Destinations + Feature Strip */}
        <section
          id="destinations"
          className="relative z-20 w-full max-w-7xl mx-auto px-6 pb-8 pt-4"
        >
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-end">
            {/* Left: Popular Destinations */}
            <div className="xl:col-span-7 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <h2 className="font-headline text-[20px] font-semibold text-on-surface">
                    Popular Destinations
                  </h2>
                  <button
                    type="button"
                    onClick={() => onOpenWorkspace('discover', 'planning')}
                    className="font-label text-[12px] font-semibold text-primary hover:underline cursor-pointer"
                  >
                    View all
                  </button>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous destination"
                    disabled={destOffset === 0}
                    onClick={() => setDestOffset((o) => Math.max(0, o - 1))}
                    className="w-8 h-8 rounded-full bg-surface-container/80 border border-outline flex items-center justify-center text-on-surface hover:border-primary/60 disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next destination"
                    disabled={destOffset >= maxOffset}
                    onClick={() => setDestOffset((o) => Math.min(maxOffset, o + 1))}
                    className="w-8 h-8 rounded-full bg-surface-container/80 border border-outline flex items-center justify-center text-on-surface hover:border-primary/60 disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {visibleDestinations.map((dest) => {
                  const isHighlighted = highlightedDestId === dest.id;
                  return (
                    <button
                      key={dest.id}
                      type="button"
                      onClick={() => handleSelectDestination(dest)}
                      className={`group relative h-40 rounded-[16px] overflow-hidden border transition-colors flex flex-col justify-end p-3 bg-surface-container text-left cursor-pointer ${
                        isHighlighted
                          ? 'border-primary/80'
                          : 'border-outline hover:border-primary/70'
                      }`}
                    >
                      <img
                        src={dest.image}
                        alt={dest.alt}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/35 to-transparent" />
                      <div className="relative z-10 w-full flex items-end justify-between gap-1">
                        <div className="min-w-0">
                          <h3 className="font-title text-[16px] font-medium text-on-surface truncate">
                            {dest.name}
                          </h3>
                          <p className="font-body text-[12px] text-on-surface-variant truncate">
                            {dest.country}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 font-mono text-[12px] text-on-surface tabular-nums shrink-0">
                          <Star
                            className="w-3.5 h-3.5 text-primary fill-primary"
                            aria-hidden="true"
                          />
                          {dest.rating}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Premium Feature Strip */}
            <div id="live-strip" className="xl:col-span-5">
              <div className="rounded-[24px] bg-surface-container/75 border border-outline backdrop-blur-xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
                {([
                  {
                    icon: CloudSun,
                    label: 'Real-Time Weather',
                    sub: 'Open-Meteo',
                    tab: 'live' as CockpitTab,
                    mode: 'live' as WorkspaceMode,
                  },
                  {
                    icon: ShieldCheck,
                    label: 'Smart Plan B',
                    sub: 'Auto-reroute',
                    tab: 'live' as CockpitTab,
                    mode: 'live' as WorkspaceMode,
                  },
                  {
                    icon: PiggyBank,
                    label: 'Budget Tracking',
                    sub: 'Live audit',
                    tab: 'budget' as CockpitTab,
                    mode: 'planning' as WorkspaceMode,
                  },
                  {
                    icon: Headphones,
                    label: '24/7 AI Assistance',
                    sub: 'Live copilot',
                    tab: 'itinerary' as CockpitTab,
                    mode: 'planning' as WorkspaceMode,
                  },
                ]).map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => onOpenWorkspace(item.tab, item.mode)}
                      className="flex flex-col items-center text-center gap-1.5 p-2.5 rounded-[12px] hover:bg-surface-container-high/70 transition-colors cursor-pointer"
                    >
                      <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
                      <span className="font-label text-[12px] font-semibold leading-tight text-on-surface">
                        {item.label}
                      </span>
                      <span className="font-body text-[11px] text-on-surface-variant">
                        {item.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* STATISTICS BAR */}
      <section className="border-y border-outline-variant bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 items-center">
          <div className="flex flex-col gap-1 lg:border-r lg:border-outline-variant lg:pr-6">
            <span className="font-headline text-[30px] md:text-[36px] font-semibold leading-tight text-primary tabular-nums">
              120K+
            </span>
            <span className="font-body text-[14px] text-on-surface-variant">Trips Planned</span>
          </div>

          <div className="flex flex-col gap-1 lg:border-r lg:border-outline-variant lg:pr-6">
            <span className="font-headline text-[30px] md:text-[36px] font-semibold leading-tight text-primary tabular-nums">
              850+
            </span>
            <span className="font-body text-[14px] text-on-surface-variant">
              Destinations Explored
            </span>
          </div>

          <div className="flex flex-col gap-1 lg:border-r lg:border-outline-variant lg:pr-6">
            <span className="font-headline text-[30px] md:text-[36px] font-semibold leading-tight text-primary tabular-nums">
              45K+
            </span>
            <span className="font-body text-[14px] text-on-surface-variant">Happy Travelers</span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-headline text-[30px] md:text-[36px] font-semibold leading-tight text-primary tabular-nums">
                4.9
              </span>
              <span className="font-body text-[14px] text-on-surface-variant">
                AI-Powered Recommendations
              </span>
            </div>
            <div
              className="hidden sm:flex items-center gap-1 text-primary shrink-0"
              aria-label="4.9 out of 5 stars"
            >
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="w-4 h-4 fill-primary" aria-hidden="true" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRIPBUDDY CAPABILITIES SECTION */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-8 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-[12px] font-semibold uppercase tracking-[0.14em] text-primary">
              AUTONOMOUS PLATFORM
            </span>
            <h2 className="font-display text-[32px] leading-[38px] md:text-[48px] md:leading-[54px] font-semibold tracking-[-0.5px] text-on-surface text-balance">
              Built to Plan, Adapt, and Guide Every Mile.
            </h2>
          </div>
          <p className="font-body text-[14px] leading-[21px] text-on-surface-variant max-w-md text-pretty">
            Powered by Google Gemini AI, Google Maps, Tavily Search, and Open-Meteo so your
            itinerary stays sharp before and during your trip.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {([
            {
              icon: Sparkles,
              title: 'AI Planning',
              sub: 'Google Gemini AI',
              desc: 'Generates complete day-by-day itineraries tailored to your energy, travel style, and local transit windows in seconds.',
              tab: 'itinerary' as CockpitTab,
              mode: 'planning' as WorkspaceMode,
            },
            {
              icon: MapIcon,
              title: 'Interactive Maps',
              sub: 'Google Maps Routing',
              desc: 'Visualizes every stop on an interactive spatial canvas with clustered neighborhood pins and zero-backtrack walking routes.',
              tab: 'itinerary' as CockpitTab,
              mode: 'planning' as WorkspaceMode,
            },
            {
              icon: Calculator,
              title: 'Budget Reality Check',
              sub: 'Live Cost Audit',
              desc: 'Audits flights, stays, dining, and local transit against real regional pricing—surfacing smart trade-offs before you book.',
              tab: 'budget' as CockpitTab,
              mode: 'planning' as WorkspaceMode,
            },
            {
              icon: Users,
              title: 'Group Consensus',
              sub: 'Collaborative Voting',
              desc: "Balances everyone's must-see spots, dietary needs, and budget comfort into one unified schedule without endless group chats.",
              tab: 'group' as CockpitTab,
              mode: 'planning' as WorkspaceMode,
            },
            {
              icon: Navigation,
              title: 'Live Companion',
              sub: 'Open-Meteo + Real-Time',
              desc: 'Monitors live weather shifts and venue hours while you travel, instantly proposing a Smart Plan B when rain or delays hit.',
              tab: 'live' as CockpitTab,
              mode: 'live' as WorkspaceMode,
            },
            {
              icon: Gem,
              title: 'Hidden Gems',
              sub: 'Tavily Live Search',
              desc: 'Uncovers neighborhood espresso bars, quiet viewpoints, and seasonal pop-ups verified in real time beyond generic tourist lists.',
              tab: 'discover' as CockpitTab,
              mode: 'planning' as WorkspaceMode,
            },
          ]).map((cap) => {
            const Icon = cap.icon;
            return (
              <button
                key={cap.title}
                type="button"
                onClick={() => onOpenWorkspace(cap.tab, cap.mode)}
                className="group text-left h-full rounded-[24px] bg-surface-container/75 border border-outline backdrop-blur-md p-6 flex flex-col gap-4 hover:border-primary/60 hover:bg-surface-container transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-[12px] bg-surface-container-high border border-outline flex items-center justify-center text-primary shrink-0 group-hover:border-primary/50 transition-colors">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-title text-[18px] font-semibold text-on-surface">
                        {cap.title}
                      </h3>
                      <p className="font-body text-[12px] text-primary">{cap.sub}</p>
                    </div>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-on-surface-variant opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-primary transition-all shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-body text-[14px] leading-[21px] text-on-surface-variant text-pretty">
                  {cap.desc}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* FOOTER */}
      <footer id="about" className="border-t border-outline-variant bg-surface-container-low mt-auto">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <div className="w-8 h-8 rounded-[10px] bg-surface-container border border-outline flex items-center justify-center text-primary">
              <Compass className="w-4 h-4" aria-hidden="true" />
            </div>
            <span className="font-headline text-[16px] font-semibold text-on-surface">
              TripBuddy
            </span>
            <span className="font-body text-[12px] text-on-surface-variant">
              Autonomous AI Travel Agent &amp; Live Companion
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 font-label text-[12px] font-semibold text-on-surface-variant">
            <span>Google Gemini AI</span>
            <span aria-hidden="true">·</span>
            <span>Google Maps</span>
            <span aria-hidden="true">·</span>
            <span>Tavily Search</span>
            <span aria-hidden="true">·</span>
            <span>Open-Meteo</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

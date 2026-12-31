import React, { Component, useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Compass,
  ImageOff,
  Info,
  Maximize2,
  Minimize2,
  MoveHorizontal,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ROOM_SUITES, RoomInfoPin } from '../data/roomsData';
import { BRAND } from '../data/maisonData';
import { BookingContext } from './ModalsAndDrawers';
import { EightPointEmblem, Reveal } from './GeometricMark';

interface ExploreRoomsSectionProps {
  onOpenBooking: (context?: BookingContext) => void;
  onOpenConcierge: (prefill?: string) => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 1.75;
const PAN_RANGE_PX = 18;
const FALLBACK_ROOM_IMAGE = BRAND.heroImage;

type LoadStatus = 'idle' | 'loading' | 'loaded' | 'fallback' | 'error';

interface ViewerBoundaryState {
  hasError: boolean;
}

class ViewerErrorBoundary extends Component<
  { children: React.ReactNode; onReset: () => void },
  ViewerBoundaryState
> {
  state: ViewerBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ViewerBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error('[ExploreRooms] Viewer render error:', error);
  }

  handleReset = () => {
    this.setState({ hasError: false });
    this.props.onReset();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/10] bg-sand border border-stone-line flex flex-col items-center justify-center p-8 text-center">
          <img
            src={FALLBACK_ROOM_IMAGE}
            alt="DAR SAKINA sunlit courtyard sanctuary fallback"
            className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
          />
          <div className="relative z-10 max-w-md bg-ivory/95 border border-champagne/60 p-6 space-y-3">
            <AlertCircle className="w-6 h-6 text-terracotta mx-auto" />
            <h3 className="font-display text-2xl text-ink">
              Room preview paused
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Something interrupted the interactive room viewer. You can safely reset
              the preview below.
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="min-h-[44px] px-5 bg-sage text-ivory text-xs font-medium hover:bg-sage-deep transition-colors cursor-pointer"
            >
              Restore Preview
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export function ExploreRoomsSection({
  onOpenBooking,
  onOpenConcierge,
}: ExploreRoomsSectionProps) {
  const [activeSuiteId, setActiveSuiteId] = useState(ROOM_SUITES[0].id);
  const [activeViewpointId, setActiveViewpointId] = useState(
    ROOM_SUITES[0].viewpoints[0].id
  );
  const [isInView, setIsInView] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [activePin, setActivePin] = useState<RoomInfoPin | null>(null);
  const [zoom, setZoom] = useState(1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fallbackFullscreen, setFallbackFullscreen] = useState(false);

  const [loadStatus, setLoadStatus] = useState<LoadStatus>('idle');
  const [activeSrc, setActiveSrc] = useState<string>(
    ROOM_SUITES[0].viewpoints[0].image
  );
  const [retryCount, setRetryCount] = useState(0);
  const [failedThumbIds, setFailedThumbIds] = useState<Record<string, boolean>>({});

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    startPanX: number;
    startPanY: number;
    vx: number;
    vy: number;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    startPanX: 0,
    startPanY: 0,
    vx: 0,
    vy: 0,
  });
  const rafRef = useRef<number | null>(null);
  const panRef = useRef({ x: 0, y: 0 });
  const transitionTimerRef = useRef<number | null>(null);
  const revealTimerRef = useRef<number | null>(null);

  const activeSuite =
    ROOM_SUITES.find((suite) => suite.id === activeSuiteId) || ROOM_SUITES[0];
  const activeViewpoint =
    activeSuite.viewpoints.find((vp) => vp.id === activeViewpointId) ||
    activeSuite.viewpoints[0];

  // Lazily activate image loading only once the visitor scrolls near Explore the Rooms
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Load only the currently selected room viewpoint image
  useEffect(() => {
    if (!isInView) return;
    setActiveSrc(activeViewpoint.image);
    setLoadStatus('loading');
  }, [activeViewpoint.id, activeViewpoint.image, isInView, retryCount]);

  useEffect(() => {
    panRef.current = { x: panX, y: panY };
  }, [panX, panY]);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
      if (revealTimerRef.current) window.clearTimeout(revealTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!fallbackFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFallbackFullscreen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [fallbackFullscreen]);

  const clampPan = (val: number) => Math.max(-1, Math.min(1, val));

  const switchViewpoint = useCallback((nextId: string) => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setActivePin(null);
    setIsInView(true);
    setIsTransitioning(true);
    if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
    if (revealTimerRef.current) window.clearTimeout(revealTimerRef.current);
    transitionTimerRef.current = window.setTimeout(() => {
      setActiveViewpointId(nextId);
      setPanX(0);
      setPanY(0);
      setZoom(1);
      revealTimerRef.current = window.setTimeout(() => setIsTransitioning(false), 40);
    }, 160);
  }, []);

  const handleSelectSuite = (suiteId: string) => {
    if (suiteId === activeSuiteId) return;
    const suite = ROOM_SUITES.find((s) => s.id === suiteId);
    if (!suite) return;
    setActivePin(null);
    setIsInView(true);
    setIsTransitioning(true);
    if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
    if (revealTimerRef.current) window.clearTimeout(revealTimerRef.current);
    transitionTimerRef.current = window.setTimeout(() => {
      setActiveSuiteId(suite.id);
      setActiveViewpointId(suite.viewpoints[0].id);
      setPanX(0);
      setPanY(0);
      setZoom(1);
      revealTimerRef.current = window.setTimeout(() => setIsTransitioning(false), 40);
    }, 160);
  };

  const handleResetView = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setZoom(1);
    setPanX(0);
    setPanY(0);
    setActivePin(null);
  };

  const handleZoomChange = (delta: number) => {
    setHasInteracted(true);
    setZoom((prev) =>
      Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Number((prev + delta).toFixed(2))))
    );
  };

  const handleToggleFullscreen = async () => {
    if (fallbackFullscreen) {
      setFallbackFullscreen(false);
      return;
    }
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        setIsFullscreen(false);
      }
      return;
    }
    const el = stageRef.current;
    if (el && typeof el.requestFullscreen === 'function') {
      try {
        await el.requestFullscreen();
        return;
      } catch {
        setFallbackFullscreen(true);
        return;
      }
    }
    setFallbackFullscreen(true);
  };

  const handleImageLoad = () => {
    setLoadStatus((prev) => (prev === 'fallback' ? 'fallback' : 'loaded'));
  };

  const handleImageError = () => {
    if (activeSrc !== FALLBACK_ROOM_IMAGE) {
      setActiveSrc(FALLBACK_ROOM_IMAGE);
      setLoadStatus('fallback');
    } else {
      setLoadStatus('error');
    }
  };

  const handleRetryImage = () => {
    setRetryCount((c) => c + 1);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setHasInteracted(true);
    setIsDragging(true);
    pointerRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      startPanX: panRef.current.x,
      startPanY: panRef.current.y,
      vx: 0,
      vy: 0,
    };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Some touch/trackpad browsers ignore capture on synthetic events.
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerRef.current.active || pointerRef.current.pointerId !== e.pointerId) return;
    const width = stageRef.current?.clientWidth || 800;
    const height = stageRef.current?.clientHeight || 500;
    const dx = e.clientX - pointerRef.current.startX;
    const dy = e.clientY - pointerRef.current.startY;
    const sensitivityX = 2.6 / Math.max(width, 320);
    const sensitivityY = 2.2 / Math.max(height, 260);

    const nextX = clampPan(pointerRef.current.startPanX - dx * sensitivityX);
    const nextY = clampPan(pointerRef.current.startPanY - dy * sensitivityY);

    pointerRef.current.vx = -(e.clientX - pointerRef.current.lastX) * sensitivityX;
    pointerRef.current.vy = -(e.clientY - pointerRef.current.lastY) * sensitivityY;
    pointerRef.current.lastX = e.clientX;
    pointerRef.current.lastY = e.clientY;

    setPanX(nextX);
    setPanY(nextY);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerRef.current.pointerId !== e.pointerId) return;
    pointerRef.current.active = false;
    pointerRef.current.pointerId = null;
    setIsDragging(false);

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors when pointer capture already ended.
    }

    let vx = pointerRef.current.vx;
    let vy = pointerRef.current.vy;
    const step = () => {
      vx *= 0.91;
      vy *= 0.91;
      if (Math.abs(vx) < 0.0008 && Math.abs(vy) < 0.0008) {
        rafRef.current = null;
        return;
      }
      setPanX((prev) => clampPan(prev + vx));
      setPanY((prev) => clampPan(prev + vy));
      rafRef.current = requestAnimationFrame(step);
    };
    if (Math.abs(vx) > 0.001 || Math.abs(vy) > 0.001) {
      rafRef.current = requestAnimationFrame(step);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setHasInteracted(true);
      setPanX((prev) => clampPan(prev - 0.14));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setHasInteracted(true);
      setPanX((prev) => clampPan(prev + 0.14));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHasInteracted(true);
      setPanY((prev) => clampPan(prev - 0.14));
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHasInteracted(true);
      setPanY((prev) => clampPan(prev + 0.14));
    }
  };

  const extraScaleX = 1 + PAN_RANGE_PX / 100;
  const effectiveScale = extraScaleX * zoom;
  const maxTranslateXPercent = ((effectiveScale - 1) / effectiveScale) * 50 * 0.96;
  const maxTranslateYPercent = ((effectiveScale - 1) / effectiveScale) * 50 * 0.92;
  const translateXPercent = -panX * maxTranslateXPercent;
  const translateYPercent = -panY * maxTranslateYPercent;
  const expanded = isFullscreen || fallbackFullscreen;
  const lookPercent = Math.round(((panX + 1) / 2) * 100);

  return (
    <section
      id="rooms"
      ref={sectionRef}
      className="py-20 sm:py-24 lg:py-32 bg-ivory border-t border-stone-line zellige-soft"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.18em] text-terracotta mb-3">
                Explore the Rooms
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-ink leading-[1.08] mb-4">
                Step Inside Our Suite Concepts
              </h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                Drag across each sunlit room preview, zoom in on natural stone and lime
                plaster details, and follow the viewpoints from bedroom to bath alcove and
                terrace.
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-2">
              <p className="text-xs tracking-[0.1em] text-sage-deep">
                Interactive Panoramic Preview (Demo)
              </p>
              <p className="text-xs text-ink-soft max-w-xs lg:text-right leading-relaxed">
                Guided wide editorial photography — not true 360° equirectangular capture.
                No room rates or live availability listed.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Suite Selector Tabs */}
        <div
          role="tablist"
          aria-label="Select a suite concept"
          className="grid grid-cols-1 sm:grid-cols-3 border border-stone-line bg-mist/60 mb-6 sm:mb-8"
        >
          {ROOM_SUITES.map((suite) => {
            const selected = suite.id === activeSuite.id;
            return (
              <button
                key={suite.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => handleSelectSuite(suite.id)}
                className={`text-left px-5 sm:px-6 py-4 sm:py-5 transition-colors cursor-pointer border-b sm:border-b-0 sm:border-r last:border-b-0 sm:last:border-r-0 border-stone-line ${
                  selected
                    ? 'bg-ivory text-ink'
                    : 'bg-transparent text-ink-muted hover:bg-ivory/50 hover:text-ink'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-1">
                  <span className="font-display text-xl sm:text-2xl font-normal">
                    {suite.name}
                  </span>
                  <span
                    className={`text-xs tabular-nums ${
                      selected ? 'text-terracotta' : 'text-ink-soft'
                    }`}
                  >
                    {suite.index}
                  </span>
                </div>
                <p className="text-xs text-ink-soft">{suite.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Interactive Panoramic Stage wrapped in an ErrorBoundary */}
        <ViewerErrorBoundary
          onReset={() => {
            setActiveSuiteId(ROOM_SUITES[0].id);
            setActiveViewpointId(ROOM_SUITES[0].viewpoints[0].id);
            setPanX(0);
            setPanY(0);
            setZoom(1);
            setActivePin(null);
            handleRetryImage();
          }}
        >
          <div
            ref={stageRef}
            className={`relative bg-sand border border-stone-line overflow-hidden shadow-[0_22px_52px_-36px_rgba(48,43,37,0.22)] ${
              fallbackFullscreen
                ? 'fixed inset-0 z-50 border-0 rounded-none flex flex-col'
                : ''
            }`}
          >
            {/* Main Drag Viewport */}
            <div
              role="application"
              tabIndex={0}
              aria-label={`${activeSuite.name} — ${activeViewpoint.title}. Drag or use arrow keys to pan the room view.`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={handleKeyDown}
              className={`relative w-full overflow-hidden select-none outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sage ${
                expanded
                  ? 'flex-1 min-h-0'
                  : 'aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/10]'
              } ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
              style={{ touchAction: 'none' }}
            >
              {/* Moving Canvas Layer (loads ONLY active viewpoint image lazily) */}
              <div
                className={`absolute inset-0 will-change-transform ${
                  isTransitioning ? 'opacity-0' : 'opacity-100'
                } ${
                  isDragging
                    ? 'transition-opacity duration-200'
                    : 'transition-[transform,opacity] duration-300 ease-out'
                }`}
                style={{
                  transform: `scale(${effectiveScale}) translate3d(${translateXPercent}%, ${translateYPercent}%, 0)`,
                  transformOrigin: 'center center',
                }}
              >
                {isInView && loadStatus !== 'error' && (
                  <img
                    key={`${activeViewpoint.id}-${activeSrc}-${retryCount}`}
                    src={activeSrc}
                    alt={activeViewpoint.imageAlt}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    onLoad={handleImageLoad}
                    onError={handleImageError}
                    className={`w-full h-full object-cover pointer-events-none transition-opacity duration-300 ${
                      loadStatus === 'loading' ? 'opacity-0' : 'opacity-100'
                    }`}
                  />
                )}

                {/* Subtle soft vignette along edges for pin readability */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-ink/15" />

                {/* Navigation Hotspots (only when active view is ready) */}
                {(loadStatus === 'loaded' || loadStatus === 'fallback') &&
                  activeViewpoint.hotspots.map((hotspot) => (
                    <button
                      key={hotspot.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setHasInteracted(true);
                        switchViewpoint(hotspot.targetViewpointId);
                      }}
                      style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-10 inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 bg-ivory/92 backdrop-blur-sm text-ink border border-champagne/70 shadow-sm hover:bg-ivory hover:border-sage hover:text-sage-deep transition-all cursor-pointer whitespace-nowrap"
                    >
                      <Compass className="w-3.5 h-3.5 text-sage-deep shrink-0" />
                      <span className="text-xs font-medium tracking-[0.02em]">
                        {hotspot.label}
                      </span>
                    </button>
                  ))}

                {/* Interior Detail Info Pins */}
                {(loadStatus === 'loaded' || loadStatus === 'fallback') &&
                  activeViewpoint.infoPins.map((pin) => {
                    const isOpen = activePin?.id === pin.id;
                    return (
                      <button
                        key={pin.id}
                        type="button"
                        aria-label={`Discover ${pin.title}`}
                        aria-expanded={isOpen}
                        onClick={(e) => {
                          e.stopPropagation();
                          setHasInteracted(true);
                          setActivePin((prev) => (prev?.id === pin.id ? null : pin));
                        }}
                        style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center border transition-all cursor-pointer shadow-sm ${
                          isOpen
                            ? 'bg-sage text-ivory border-ivory'
                            : 'bg-ivory/92 text-terracotta-deep border-champagne/80 hover:bg-sage hover:text-ivory hover:border-sage'
                        }`}
                      >
                        <Info className="w-4 h-4" />
                      </button>
                    );
                  })}
              </div>

              {/* Graceful Loading Overlay */}
              {(!isInView || loadStatus === 'loading') && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-sand/85 px-6 text-center pointer-events-none">
                  <EightPointEmblem className="w-6 h-6 text-champagne mb-3" />
                  <div className="flex items-center gap-2.5 text-xs tracking-[0.12em] text-ink-muted uppercase">
                    <span className="w-3.5 h-3.5 border border-sage border-t-transparent rounded-full animate-spin" />
                    <span>Preparing room view…</span>
                  </div>
                </div>
              )}

              {/* Graceful Fallback Error State if both room image & fallback fail */}
              {loadStatus === 'error' && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-sand px-6 text-center">
                  <div className="max-w-sm bg-ivory/95 border border-stone-line p-6 space-y-3">
                    <ImageOff className="w-6 h-6 text-terracotta mx-auto" />
                    <p className="font-display text-2xl text-ink">
                      Room image unavailable
                    </p>
                    <p className="text-xs text-ink-muted leading-relaxed">
                      We could not load this room preview right now. Please try again or
                      choose another viewpoint below.
                    </p>
                    <button
                      type="button"
                      onClick={handleRetryImage}
                      className="min-h-[40px] px-5 bg-sage text-ivory text-xs font-medium hover:bg-sage-deep transition-colors cursor-pointer"
                    >
                      Retry View
                    </button>
                  </div>
                </div>
              )}

              {/* Non-blocking Notice when displaying fallback sanctuary photo */}
              {loadStatus === 'fallback' && (
                <div className="absolute bottom-4 left-4 z-20 bg-ivory/95 border border-champagne/70 px-3.5 py-2 flex items-center gap-3 text-xs text-ink-muted max-w-[85%] sm:max-w-md">
                  <AlertCircle className="w-4 h-4 text-terracotta shrink-0" />
                  <span>Showing fallback sanctuary preview while this photo reloads.</span>
                  <button
                    type="button"
                    onClick={handleRetryImage}
                    className="text-sage-deep font-medium underline underline-offset-4 shrink-0 cursor-pointer"
                  >
                    Retry
                  </button>
                </div>
              )}

              {/* Top Left Viewpoint Label */}
              <div className="pointer-events-none absolute top-4 left-4 sm:top-5 sm:left-5 z-20 bg-ivory/90 backdrop-blur-sm border border-stone-line px-3.5 py-2 max-w-[70%]">
                <p className="text-[11px] tracking-[0.14em] text-terracotta uppercase">
                  {activeSuite.name} · {activeViewpoint.areaLabel}
                </p>
                <p className="font-display text-base sm:text-lg text-ink leading-tight">
                  {activeViewpoint.title}
                </p>
              </div>

              {/* Top Right Stage Controls (Zoom / Reset / Fullscreen) */}
              <div className="absolute top-4 right-4 sm:top-5 sm:right-5 z-20 flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Zoom out"
                  disabled={zoom <= MIN_ZOOM}
                  onClick={() => handleZoomChange(-0.25)}
                  className="w-10 h-10 bg-ivory/92 backdrop-blur-sm border border-stone-line text-ink hover:border-sage disabled:opacity-40 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Zoom in"
                  disabled={zoom >= MAX_ZOOM}
                  onClick={() => handleZoomChange(0.25)}
                  className="w-10 h-10 bg-ivory/92 backdrop-blur-sm border border-stone-line text-ink hover:border-sage disabled:opacity-40 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Reset view"
                  onClick={handleResetView}
                  className="w-10 h-10 bg-ivory/92 backdrop-blur-sm border border-stone-line text-ink hover:border-sage flex items-center justify-center transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label={expanded ? 'Exit fullscreen' : 'Open fullscreen'}
                  onClick={handleToggleFullscreen}
                  className="w-10 h-10 bg-ivory/92 backdrop-blur-sm border border-stone-line text-ink hover:border-sage flex items-center justify-center transition-colors cursor-pointer"
                >
                  {expanded ? (
                    <Minimize2 className="w-4 h-4" />
                  ) : (
                    <Maximize2 className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Subtle Drag Cue (fades out once visitor interacts) */}
              {loadStatus === 'loaded' && !hasInteracted && !activePin && (
                <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2 px-4 py-2 bg-ivory/92 backdrop-blur-sm border border-champagne/60 text-xs text-ink whitespace-nowrap">
                  <MoveHorizontal className="w-3.5 h-3.5 text-sage-deep" />
                  <span>Drag to look around · Tap icons to explore</span>
                </div>
              )}

              {/* Active Interior Info Popover */}
              {activePin && (
                <div
                  role="dialog"
                  aria-label={activePin.title}
                  className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:bottom-5 sm:max-w-sm z-30 bg-ivory/96 backdrop-blur-md border border-champagne/70 p-5 shadow-[0_18px_40px_-24px_rgba(48,43,37,0.3)]"
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <p className="text-[11px] tracking-[0.14em] text-sage-deep uppercase mb-1">
                        {activePin.material}
                      </p>
                      <h4 className="font-display text-2xl text-ink leading-tight">
                        {activePin.title}
                      </h4>
                    </div>
                    <button
                      type="button"
                      aria-label="Close detail"
                      onClick={() => setActivePin(null)}
                      className="w-9 h-9 -mr-1 -mt-1 flex items-center justify-center text-ink-soft hover:text-ink cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {activePin.detail}
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Viewpoint Strip & Subtle Pan Indicator */}
            <div className="bg-ivory border-t border-stone-line px-4 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
                {activeSuite.viewpoints.map((vp) => {
                  const isCurrent = vp.id === activeViewpoint.id;
                  const thumbFailed = Boolean(failedThumbIds[vp.id]);
                  return (
                    <button
                      key={vp.id}
                      type="button"
                      onClick={() => switchViewpoint(vp.id)}
                      className={`group shrink-0 flex items-center gap-2.5 pr-3.5 border transition-colors cursor-pointer ${
                        isCurrent
                          ? 'border-sage bg-sage-mist/55 text-ink'
                          : 'border-stone-line bg-mist/40 text-ink-muted hover:border-champagne hover:text-ink'
                      }`}
                    >
                      {isInView && !thumbFailed ? (
                        <img
                          src={vp.image}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          onError={() =>
                            setFailedThumbIds((prev) => ({ ...prev, [vp.id]: true }))
                          }
                          className="w-12 h-9 object-cover shrink-0 bg-sand"
                        />
                      ) : (
                        <div className="w-12 h-9 shrink-0 bg-sand flex items-center justify-center">
                          <EightPointEmblem className="w-3.5 h-3.5 text-champagne" />
                        </div>
                      )}
                      <span className="text-xs font-medium whitespace-nowrap">
                        {vp.areaLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between lg:justify-end gap-5 text-xs text-ink-soft">
                <div className="flex items-center gap-2.5 min-w-[140px]">
                  <span className="whitespace-nowrap">View angle</span>
                  <div className="w-20 h-px bg-stone-line relative overflow-hidden">
                    <div
                      className="h-full bg-sage transition-all duration-150"
                      style={{ width: `${Math.max(12, Math.min(100, lookPercent))}%` }}
                    />
                  </div>
                  <span className="tabular-nums w-8 text-right">{lookPercent}%</span>
                </div>
                <span className="tabular-nums whitespace-nowrap">
                  {zoom.toFixed(2)}×
                </span>
              </div>
            </div>
          </div>
        </ViewerErrorBoundary>

        {/* Suite Details & Action Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-8 sm:pt-10 items-start">
          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl sm:text-3xl font-normal text-ink mb-2">
              {activeSuite.name} — {activeViewpoint.areaLabel}
            </h3>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed mb-5 max-w-2xl">
              {activeViewpoint.caption}
            </p>
            <p className="text-xs text-ink-soft leading-relaxed">
              Portfolio preview note: Suites are conceptual showcases. DAR SAKINA does not
              publish room tariffs, check-in policies, or live availability in this demo.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5 lg:items-end">
            <ul className="flex flex-wrap lg:justify-end gap-x-5 gap-y-2 text-xs text-ink-muted">
              {activeSuite.highlights.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-champagne shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <button
                type="button"
                onClick={() =>
                  onOpenBooking({
                    sourceLabel: 'Explore the Rooms',
                    summary: `Interested in ${activeSuite.name} (${activeViewpoint.areaLabel} view)`,
                    items: activeSuite.highlights.slice(0, 3),
                  })
                }
                className="min-h-[48px] px-6 bg-sage text-ivory text-sm font-medium hover:bg-sage-deep transition-colors cursor-pointer whitespace-nowrap"
              >
                Open Demo Booking Form
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenConcierge(
                    `Tell me more about ${activeSuite.name} and what spa treatments pair with it.`
                  )
                }
                className="min-h-[48px] px-5 border border-stone-line bg-ivory text-ink text-sm font-medium inline-flex items-center justify-center gap-2 hover:border-sage hover:text-sage-deep transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Ask Concierge</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

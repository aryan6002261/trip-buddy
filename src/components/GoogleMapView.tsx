import React, { useState, useEffect, useMemo } from 'react';
import {
  APIProvider,
  Map,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useMap,
} from '@vis.gl/react-google-maps';
import {
  RotateCcw,
  ExternalLink,
  MapPin,
  Loader2,
} from 'lucide-react';
import { HiddenGemItem, ItineraryDay, LiveSuggestion } from '../types';
import { formatMoney } from '../lib/storage';

export interface MapPinPoint {
  id: string;
  title: string;
  day?: number;
  timeWindow?: string;
  neighborhood?: string;
  description: string;
  category: string;
  indoorOutdoor?: string;
  estimatedCost?: number;
  lat: number;
  lon: number;
  kind: 'stop' | 'gem' | 'live' | 'hub';
}

interface GoogleMapViewProps {
  destination: string;
  country?: string;
  centerLat?: number;
  centerLon?: number;
  days: ItineraryDay[];
  hiddenGems?: HiddenGemItem[];
  liveSuggestions?: LiveSuggestion[];
  userLocation?: { lat: number; lon: number; label: string } | null;
  currency?: string;
  currencySymbol?: string;
  focusedPinId?: string | null;
  onSelectPin?: (pinId: string | null) => void;
  compact?: boolean;
}

const RoutePolyline: React.FC<{ coordinates: google.maps.LatLngLiteral[] }> = ({ coordinates }) => {
  const map = useMap();

  useEffect(() => {
    if (!map || coordinates.length < 2) return;
    const polyline = new google.maps.Polyline({
      path: coordinates,
      geodesic: true,
      strokeColor: '#6EE7B7',
      strokeOpacity: 0.8,
      strokeWeight: 3,
      map,
    });
    return () => {
      polyline.setMap(null);
    };
  }, [map, coordinates]);

  return null;
};

const CameraController: React.FC<{
  pins: MapPinPoint[];
  selectedPin: MapPinPoint | null;
  triggerFit: number;
}> = ({ pins, selectedPin, triggerFit }) => {
  const map = useMap();

  useEffect(() => {
    if (!map || !selectedPin) return;
    map.panTo({ lat: selectedPin.lat, lng: selectedPin.lon });
    const currentZoom = map.getZoom();
    if (!currentZoom || currentZoom < 13) {
      map.setZoom(14);
    }
  }, [map, selectedPin]);

  useEffect(() => {
    if (!map || pins.length === 0) return;
    if (pins.length === 1) {
      map.setCenter({ lat: pins[0].lat, lng: pins[0].lon });
      map.setZoom(12);
      return;
    }
    const bounds = new google.maps.LatLngBounds();
    pins.forEach((p) => bounds.extend({ lat: p.lat, lng: p.lon }));
    map.fitBounds(bounds, { top: 48, right: 48, bottom: 48, left: 48 });
  }, [map, pins, triggerFit]);

  return null;
};

export const GoogleMapView: React.FC<GoogleMapViewProps> = ({
  destination,
  country,
  centerLat,
  centerLon,
  days,
  hiddenGems = [],
  liveSuggestions = [],
  userLocation,
  currency = 'USD',
  currencySymbol = '$',
  focusedPinId,
  onSelectPin,
  compact = false,
}) => {
  const envKey = (((import.meta as any).env?.VITE_GOOGLE_MAPS_API_KEY as string) || '').trim();
  const [activeApiKey, setActiveApiKey] = useState<string>(envKey);
  const [keyChecked, setKeyChecked] = useState<boolean>(Boolean(envKey));
  const [googleAuthFailed, setGoogleAuthFailed] = useState<boolean>(false);
  const [selectedDay, setSelectedDay] = useState<number | 'all'>('all');
  const [showGems, setShowGems] = useState<boolean>(true);
  const [selectedPin, setSelectedPin] = useState<MapPinPoint | null>(null);
  const [fitTrigger, setFitTrigger] = useState(0);

  // Fetch API key dynamically from backend if not baked into Vite env
  useEffect(() => {
    if (activeApiKey) {
      setKeyChecked(true);
      return;
    }
    let cancelled = false;
    fetch('/api/maps-key')
      .then((res) => (res.ok ? res.text() : ''))
      .then((raw) => {
        if (cancelled) return;
        try {
          const parsed = raw ? JSON.parse(raw) : {};
          if (parsed.key && typeof parsed.key === 'string') {
            setActiveApiKey(parsed.key.trim());
          }
        } catch {
          // ignore non-JSON fallback
        }
        setKeyChecked(true);
      })
      .catch(() => {
        if (!cancelled) setKeyChecked(true);
      });
    return () => {
      cancelled = true;
    };
  }, [activeApiKey]);

  // Listen for Google Maps auth / referrer failure so map seamlessly falls back to OSM embed
  useEffect(() => {
    const prevHandler = (window as any).gm_authFailure;
    (window as any).gm_authFailure = () => {
      setGoogleAuthFailed(true);
      if (typeof prevHandler === 'function') prevHandler();
    };
    return () => {
      (window as any).gm_authFailure = prevHandler;
    };
  }, []);

  const allPins = useMemo<MapPinPoint[]>(() => {
    const list: MapPinPoint[] = [];

    for (const day of days) {
      for (const stop of day.stops || []) {
        if (typeof stop.lat === 'number' && typeof stop.lon === 'number' && Number.isFinite(stop.lat)) {
          list.push({
            id: stop.id,
            title: stop.title,
            day: day.day,
            timeWindow: stop.timeWindow,
            neighborhood: stop.neighborhood,
            description: stop.description,
            category: stop.category,
            indoorOutdoor: stop.indoorOutdoor,
            estimatedCost: stop.estimatedCost,
            lat: stop.lat,
            lon: stop.lon,
            kind: 'stop',
          });
        }
      }
    }

    for (const gem of hiddenGems) {
      if (gem.pinnedOnMap && typeof gem.lat === 'number' && typeof gem.lon === 'number') {
        list.push({
          id: gem.id,
          title: gem.title,
          neighborhood: gem.neighborhood,
          description: gem.whyLocalsLoveIt,
          category: 'hidden-gem',
          estimatedCost: gem.estimatedCost,
          lat: gem.lat,
          lon: gem.lon,
          kind: 'gem',
        });
      }
    }

    for (const live of liveSuggestions) {
      if (typeof live.lat === 'number' && typeof live.lon === 'number') {
        list.push({
          id: live.id,
          title: live.title,
          neighborhood: live.neighborhood,
          description: live.whyNow,
          category: live.category,
          indoorOutdoor: live.indoorOutdoor,
          estimatedCost: live.estimatedCost,
          lat: live.lat,
          lon: live.lon,
          kind: 'live',
        });
      }
    }

    if (list.length === 0 && typeof centerLat === 'number' && typeof centerLon === 'number') {
      list.push({
        id: 'hub-center',
        title: [destination, country].filter(Boolean).join(', ') || 'Destination Hub',
        description: 'Primary destination hub. Add itinerary stops or local hidden gems to populate route pins.',
        category: 'hub',
        lat: centerLat,
        lon: centerLon,
        kind: 'hub',
      });
    }

    return list;
  }, [days, hiddenGems, liveSuggestions, centerLat, centerLon, destination, country]);

  const visiblePins = useMemo(() => {
    return allPins.filter((pin) => {
      if (pin.kind === 'gem' && !showGems) return false;
      if (pin.kind === 'stop' && selectedDay !== 'all' && pin.day !== selectedDay) return false;
      return true;
    });
  }, [allPins, selectedDay, showGems]);

  useEffect(() => {
    if (!focusedPinId) return;
    const match = allPins.find((p) => p.id === focusedPinId);
    if (match) {
      setSelectedPin(match);
    }
  }, [focusedPinId, allPins]);

  const routeCoords = useMemo<google.maps.LatLngLiteral[]>(() => {
    return visiblePins
      .filter((p) => p.kind === 'stop')
      .map((p) => ({ lat: p.lat, lng: p.lon }));
  }, [visiblePins]);

  const activeCenter = useMemo(() => {
    if (selectedPin) return { lat: selectedPin.lat, lng: selectedPin.lon };
    if (userLocation) return { lat: userLocation.lat, lng: userLocation.lon };
    if (typeof centerLat === 'number' && typeof centerLon === 'number') {
      return { lat: centerLat, lng: centerLon };
    }
    if (visiblePins[0]) {
      return { lat: visiblePins[0].lat, lng: visiblePins[0].lon };
    }
    return { lat: 38.7223, lng: -9.1393 };
  }, [selectedPin, userLocation, centerLat, centerLon, visiblePins]);

  const osmEmbedUrl = useMemo(() => {
    const delta = visiblePins.length > 0 || destination ? 0.045 : 14;
    const minLon = (activeCenter.lng - delta).toFixed(5);
    const minLat = (activeCenter.lat - delta * 0.7).toFixed(5);
    const maxLon = (activeCenter.lng + delta).toFixed(5);
    const maxLat = (activeCenter.lat + delta * 0.7).toFixed(5);
    return `https://www.openstreetmap.org/export/embed.html?bbox=${minLon}%2C${minLat}%2C${maxLon}%2C${maxLat}&layer=mapnik&marker=${activeCenter.lat.toFixed(5)}%2C${activeCenter.lng.toFixed(5)}`;
  }, [activeCenter, visiblePins.length, destination]);

  const getPinStyle = (pin: MapPinPoint) => {
    if (pin.kind === 'gem') return { bg: '#F59E0B', border: '#78350F', glyph: '#08161E' };
    if (pin.kind === 'live') return { bg: '#6EE7B7', border: '#064E3B', glyph: '#08161E' };
    if (pin.kind === 'hub') return { bg: '#50BAC4', border: '#14919B', glyph: '#08161E' };
    switch (pin.category) {
      case 'food':
        return { bg: '#F59E0B', border: '#78350F', glyph: '#08161E' };
      case 'stay':
        return { bg: '#42C092', border: '#064E3B', glyph: '#08161E' };
      case 'nature':
        return { bg: '#6EE7B7', border: '#14919B', glyph: '#08161E' };
      default:
        return { bg: '#50BAC4', border: '#0E7490', glyph: '#08161E' };
    }
  };

  const useGoogleMaps = Boolean(activeApiKey) && !googleAuthFailed;

  return (
    <div className="w-full rounded-[20px] bg-surface-container border border-outline-variant overflow-hidden flex flex-col">
      {/* Map Control Strip */}
      <div className="px-4 py-2.5 bg-surface-container-low border-b border-outline-variant flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <MapPin className="w-4 h-4 text-primary shrink-0" />
          <span className="text-xs font-semibold text-on-surface truncate">
            {destination ? `${destination} Route Map` : 'Global Interactive Route Map'}
          </span>
          <span className="text-xs text-on-surface-variant font-mono tabular-nums">
            · {visiblePins.length} {visiblePins.length === 1 ? 'pin' : 'pins'}
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {days.length > 0 && (
            <div className="flex items-center border border-outline-variant rounded-[10px] overflow-hidden text-xs">
              <button
                type="button"
                onClick={() => setSelectedDay('all')}
                className={`px-2 py-1 transition cursor-pointer ${
                  selectedDay === 'all'
                    ? 'bg-surface-container-high text-primary font-semibold'
                    : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                }`}
              >
                All
              </button>
              {days.map((d) => (
                <button
                  type="button"
                  key={d.day}
                  onClick={() => setSelectedDay(d.day)}
                  className={`px-2 py-1 border-l border-outline-variant transition font-mono tabular-nums cursor-pointer ${
                    selectedDay === d.day
                      ? 'bg-surface-container-high text-primary font-semibold'
                      : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  D{d.day}
                </button>
              ))}
            </div>
          )}

          {hiddenGems.some((g) => g.pinnedOnMap) && (
            <button
              type="button"
              onClick={() => setShowGems((v) => !v)}
              className={`px-2.5 py-1 rounded-full text-xs border transition cursor-pointer ${
                showGems
                  ? 'border-warning/50 bg-warning/10 text-warning'
                  : 'border-outline-variant bg-surface-container text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Local Gems
            </button>
          )}

          {useGoogleMaps && (
            <button
              type="button"
              onClick={() => setFitTrigger((v) => v + 1)}
              className="px-2.5 py-1 rounded-full text-xs border border-outline-variant bg-surface-container text-on-surface-variant hover:text-on-surface hover:border-primary/50 transition flex items-center gap-1 cursor-pointer"
              title="Recenter map to fit all stops"
            >
              <RotateCcw className="w-3 h-3 text-primary" />
              <span>Fit</span>
            </button>
          )}

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              selectedPin
                ? `${selectedPin.title} ${destination}`
                : [destination, country].filter(Boolean).join(', ') || `${activeCenter.lat},${activeCenter.lng}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1 rounded-full text-xs border border-outline-variant bg-surface-container text-on-surface-variant hover:text-primary transition flex items-center gap-1"
          >
            <span>Open Maps</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Map Viewport */}
      <div className={`relative w-full ${compact ? 'h-64' : 'h-80'} bg-surface`}>
        {!keyChecked ? (
          <div className="w-full h-full flex items-center justify-center gap-2 text-xs text-on-surface-variant">
            <Loader2 className="w-4 h-4 animate-spin text-primary" />
            <span>Initializing route map...</span>
          </div>
        ) : useGoogleMaps ? (
          <APIProvider
            key={activeApiKey}
            apiKey={activeApiKey}
            solutionChannel="gmp_mcp_codeassist_v1_aistudio"
          >
            <Map
              id="tripbuddy-cockpit-map"
              mapId="DEMO_MAP_ID"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              defaultCenter={activeCenter}
              defaultZoom={destination ? 12 : 3}
              gestureHandling="greedy"
              fullscreenControl={true}
              streetViewControl={false}
              mapTypeControl={false}
              className="w-full h-full"
            >
              <CameraController
                pins={visiblePins}
                selectedPin={selectedPin}
                triggerFit={fitTrigger}
              />

              {routeCoords.length >= 2 && <RoutePolyline coordinates={routeCoords} />}

              {userLocation && (
                <AdvancedMarker
                  position={{ lat: userLocation.lat, lng: userLocation.lon }}
                  title={`Your Location: ${userLocation.label}`}
                  zIndex={120}
                >
                  <Pin background="#50BAC4" borderColor="#14919B" glyphColor="#08161E" scale={1.15} />
                </AdvancedMarker>
              )}

              {visiblePins.map((pin) => {
                const style = getPinStyle(pin);
                const isSelected = selectedPin?.id === pin.id;
                return (
                  <AdvancedMarker
                    key={pin.id}
                    position={{ lat: pin.lat, lng: pin.lon }}
                    onClick={() => {
                      setSelectedPin(pin);
                      onSelectPin?.(pin.id);
                    }}
                    title={pin.title}
                    zIndex={isSelected ? 100 : pin.kind === 'gem' ? 40 : 20}
                  >
                    <Pin
                      background={style.bg}
                      borderColor={style.border}
                      glyphColor={style.glyph}
                      scale={isSelected ? 1.3 : 1.0}
                    />
                  </AdvancedMarker>
                );
              })}

              {selectedPin && (
                <InfoWindow
                  position={{ lat: selectedPin.lat, lng: selectedPin.lon }}
                  onCloseClick={() => {
                    setSelectedPin(null);
                    onSelectPin?.(null);
                  }}
                  headerContent={
                    <div className="font-semibold text-xs text-slate-900">
                      {selectedPin.title}
                    </div>
                  }
                >
                  <div className="text-slate-800 text-xs max-w-[230px] space-y-1.5 font-sans">
                    <div className="text-[11px] text-slate-500">
                      {[
                        selectedPin.day ? `Day ${selectedPin.day}` : selectedPin.kind === 'gem' ? 'Local Gem' : 'Nearby',
                        selectedPin.neighborhood,
                        selectedPin.estimatedCost ? formatMoney(selectedPin.estimatedCost, currency, currencySymbol) : null,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </div>
                    <p className="text-slate-700 leading-snug">{selectedPin.description}</p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${selectedPin.title} ${destination}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#0E7490] hover:text-[#155E75] font-semibold text-[11px] pt-1"
                    >
                      <span>Directions in Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </InfoWindow>
              )}
            </Map>
          </APIProvider>
        ) : (
          <iframe
            title="Interactive Route Map"
            src={osmEmbedUrl}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        )}
      </div>

      {/* Interactive Pin Focus Bar */}
      {visiblePins.length > 0 && (
        <div className="px-3 py-2 bg-surface-container-low border-t border-outline-variant flex items-center gap-1.5 overflow-x-auto">
          {visiblePins.slice(0, 12).map((pin) => {
            const isSelected = selectedPin?.id === pin.id;
            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => {
                  setSelectedPin(pin);
                  onSelectPin?.(pin.id);
                }}
                className={`px-2.5 py-1 rounded-full border text-[11px] whitespace-nowrap transition cursor-pointer ${
                  isSelected
                    ? 'border-primary/60 bg-surface-container-high text-primary font-semibold'
                    : 'border-outline-variant bg-surface-container text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {pin.day ? `D${pin.day} · ` : pin.kind === 'gem' ? 'Gem · ' : ''}
                {pin.title}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

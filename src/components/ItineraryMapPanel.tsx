import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  RefreshCw,
  Trash2,
  MapPin,
  Clock,
  Footprints,
  Sun,
  CloudRain,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import {
  ItineraryStop,
  PaceEnergyProfile,
  TripWorkspace,
} from '../types';
import { formatMoney } from '../lib/storage';
import { GoogleMapView } from './GoogleMapView';
import { MarkdownRenderer } from './MarkdownRenderer';

interface ItineraryMapPanelProps {
  trip: TripWorkspace;
  isBusy: boolean;
  onUpdatePace: (pace: PaceEnergyProfile) => void;
  onReoptimizeForPace: () => void;
  onToggleStopCompleted: (dayNum: number, stopId: string) => void;
  onDeleteStop: (dayNum: number, stopId: string) => void;
  onTriggerPlanB: (stop: ItineraryStop) => void;
  onRemoveCustomSection: (sectionId: string) => void;
  onAskStarter: (prompt: string) => void;
}

export const ItineraryMapPanel: React.FC<ItineraryMapPanelProps> = ({
  trip,
  isBusy,
  onUpdatePace,
  onReoptimizeForPace,
  onToggleStopCompleted,
  onDeleteStop,
  onTriggerPlanB,
  onRemoveCustomSection,
  onAskStarter,
}) => {
  const [focusedPinId, setFocusedPinId] = useState<string | null>(null);
  const [activeDayFilter, setActiveDayFilter] = useState<number | 'all'>('all');

  const pace = trip.paceProfile;
  const visibleDays =
    activeDayFilter === 'all'
      ? trip.days
      : trip.days.filter((d) => d.day === activeDayFilter);

  const totalStops = trip.days.reduce((sum, d) => sum + d.stops.length, 0);

  return (
    <div className="space-y-5">
      {/* Travel Pace & Energy Optimizer Strip */}
      <div className="rounded-[20px] bg-surface-container border border-outline-variant p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="text-xs font-semibold text-on-surface flex items-center gap-1.5">
              <Footprints className="w-3.5 h-3.5 text-primary" />
              <span>Travel Pace &amp; Energy Optimizer</span>
            </h3>
            <p className="text-[11px] text-on-surface-variant mt-0.5">
              Constraints sync directly with the AI strategist so schedules match your sleep and walking energy.
            </p>
          </div>

          {trip.days.length > 0 && (
            <button
              type="button"
              disabled={isBusy}
              onClick={onReoptimizeForPace}
              className="px-3 py-1.5 rounded-full bg-primary/15 hover:bg-primary/25 border border-primary/40 text-primary text-xs font-semibold transition flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Re-optimize Schedule</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <div className="text-[11px] text-on-surface-variant mb-1.5">Sleep &amp; Start Window</div>
            <div className="grid grid-cols-3 border border-outline-variant rounded-[12px] overflow-hidden">
              {([
                { id: 'early', label: 'Early 7am' },
                { id: 'balanced', label: '9am' },
                { id: 'late', label: 'Late 11am' },
              ] as const).map((opt, idx) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdatePace({ ...pace, wakeWindow: opt.id })}
                  className={`py-1.5 text-[11px] transition cursor-pointer ${
                    idx > 0 ? 'border-l border-outline-variant' : ''
                  } ${
                    pace.wakeWindow === opt.id
                      ? 'bg-surface-container-high text-primary font-semibold'
                      : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[11px] text-on-surface-variant mb-1.5">Daily Pace</div>
            <div className="grid grid-cols-3 border border-outline-variant rounded-[12px] overflow-hidden">
              {(['relaxed', 'moderate', 'packed'] as const).map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => onUpdatePace({ ...pace, pace: opt })}
                  className={`py-1.5 text-[11px] capitalize transition cursor-pointer ${
                    idx > 0 ? 'border-l border-outline-variant' : ''
                  } ${
                    pace.pace === opt
                      ? 'bg-surface-container-high text-primary font-semibold'
                      : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[11px] text-on-surface-variant mb-1.5">Walking Tolerance</div>
            <div className="grid grid-cols-3 border border-outline-variant rounded-[12px] overflow-hidden">
              {(['low', 'medium', 'high'] as const).map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => onUpdatePace({ ...pace, walkingTolerance: opt })}
                  className={`py-1.5 text-[11px] capitalize transition cursor-pointer ${
                    idx > 0 ? 'border-l border-outline-variant' : ''
                  } ${
                    pace.walkingTolerance === opt
                      ? 'bg-surface-container-high text-primary font-semibold'
                      : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Route Map */}
      <GoogleMapView
        destination={trip.destination}
        country={trip.country}
        centerLat={trip.lat}
        centerLon={trip.lon}
        days={trip.days}
        hiddenGems={trip.hiddenGems}
        liveSuggestions={trip.liveSuggestions}
        userLocation={
          trip.liveLocation.source === 'gps' && trip.liveLocation.lat && trip.liveLocation.lon
            ? { lat: trip.liveLocation.lat, lon: trip.liveLocation.lon, label: trip.liveLocation.label }
            : null
        }
        currency={trip.currency}
        currencySymbol={trip.currencySymbol}
        focusedPinId={focusedPinId}
        onSelectPin={setFocusedPinId}
      />

      {/* Itinerary Section */}
      {trip.days.length === 0 ? (
        <div className="rounded-[20px] bg-surface-container border border-outline-variant p-8 text-center">
          <h3 className="font-display text-xl font-semibold text-on-surface">
            Your dynamic itinerary appears here
          </h3>
          <p className="text-xs text-on-surface-variant mt-2 max-w-md mx-auto leading-relaxed">
            Chat with TripBuddy on the left first. Once you share your destination, rough budget, and travel rhythm, your route map, verified stops, and custom guides populate here automatically.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              disabled={isBusy}
              onClick={() =>
                onAskStarter(
                  'Let’s plan a 4-day trip to Kyoto from Singapore in autumn. Budget around $1,800 USD, late riser, love specialty coffee and quiet shrines.'
                )
              }
              className="px-4 py-2 rounded-full bg-primary hover:bg-tertiary text-on-primary font-semibold text-xs transition cursor-pointer"
            >
              Start a Sample Global Conversation
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs text-on-surface-variant font-mono tabular-nums">
              {trip.days.length} {trip.days.length === 1 ? 'Day' : 'Days'} · {totalStops} stops planned
            </div>
            <div className="flex items-center border border-outline-variant rounded-[12px] overflow-hidden text-xs">
              <button
                type="button"
                onClick={() => setActiveDayFilter('all')}
                className={`px-2.5 py-1 transition cursor-pointer ${
                  activeDayFilter === 'all'
                    ? 'bg-surface-container-high text-primary font-semibold'
                    : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                }`}
              >
                All Days
              </button>
              {trip.days.map((d) => (
                <button
                  key={d.day}
                  type="button"
                  onClick={() => setActiveDayFilter(d.day)}
                  className={`px-2.5 py-1 border-l border-outline-variant transition font-mono tabular-nums cursor-pointer ${
                    activeDayFilter === d.day
                      ? 'bg-surface-container-high text-primary font-semibold'
                      : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Day {d.day}
                </button>
              ))}
            </div>
          </div>

          {visibleDays.map((day) => {
            const forecast = trip.weather?.daily?.[day.day - 1];
            return (
              <div
                key={day.day}
                className="rounded-[20px] bg-surface-container border border-outline-variant overflow-hidden"
              >
                <div className="px-4 py-3 bg-surface-container-low border-b border-outline-variant flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-primary">
                        DAY {String(day.day).padStart(2, '0')}
                      </span>
                      <h4 className="text-sm font-semibold text-on-surface">{day.title}</h4>
                    </div>
                    {day.summary && (
                      <p className="text-xs text-on-surface-variant mt-0.5">{day.summary}</p>
                    )}
                  </div>

                  {forecast && (
                    <div className="text-xs font-mono tabular-nums flex items-center gap-1.5 text-on-surface-variant">
                      {forecast.severity === 'disruptive' ? (
                        <CloudRain className="w-3.5 h-3.5 text-warning" />
                      ) : (
                        <Sun className="w-3.5 h-3.5 text-primary" />
                      )}
                      <span>
                        {forecast.tempMin}°–{forecast.tempMax}°C · {forecast.condition}
                        {forecast.precipitationProb >= 30
                          ? ` · ${forecast.precipitationProb}% rain`
                          : ''}
                      </span>
                    </div>
                  )}
                </div>

                <div className="divide-y divide-outline-variant">
                  {day.stops.map((stop) => {
                    const isDone = stop.status === 'completed';
                    const isSwapped = stop.status === 'swapped';
                    return (
                      <div
                        key={stop.id}
                        className={`px-4 py-3 flex items-start justify-between gap-3 transition hover:bg-surface-container-high/45 ${
                          isDone ? 'opacity-60' : ''
                        }`}
                      >
                        <div className="flex items-start gap-3 min-w-0 flex-1">
                          <button
                            type="button"
                            onClick={() => onToggleStopCompleted(day.day, stop.id)}
                            className="mt-0.5 text-on-surface-variant/60 hover:text-primary transition shrink-0 cursor-pointer"
                            title={isDone ? 'Mark as planned' : 'Mark as completed'}
                          >
                            {isDone ? (
                              <CheckCircle2 className="w-4 h-4 text-success" />
                            ) : (
                              <Circle className="w-4 h-4" />
                            )}
                          </button>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                              <span className="font-mono text-[11px] text-primary tabular-nums shrink-0 flex items-center gap-1">
                                <Clock className="w-3 h-3 opacity-80" />
                                {stop.timeWindow}
                              </span>
                              <button
                                type="button"
                                onClick={() => stop.lat && setFocusedPinId(stop.id)}
                                className={`text-sm font-semibold text-left transition cursor-pointer ${
                                  isDone
                                    ? 'line-through text-on-surface-variant'
                                    : 'text-on-surface hover:text-primary'
                                }`}
                              >
                                {stop.title}
                              </button>
                            </div>

                            <div className="text-[11px] text-on-surface-variant mt-0.5 flex flex-wrap items-center gap-x-1.5">
                              {stop.neighborhood && <span>{stop.neighborhood}</span>}
                              {stop.neighborhood && <span>·</span>}
                              <span className="capitalize">{stop.category.replace('-', ' ')}</span>
                              <span>·</span>
                              <span className="capitalize">{stop.indoorOutdoor}</span>
                              {stop.estimatedCost > 0 && (
                                <>
                                  <span>·</span>
                                  <span className="font-mono tabular-nums text-on-surface">
                                    {formatMoney(
                                      stop.estimatedCost,
                                      trip.currency,
                                      trip.currencySymbol
                                    )}
                                  </span>
                                </>
                              )}
                              {isSwapped && (
                                <>
                                  <span>·</span>
                                  <span className="text-warning font-medium">Swapped / Adapted</span>
                                </>
                              )}
                              {stop.isHiddenGem && (
                                <>
                                  <span>·</span>
                                  <span className="text-primary font-medium">Local Gem</span>
                                </>
                              )}
                            </div>

                            <p className="text-xs text-on-surface-variant mt-1.5 leading-relaxed">
                              {stop.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          {stop.lat && stop.lon && (
                            <button
                              type="button"
                              onClick={() => setFocusedPinId(stop.id)}
                              className="p-1.5 rounded-[8px] text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition cursor-pointer"
                              title="Focus on map"
                            >
                              <MapPin className="w-3.5 h-3.5" />
                            </button>
                          )}
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => onTriggerPlanB(stop)}
                            className="px-2.5 py-1 rounded-full text-[11px] font-semibold border border-outline bg-surface-container-low hover:border-warning/60 text-on-surface-variant hover:text-warning transition flex items-center gap-1 cursor-pointer"
                            title="Generate an instant Plan B replacement for this stop"
                          >
                            <RefreshCw className="w-3 h-3" />
                            <span>Plan B</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteStop(day.day, stop.id)}
                            className="p-1.5 rounded-[8px] text-on-surface-variant/60 hover:text-error hover:bg-surface-container-low transition cursor-pointer"
                            title="Remove stop"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Custom Guides & Requested Notes */}
      {trip.customSections.length > 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface">
            <BookOpen className="w-3.5 h-3.5 text-primary" />
            <span>Custom Guides &amp; Requested Notes</span>
          </div>

          {trip.customSections.map((sec) => (
            <div
              key={sec.id}
              className="rounded-[20px] bg-surface-container border border-outline-variant overflow-hidden"
            >
              <div className="px-4 py-2.5 bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-on-surface">{sec.title}</h4>
                <button
                  type="button"
                  onClick={() => onRemoveCustomSection(sec.id)}
                  className="text-xs text-on-surface-variant/70 hover:text-error transition cursor-pointer"
                  title="Remove custom section"
                >
                  Remove
                </button>
              </div>
              <div className="px-4 py-3">
                <MarkdownRenderer content={sec.contentMarkdown} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

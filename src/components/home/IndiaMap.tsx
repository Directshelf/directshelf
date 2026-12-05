import { useState } from "react";
import { MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { cities } from "@/content/site";

const W = 612;
const H = 696;

/*
 * City positions on the outline's Mercator projection, from each city's real lat/long.
 * Projection fitted to India's extreme points (Gujarat west, Arunachal east, Kanyakumari,
 * Indira Point), residual under 1.5 units.
 */
const pins: Record<string, { x: number; y: number }> = {
  Bangalore: { x: 197.7, y: 563.6 },
  Mumbai: { x: 99.2, y: 430.5 },
  Chennai: { x: 253.6, y: 561.2 },
  Ahmedabad: { x: 92.8, y: 341.9 },
  Hyderabad: { x: 216.4, y: 467.8 },
  Tirupati: { x: 235.8, y: 549.5 }, // 79.4192 E, 13.6288 N
  Kolkata: { x: 422.7, y: 352.2 },
};

/** Map pin with its tip at 0,0 (24 units tall). */
const PIN = "M0 0C-1.6-4.4-8-9.6-8-15.4A8 8 0 1 1 8-15.4C8-9.6 1.6-4.4 0 0Z";

const IndiaMap = () => {
  const [active, setActive] = useState<string | null>(null);
  const on = (city: string) => () => setActive(city);
  const off = () => setActive(null);
  const toggle = (city: string) => () => setActive((a) => (a === city ? null : city));

  const live = cities.filter((c) => pins[c]);
  const activePin = active ? pins[active] : null;

  return (
    <figure>
      <div className="relative mx-auto max-w-[500px]">
        {/* Outline is a cached static SVG (keeps 15 KB out of the HTML and JS); pins overlay it on the same viewBox */}
        <img
          src="/images/india-outline.svg"
          alt=""
          width={W}
          height={H}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full"
        />
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-labelledby="india-map-title"
          className="relative block h-auto w-full"
        >
          <title id="india-map-title">{`Map of India showing DirectShelf's ${live.length} live cities`}</title>
          {/* Inactive pins first, the active one last so it sits on top */}
          {[...live.filter((c) => c !== active), ...live.filter((c) => c === active)].map((city) => {
            const p = pins[city];
            const isOn = city === active;
            return (
              <g
                key={city}
                transform={`translate(${p.x} ${p.y}) scale(${isOn ? 1.35 : 1})`}
                className="cursor-pointer"
                onMouseEnter={on(city)}
                onMouseLeave={off}
                onClick={toggle(city)}
              >
                <title>{city}</title>
                {/* Larger invisible hit area for touch */}
                <circle cy="-14" r="14" fill="transparent" />
                <path
                  d={PIN}
                  fill={isOn ? "#E8621A" : "#14284B"}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  className="transition-colors duration-150"
                />
                <circle cy="-15.4" r="3.2" fill="#FFFFFF" />
              </g>
            );
          })}
        </svg>

        {/* Name revealed above the hovered pin */}
        {active && activePin && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md bg-ds-deep px-2.5 py-1 text-sm font-semibold text-white shadow-md"
            style={{ left: `${(activePin.x / W) * 100}%`, top: `calc(${((activePin.y - 34) / H) * 100}% - 4px)` }}
          >
            {active}
          </span>
        )}
      </div>

      {/* City names below the map, linked to the pins both ways */}
      <figcaption className="mt-6">
        <ul className="flex flex-wrap justify-center gap-2">
          {live.map((city) => {
            const isOn = city === active;
            return (
              <li key={city}>
                <button
                  type="button"
                  aria-pressed={isOn}
                  onMouseEnter={on(city)}
                  onMouseLeave={off}
                  onFocus={on(city)}
                  onBlur={off}
                  onClick={toggle(city)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-tag border px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-navy focus-visible:ring-offset-2",
                    isOn
                      ? "border-ds-orange bg-ds-orange text-ds-deep"
                      : "border-border bg-white text-ds-ink hover:border-ds-navy",
                  )}
                >
                  <MapPin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  {city}
                </button>
              </li>
            );
          })}
        </ul>
      </figcaption>
    </figure>
  );
};

export default IndiaMap;

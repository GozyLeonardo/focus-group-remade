"use client";

import { useEffect, useRef, useState } from "react";
import type { OfficeLocation } from "@/data/locations";

export function LocationMap({ locations }: { locations: OfficeLocation[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    let map: import("leaflet").Map | null = null;
    let cancelled = false;

    (async () => {
      try {
        const L = (await import("leaflet")).default;
        await import("leaflet/dist/leaflet.css");
        if (cancelled || !containerRef.current) return;

        map = L.map(containerRef.current, { scrollWheelZoom: false });
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(map);

        const pts = locations.filter((l) => l.coords);
        pts.forEach((l) => {
          L.circleMarker(l.coords!, {
            radius: 8,
            color: "#22b5c7",
            fillColor: l.remote ? "#5a6b8c" : "#22b5c7",
            fillOpacity: 1,
            weight: 2,
          })
            .addTo(map!)
            .bindPopup(`<strong>${l.city}</strong><br/>${l.role}`);
        });

        if (pts.length) {
          map.fitBounds(L.latLngBounds(pts.map((l) => l.coords!)), { padding: [40, 40] });
        } else {
          map.setView([9.0, 8.0], 5);
        }
      } catch {
        setFailed(true);
      }
    })();

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [locations]);

  if (failed) {
    return (
      <div className="flex h-[420px] w-full items-center justify-center rounded-[14px] border border-divider bg-light p-8 text-center">
        <p className="t-body text-slate">
          The interactive map is unavailable right now. Please use the office list below.
        </p>
      </div>
    );
  }

  return <div ref={containerRef} className="z-0 h-[420px] w-full rounded-[14px] border border-divider" aria-label="Map of Focus Group office locations" />;
}

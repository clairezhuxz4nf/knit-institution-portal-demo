import { useMemo, useState } from "react";
import L from "leaflet";
import { MapContainer, Marker, TileLayer, Tooltip } from "react-leaflet";
import { ThemeTag } from "../components/Bits";
import { Page } from "../components/Page";
import { StoryDrawer } from "../components/StoryDrawer";
import { THEMES, THEME_COLORS } from "../data/format";
import { usePortal } from "../data/store";
import type { Era, Place, Story, Theme } from "../data/types";
import { StoryRow } from "./Overview";

const ERAS: Era[] = ["1950s", "1960s", "1970s", "1980s", "1990s", "2000s", "2010s", "2020s"];

/** A pin colored by the place's most common theme, showing its story count. */
function pinIcon(count: number, color: string, selected: boolean) {
  return L.divIcon({
    className: "",
    html: `<div class="pin${selected ? " selected" : ""}" style="background:${color}"><span>${count}</span></div>`,
    iconSize: [34, 34],
    iconAnchor: [4, 34],
  });
}

export function MapPage() {
  const { stories, places, place, contributor } = usePortal();
  const [theme, setTheme] = useState<Theme | "all">("all");
  const [era, setEra] = useState<Era | "all">("all");
  const [selected, setSelected] = useState<Place | null>(null);
  const [open, setOpen] = useState<Story | null>(null);

  const filtered = useMemo(() => stories.filter((s) =>
    s.review !== "hidden"
      && (theme === "all" || s.themes.includes(theme))
      && (era === "all" || s.era === era)), [stories, theme, era]);

  const pins = places.map((p) => {
    const here = filtered.filter((s) => s.placeId === p.id);
    const counts = new Map<Theme, number>();
    here.forEach((s) => s.themes.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)));
    const top = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
    return { place: p, stories: here, color: top ? THEME_COLORS[top] : "#8C6F5D" };
  }).filter((pin) => pin.stories.length > 0);

  const listed = selected ? filtered.filter((s) => s.placeId === selected.id) : filtered;
  // Every place in view, whatever the filters.
  const bounds = useMemo(() => L.latLngBounds(places.map((p) => [p.lat, p.lng] as [number, number])).pad(0.15), [places]);

  return (
    <Page title="Map" subtitle="Where the stories happened. Select a pin to read the stories told about that place.">
      <div className="filter-rows">
        <div className="filter-row">
          <span className="filter-label">Theme</span>
          <div className="chip-group" role="group" aria-label="Theme">
            <button className="button small" aria-pressed={theme === "all"} onClick={() => setTheme("all")}>All</button>
            {THEMES.map((t) => (
              <button key={t} className="button small" aria-pressed={theme === t} onClick={() => setTheme(t)}>
                <span className="chip-dot" style={{ background: THEME_COLORS[t] }} />
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-row">
          <span className="filter-label">Era</span>
          <div className="chip-group" role="group" aria-label="Era">
            <button className="button small" aria-pressed={era === "all"} onClick={() => setEra("all")}>All</button>
            {ERAS.map((e) => (
              <button key={e} className="button small" aria-pressed={era === e} onClick={() => setEra(e)}>{e}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="map-layout">
        <div className="map-frame">
          <MapContainer bounds={bounds} scrollWheelZoom style={{ height: "100%", width: "100%" }}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {pins.map((pin) => (
              <Marker
                key={pin.place.id}
                position={[pin.place.lat, pin.place.lng]}
                icon={pinIcon(pin.stories.length, pin.color, selected?.id === pin.place.id)}
                eventHandlers={{ click: () => setSelected(selected?.id === pin.place.id ? null : pin.place) }}
              >
                <Tooltip direction="top" offset={[12, -30]}>{pin.place.name} · {pin.stories.length}</Tooltip>
              </Marker>
            ))}
          </MapContainer>
        </div>

        <aside className="map-side">
          <section className="card">
            {selected ? (
              <>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <div>
                    <h2 style={{ marginBottom: 2 }}>{selected.name}</h2>
                    <div className="muted small">{selected.nameZh}</div>
                  </div>
                  <button className="icon-button" aria-label="Show all places" onClick={() => setSelected(null)}>×</button>
                </div>
                <p className="small" style={{ marginBottom: 0 }}>{selected.note}</p>
              </>
            ) : (
              <>
                <h2 style={{ marginBottom: 4 }}>All places</h2>
                <p className="small muted" style={{ margin: 0 }}>
                  {filtered.length} stories at {pins.length} places. Pins are colored by each place's most common theme.
                </p>
              </>
            )}
          </section>
          <section className="card">
            <h2>{listed.length} {listed.length === 1 ? "story" : "stories"}</h2>
            {listed.length === 0 && <p className="muted small">No stories match these filters.</p>}
            {listed.map((story) => (
              <StoryRow key={story.id} story={story} onOpen={setOpen} placeName={place(story.placeId).name} teller={contributor(story.contributorId).name} />
            ))}
          </section>
          <section className="card">
            <h2>Legend</h2>
            <div className="tags">{THEMES.map((t) => <ThemeTag key={t} theme={t} />)}</div>
          </section>
        </aside>
      </div>
      {open && <StoryDrawer story={stories.find((s) => s.id === open.id) ?? open} onClose={() => setOpen(null)} />}
    </Page>
  );
}

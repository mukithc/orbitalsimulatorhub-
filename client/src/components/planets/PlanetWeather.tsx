import { useEffect, useState } from "react";
import { PLANET_WEATHER } from "../../data/planetWeather";

type Day = { date: string; max: number; min: number; code: number };

const EARTH_SAMPLE = { latitude: 38.88, longitude: -77.03, label: "sample point near Washington, D.C." };

function sky(code: number): string {
  if (code === 0) return "Clear";
  if (code <= 3) return "Cloudy";
  if (code <= 48) return "Fog";
  if (code <= 67) return "Rain";
  if (code <= 77) return "Snow";
  if (code <= 82) return "Showers";
  return "Storms";
}

export function PlanetWeather({ slug, avgTemperatureC }: { slug: string; avgTemperatureC: number }) {
  const [days, setDays] = useState<Day[] | null>(null);
  const [now, setNow] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (slug !== "earth") return;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${EARTH_SAMPLE.latitude}&longitude=${EARTH_SAMPLE.longitude}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=3&timezone=auto`;
    let cancel = false;
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then((data: { current?: { temperature_2m?: number; weather_code?: number }; daily?: { time: string[]; temperature_2m_max: number[]; temperature_2m_min: number[]; weather_code: number[] } }) => {
        if (cancel || !data.daily) return;
        setNow(data.current?.temperature_2m != null ? `${Math.round(data.current.temperature_2m)}°C, ${sky(data.current.weather_code ?? 0)}` : null);
        setDays(data.daily.time.map((date, i) => ({
          date,
          max: data.daily!.temperature_2m_max[i],
          min: data.daily!.temperature_2m_min[i],
          code: data.daily!.weather_code[i],
        })));
      })
      .catch(() => { if (!cancel) setError("The Earth forecast did not load."); });
    return () => { cancel = true; };
  }, [slug]);

  if (slug === "earth") {
    return (
      <section className="rounded-xl p-6" style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }} aria-label="Earth weather forecast">
        <h2 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>Live weather</h2>
        <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
          Three-day forecast from Open-Meteo for one {EARTH_SAMPLE.label}. It is not a global Earth forecast. The planet&apos;s listed average is {avgTemperatureC}°C.
        </p>
        {error && <p className="mt-3 text-sm" style={{ color: "var(--text-secondary)" }}>{error}</p>}
        {!error && !days && <p className="mt-3 text-sm" style={{ color: "var(--text-muted)" }}>Loading the forecast…</p>}
        {now && <p className="mt-3 font-semibold" style={{ color: "var(--text-primary)" }}>Now: {now}</p>}
        {days && (
          <ul className="mt-3 grid gap-2 sm:grid-cols-3">
            {days.map((day) => (
              <li key={day.date} className="rounded-lg p-3 text-sm" style={{ background: "var(--bg-surface)", border: "1px solid var(--border-color)" }}>
                <div style={{ color: "var(--text-muted)" }}>{day.date}</div>
                <div className="font-semibold" style={{ color: "var(--text-primary)" }}>{sky(day.code)}</div>
                <div style={{ color: "var(--text-secondary)" }}>{Math.round(day.min)}° to {Math.round(day.max)}°C</div>
              </li>
            ))}
          </ul>
        )}
      </section>
    );
  }

  const note = PLANET_WEATHER[slug];
  if (!note) return null;
  return (
    <section className="rounded-xl p-6" style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }} aria-label={`${slug} weather`}>
      <h2 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>Weather</h2>
      <p className="mt-2 font-semibold" style={{ color: "var(--text-primary)" }}>{note.headline}</p>
      <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{note.detail}</p>
      <p className="mt-2 text-xs" style={{ color: "var(--text-muted)" }}>Listed average temperature on this page: {avgTemperatureC}°C. Not a live forecast.</p>
    </section>
  );
}

import React from 'react';
import { HeartPulse, Palette, Mic2, Cpu, Music2, BriefcaseBusiness, Landmark } from 'lucide-react';

const MAP = { HeartPulse, Palette, Mic2, Cpu, Music2, BriefcaseBusiness, Landmark };
export function AreaIcon({ name, size = 22 }) { const C = MAP[name] || Landmark; return <C size={size} strokeWidth={1.6} />; }

export function AstrolabeLogo({ size = 38, light = false }) {
  const stroke = light ? '#C6A265' : '#141C21';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill={light ? '#222D33' : '#141C21'} />
      <circle cx="32" cy="32" r="20" stroke="#C6A265" strokeWidth="1.6" />
      <circle cx="32" cy="32" r="12" stroke="#2A7B76" strokeWidth="1.6" />
      <ellipse cx="32" cy="32" rx="20" ry="8" stroke="#C6A265" strokeWidth="1" opacity=".7" transform="rotate(-28 32 32)" />
      <path d="M32 7v50M7 32h50" stroke={stroke} strokeWidth=".8" opacity=".4" />
      <circle cx="32" cy="32" r="3" fill="#C6A265" />
      <circle cx="48" cy="21" r="2.2" fill="#2A7B76" />
    </svg>
  );
}

export function AstrolabeArt() {
  return (
    <svg className="astrolabe-svg" viewBox="0 0 440 440" fill="none" aria-hidden="true">
      <circle cx="220" cy="220" r="200" stroke="#C6A265" strokeOpacity=".28" />
      <circle cx="220" cy="220" r="168" stroke="#C6A265" strokeOpacity=".45" strokeDasharray="3 7" />
      <circle cx="220" cy="220" r="132" stroke="#2A7B76" strokeOpacity=".55" />
      <circle cx="220" cy="220" r="92" stroke="#C6A265" strokeOpacity=".4" />
      <circle cx="220" cy="220" r="44" stroke="#2A7B76" strokeOpacity=".7" />
      <ellipse cx="220" cy="220" rx="168" ry="72" stroke="#C6A265" strokeOpacity=".5" transform="rotate(-32 220 220)" />
      <ellipse cx="220" cy="220" rx="168" ry="72" stroke="#C6A265" strokeOpacity=".35" transform="rotate(32 220 220)" />
      <path d="M220 12v416M12 220h416" stroke="#C6A265" strokeOpacity=".22" />
      {Array.from({ length: 24 }, (_, i) => {
        const a = i * 15 * Math.PI / 180;
        const x1 = 220 + Math.cos(a) * 194, y1 = 220 + Math.sin(a) * 194;
        const x2 = 220 + Math.cos(a) * (i % 6 === 0 ? 168 : 182), y2 = 220 + Math.sin(a) * (i % 6 === 0 ? 168 : 182);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#C6A265" strokeOpacity={i % 6 === 0 ? '.8' : '.35'} strokeWidth={i % 6 === 0 ? 1.5 : 1} />;
      })}
      <circle cx="220" cy="220" r="7" fill="#C6A265" />
      <circle cx="352" cy="146" r="5" fill="#2A7B76" />
      <circle cx="108" cy="310" r="4" fill="#C6A265" />
    </svg>
  );
}

export function FlagshipGlyph({ variant }) {
  const color = variant === 'med' ? '#2A7B76' : variant === 'art' ? '#B4643A' : '#8B5E83';
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true">
      {variant === 'med' ? (
        <>
          <circle cx="100" cy="100" r="72" stroke={color} strokeWidth="2" />
          <path d="M100 52v96M52 100h96" stroke={color} strokeWidth="14" strokeLinecap="round" />
          <circle cx="100" cy="100" r="30" stroke={color} strokeWidth="1.5" strokeDasharray="4 5" />
        </>
      ) : variant === 'art' ? (
        <>
          <rect x="38" y="38" width="124" height="124" rx="6" stroke={color} strokeWidth="2" />
          <path d="M38 122l42-46 32 30 22-22 28 28" stroke={color} strokeWidth="2" />
          <circle cx="76" cy="72" r="12" stroke={color} strokeWidth="2" />
          <circle cx="100" cy="100" r="66" stroke={color} strokeWidth="1" strokeDasharray="3 6" />
        </>
      ) : (
        <>
          <path d="M100 32c-18 0-30 14-30 34v26c0 20 12 34 30 34s30-14 30-34V66c0-20-12-34-30-34z" stroke={color} strokeWidth="2" />
          <path d="M60 88c0-14 6-26 16-33M140 88c0-14-6-26-16-33M100 126v42M78 168h44" stroke={color} strokeWidth="2" />
          {[70, 85, 100, 115, 130].map(y => <path key={y} d={`M${92 + (y % 3) * 6} ${y}h16`} stroke={color} strokeWidth="2" />)}
        </>
      )}
    </svg>
  );
}

export function SealSvg() {
  return (
    <svg className="cert-seal" viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <circle cx="100" cy="100" r="90" stroke="#C6A265" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="78" stroke="#C6A265" strokeOpacity=".5" strokeDasharray="2 5" />
      <circle cx="100" cy="100" r="56" stroke="#2A7B76" strokeWidth="1.5" />
      <path d="M100 52v96M52 100h96M66 66l68 68M134 66L66 134" stroke="#C6A265" strokeOpacity=".5" />
      <circle cx="100" cy="100" r="12" fill="#C6A265" />
      <text x="100" y="24" textAnchor="middle" fill="#C6A265" fontSize="8" letterSpacing="3">INSTITUTO ASTROLÁBIO</text>
      <text x="100" y="186" textAnchor="middle" fill="#C6A265" fontSize="8" letterSpacing="3">VERITAS · METHODUS · USUS</text>
    </svg>
  );
}

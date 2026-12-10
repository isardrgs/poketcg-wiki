import React from "react";

interface IconProps {
  className?: string;
}

export function PixelPokeball({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} shapeRendering="crispEdges">
      <rect x="5" y="1" width="6" height="1" fill="#090b16" />
      <rect x="3" y="2" width="2" height="1" fill="#090b16" />
      <rect x="11" y="2" width="2" height="1" fill="#090b16" />
      <rect x="2" y="3" width="1" height="2" fill="#090b16" />
      <rect x="13" y="3" width="1" height="2" fill="#090b16" />
      <rect x="1" y="5" width="1" height="6" fill="#090b16" />
      <rect x="14" y="5" width="1" height="6" fill="#090b16" />
      <rect x="2" y="11" width="1" height="2" fill="#090b16" />
      <rect x="13" y="11" width="1" height="2" fill="#090b16" />
      <rect x="3" y="13" width="2" height="1" fill="#090b16" />
      <rect x="11" y="13" width="2" height="1" fill="#090b16" />
      <rect x="5" y="14" width="6" height="1" fill="#090b16" />
      {/* Top red half */}
      <rect x="5" y="2" width="6" height="1" fill="#E3350D" />
      <rect x="3" y="3" width="10" height="2" fill="#E3350D" />
      <rect x="2" y="5" width="12" height="2" fill="#E3350D" />
      <rect x="4" y="3" width="2" height="1" fill="#FF7B5C" />
      {/* Center band */}
      <rect x="2" y="7" width="4" height="2" fill="#090b16" />
      <rect x="10" y="7" width="4" height="2" fill="#090b16" />
      <rect x="6" y="6" width="4" height="1" fill="#090b16" />
      <rect x="6" y="9" width="4" height="1" fill="#090b16" />
      <rect x="6" y="7" width="1" height="2" fill="#090b16" />
      <rect x="9" y="7" width="1" height="2" fill="#090b16" />
      <rect x="7" y="7" width="2" height="2" fill="#FFFFFF" />
      {/* Bottom white half */}
      <rect x="2" y="9" width="4" height="2" fill="#F8FAFC" />
      <rect x="10" y="9" width="4" height="2" fill="#F8FAFC" />
      <rect x="6" y="10" width="4" height="1" fill="#F8FAFC" />
      <rect x="3" y="11" width="10" height="2" fill="#E2E8F0" />
      <rect x="5" y="13" width="6" height="1" fill="#CBD5E1" />
    </svg>
  );
}

export function PixelSearch({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M6 2h8v2H6V2zM4 4h2v2H4V4zm0 2H2v8h2V6zm2 8H4v2h2v-2zm8 2v2H6v-2h8zm2-2h-2v2h2v2h2v2h2v2h2v-2h-2v-2h-2v-2h-2v-2zm0-8h2v8h-2V6zm0 0V4h-2v2h2z" />
    </svg>
  );
}

export function PixelHome({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M14 2h-4v2H8v2H6v2H4v2H2v2h2v10h7v-6h2v6h7V12h2v-2h-2V8h-2V6h-2V4h-2V2zm0 2v2h2v2h2v2h2v2h-2v8h-3v-6H9v6H6v-8H4v-2h2V8h2V6h2V4h4z" />
    </svg>
  );
}

export function PixelCards({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M4 4h12v16H4V4zm2 2v12h8V6H6zm12 2h2v14H8v-2h10V8z" />
    </svg>
  );
}

export function PixelFolder({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M4 4h6v2h2v2h8v12H4V4zm2 2v12h12V10h-8V8H8V6H6z" />
    </svg>
  );
}

export function PixelTrophy({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M16 3H6v2H2v6h2v2h2v2h4v3H7v2h10v-2h-3v-3h4v-2h2v-2h2V5h-4V3h-2zm2 4h2v4h-2V7zM6 7v4H4V7h2zm2 6V5h8v8h-2v2h-4v-2H8z" />
    </svg>
  );
}

export function PixelVolumeOn({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M11 2h2v20h-2v-2H9v-2h2V6H9V4h2V2zM7 8V6h2v2H7zm0 8H3V8h4v2H5v4h2v2zm0 0v2h2v-2H7zm10-6h-2v4h2v-4zm2-2h2v8h-2V8zm0 0V6h-2v2h2zm0 8v2h-2v-2h2z" />
    </svg>
  );
}

export function PixelVolumeOff({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M11 2h2v20h-2v-2H9v-2h2V6H9V4h2V2zM7 8V6h2v2H7zm0 8H3V8h4v2H5v4h2v2zm0 0v2h2v-2H7zm9-6h2v2h2v-2h2v2h-2v2h2v2h-2v-2h-2v2h-2v-2h2v-2h-2v-2z" />
    </svg>
  );
}

export function PixelClose({ className = "w-3.5 h-3.5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M5 5h2v2H5V5zm4 4H7V7h2v2zm2 2H9V9h2v2zm2 0h-2v2H9v2H7v2H5v2h2v-2h2v-2h2v-2h2v2h2v2h2v2h2v-2h-2v-2h-2v-2h-2v-2zm2-2v2h-2V9h2zm2-2v2h-2V7h2zm0 0V5h2v2h-2z" />
    </svg>
  );
}

export function PixelArrowLeft({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20 11v2H8v2H6v-2H4v-2h2V9h2v2h12zM10 7H8v2h2V7zm0 0h2V5h-2v2zm0 10H8v-2h2v2zm0 0h2v2h-2v-2z" />
    </svg>
  );
}

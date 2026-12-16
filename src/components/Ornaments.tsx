import React, { useEffect, useState } from 'react';
import balloonPinkAvif from '../assets/balloon-pink.avif';
import balloonPinkImg from '../assets/balloon-pink.png';
import balloonPinkWebp from '../assets/balloon-pink.webp';
import balloonPurpleAvif from '../assets/balloon-purple.avif';
import balloonPurpleImg from '../assets/balloon-purple.png';
import balloonPurpleWebp from '../assets/balloon-purple.webp';
import pinkButterflyAvif from '../assets/pink-butterfly.avif';
import pinkButterflyImg from '../assets/pink-butterfly.png';
import pinkButterflyWebp from '../assets/pink-butterfly.webp';
import rosePetalAvif from '../assets/rose-petal.avif';
import rosePetalImg from '../assets/rose-petal.png';
import rosePetalWebp from '../assets/rose-petal.webp';
import { playSparkleChime } from '../utils/sound';
import { OptimizedPicture } from './OptimizedPicture';

interface SectionBadgeProps {
  number: string;
  label: string;
  wide?: boolean;
}

export const SectionHeaderBadge: React.FC<SectionBadgeProps> = ({
  number,
  label,
  wide = false,
}) => {
  return (
    <div className="relative flex items-center justify-center select-none my-0.5">
      {/* Left Golden Filigree Flourish */}
      <svg
        width="54"
        height="28"
        viewBox="0 0 54 28"
        fill="none"
        className="w-9 sm:w-12 md:w-13 h-auto -mr-1 opacity-90 shrink-0"
      >
        <path
          d="M52 14C44 14 40 7 32 7C25 7 22 13 26 16C29 18 33 15 31 12C29 9 22 9 16 14C10 19 4 18 2 14"
          stroke="url(#goldGradLeft)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M46 17C40 20 33 21 26 18"
          stroke="url(#goldGradLeft)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        {/* Tiny decorative heart and dots */}
        <path
          d="M17 6.5C17 5.4 15.6 4.8 14.9 5.7C14.2 4.8 12.8 5.4 12.8 6.5C12.8 7.8 14.9 9.1 14.9 9.1C14.9 9.1 17 7.8 17 6.5Z"
          fill="#D4A66A"
          opacity="0.85"
        />
        <circle cx="8" cy="11" r="1.2" fill="#C89A58" />
        <circle cx="38" cy="4.5" r="1" fill="#C89A58" />
        <defs>
          <linearGradient id="goldGradLeft" x1="0" y1="14" x2="54" y2="14" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D6B176" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#B88946" />
            <stop offset="100%" stopColor="#8F6329" />
          </linearGradient>
        </defs>
      </svg>

      {/* Ornate Scalloped Cream & Gold Plaque */}
      <div
        className={`relative flex items-center justify-center ${
          wide ? 'w-[220px] sm:w-[252px]' : 'w-[184px] sm:w-[208px]'
        } h-[38px] sm:h-[42px]`}
      >
        <svg
           viewBox="0 0 260 52"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full drop-shadow-[0_3px_6px_rgba(135,88,65,0.16)]"
        >
          <defs>
            <linearGradient id="plaqueBg" x1="130" y1="2" x2="130" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFDF9" />
              <stop offset="55%" stopColor="#FDF3E7" />
              <stop offset="100%" stopColor="#F6E3CE" />
            </linearGradient>
            <linearGradient id="plaqueGold" x1="0" y1="0" x2="260" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B5894A" />
              <stop offset="30%" stopColor="#E6C992" />
              <stop offset="55%" stopColor="#9E7132" />
              <stop offset="80%" stopColor="#DFC086" />
              <stop offset="100%" stopColor="#9B6E31" />
            </linearGradient>
          </defs>
          {/* Outer scalloped cartel shape */}
          <path
            d="M24 3 H236 C239 10 245 14 252 16 V36 C245 38 239 42 236 49 H24 C21 42 15 38 8 36 V16 C15 14 21 10 24 3 Z"
            fill="url(#plaqueBg)"
            stroke="url(#plaqueGold)"
            strokeWidth="2"
          />
          {/* Inner delicate gold line */}
          <path
            d="M27 7 H233 C236 13 241 16.5 247 18.5 V33.5 C241 35.5 236 39 233 45 H27 C24 39 19 35.5 13 33.5 V18.5 C19 16.5 24 13 27 7 Z"
            stroke="#D8B77E"
            strokeWidth="0.9"
            opacity="0.85"
          />
          {/* Left & Right tiny diamond studs */}
          <circle cx="19" cy="26" r="1.6" fill="#B58847" />
          <circle cx="241" cy="26" r="1.6" fill="#B58847" />
        </svg>

        <span className="relative z-10 font-cormorant font-bold text-[#4C321D] text-[14px] sm:text-[15.5px] tracking-[0.06em] uppercase px-4 whitespace-nowrap">
          {number} {label}
        </span>
      </div>

      {/* Right Golden Filigree Flourish */}
      <svg
        width="54"
        height="28"
        viewBox="0 0 54 28"
        fill="none"
        className="w-9 sm:w-12 md:w-13 h-auto -ml-1 opacity-90 shrink-0 transform scale-x-[-1]"
      >
        <path
          d="M52 14C44 14 40 7 32 7C25 7 22 13 26 16C29 18 33 15 31 12C29 9 22 9 16 14C10 19 4 18 2 14"
          stroke="url(#goldGradRight)"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M46 17C40 20 33 21 26 18"
          stroke="url(#goldGradRight)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M17 6.5C17 5.4 15.6 4.8 14.9 5.7C14.2 4.8 12.8 5.4 12.8 6.5C12.8 7.8 14.9 9.1 14.9 9.1C14.9 9.1 17 7.8 17 6.5Z"
          fill="#D4A66A"
          opacity="0.85"
        />
        <circle cx="8" cy="11" r="1.2" fill="#C89A58" />
        <circle cx="38" cy="4.5" r="1" fill="#C89A58" />
        <defs>
          <linearGradient id="goldGradRight" x1="0" y1="14" x2="54" y2="14" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D6B176" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#B88946" />
            <stop offset="100%" stopColor="#8F6329" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export const DashedArrowRight: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="46"
    height="18"
    viewBox="0 0 46 18"
    fill="none"
    className={`select-none ${className}`}
  >
    <line
      x1="2"
      y1="9"
      x2="34"
      y2="9"
      stroke="#8D6536"
      strokeWidth="2"
      strokeDasharray="3.2 3.6"
      strokeLinecap="round"
    />
    <path
      d="M32 3.5L41.5 9L32 14.5L34.4 9L32 3.5Z"
      fill="#8D6536"
      stroke="#8D6536"
      strokeWidth="0.6"
      strokeLinejoin="round"
    />
  </svg>
);

export const DashedArrowDown: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="18"
    height="42"
    viewBox="0 0 18 42"
    fill="none"
    className={`select-none ${className}`}
  >
    <line
      x1="9"
      y1="2"
      x2="9"
      y2="31"
      stroke="#8D6536"
      strokeWidth="2"
      strokeDasharray="3 3.4"
      strokeLinecap="round"
    />
    <path
      d="M3.5 29L9 38.5L14.5 29L9 31.4L3.5 29Z"
      fill="#8D6536"
      stroke="#8D6536"
      strokeWidth="0.6"
      strokeLinejoin="round"
    />
  </svg>
);

export const HeartDividerOrnament: React.FC<{
  variant?: 'intro' | 'standard';
  className?: string;
}> = ({ variant = 'standard', className = '' }) => {
  if (variant === 'intro') {
    return (
      <svg
        width="176"
        height="20"
        viewBox="0 0 176 20"
        fill="none"
        className={`mx-auto select-none ${className}`}
      >
        {/* Left ornamental spear/scroll tip */}
        <path
          d="M10 10L15 7.5L13.5 10L15 12.5L10 10Z"
          fill="#9B7040"
        />
        <circle cx="18" cy="10" r="1.2" fill="#9B7040" />
        <line x1="19" y1="10" x2="77" y2="10" stroke="#9B7040" strokeWidth="1" />

        {/* Center 3D Pink Heart in Gold Setting */}
        <path
          d="M88 15.8C88 15.8 80.5 11.2 80.5 7C80.5 4.7 82.4 3.2 84.5 3.2C86.1 3.2 87.3 4.1 88 5.3C88.7 4.1 89.9 3.2 91.5 3.2C93.6 3.2 95.5 4.7 95.5 7C95.5 11.2 88 15.8 88 15.8Z"
          fill="url(#introHeartGrad)"
          stroke="#8D5A34"
          strokeWidth="1.1"
        />

        <line x1="99" y1="10" x2="157" y2="10" stroke="#9B7040" strokeWidth="1" />
        <circle cx="158" cy="10" r="1.2" fill="#9B7040" />
        <path
          d="M166 10L161 7.5L162.5 10L161 12.5L166 10Z"
          fill="#9B7040"
        />
        <defs>
          <linearGradient id="introHeartGrad" x1="88" y1="3" x2="88" y2="16" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F79CB0" />
            <stop offset="100%" stopColor="#D35F7A" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  return (
    <svg
      width="150"
      height="16"
      viewBox="0 0 150 16"
      fill="none"
      className={`mx-auto select-none ${className}`}
    >
      <line
        x1="12"
        y1="8"
        x2="65"
        y2="8"
        stroke="url(#lineLeft)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M75 13C75 13 68.5 9.1 68.5 5.4C68.5 3.5 70.1 2.2 71.9 2.2C73.3 2.2 74.4 3 75 4.1C75.6 3 76.7 2.2 78.1 2.2C79.9 2.2 81.5 3.5 81.5 5.4C81.5 9.1 75 13 75 13Z"
        fill="url(#stdHeartGrad)"
        stroke="#A45A52"
        strokeWidth="0.9"
      />
      <line
        x1="85"
        y1="8"
        x2="138"
        y2="8"
        stroke="url(#lineRight)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="lineLeft" x1="12" y1="8" x2="65" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B88756" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#A67448" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="lineRight" x1="85" y1="8" x2="138" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A67448" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#B88756" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="stdHeartGrad" x1="75" y1="2" x2="75" y2="13" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59BB0" />
          <stop offset="100%" stopColor="#D6647E" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export const RsvpTopGoldHeartCrest: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="136"
    height="38"
    viewBox="0 0 136 38"
    fill="none"
    className={`mx-auto select-none ${className}`}
  >
    {/* Tiny upper filigree gold heart */}
    <path
      d="M68 8.5C68 8.5 64 5.8 64 3.6C64 2.3 65 1.5 66.2 1.5C67 1.5 67.6 2 68 2.7C68.4 2 69 1.5 69.8 1.5C71 1.5 72 2.3 72 3.6C72 5.8 68 8.5 68 8.5Z"
      stroke="#B28446"
      strokeWidth="1.1"
      fill="#F7E3BA"
    />
    {/* Left scrollwork */}
    <path
      d="M55 25C46 25 42 19 34 19C28 19 25 23 28 26C30 28 34 26 32 23C30 20 23 21 17 25C12 28 7 27 4 24"
      stroke="#B48547"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M49 28C43 31 36 31 30 28"
      stroke="#B48547"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <circle cx="14" cy="20" r="1.2" fill="#B48547" />
    {/* Right scrollwork */}
    <path
      d="M81 25C90 25 94 19 102 19C108 19 111 23 108 26C106 28 102 26 104 23C106 20 113 21 119 25C124 28 129 27 132 24"
      stroke="#B48547"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M87 28C93 31 100 31 106 28"
      stroke="#B48547"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <circle cx="122" cy="20" r="1.2" fill="#B48547" />
    {/* Center 3D Golden-Rose Heart */}
    <path
      d="M68 33.5C68 33.5 58.5 27.2 58.5 21.4C58.5 18.2 61 16 63.8 16C65.8 16 67.2 17.1 68 18.7C68.8 17.1 70.2 16 72.2 16C75 16 77.5 18.2 77.5 21.4C77.5 27.2 68 33.5 68 33.5Z"
      fill="url(#goldHeart3D)"
      stroke="#9E6E36"
      strokeWidth="1.15"
    />
    {/* Highlight on heart */}
    <ellipse cx="63.5" cy="20.2" rx="2.2" ry="1.3" transform="rotate(-25 63.5 20.2)" fill="#FFF6E5" opacity="0.7" />
    <defs>
      <linearGradient id="goldHeart3D" x1="62" y1="16" x2="74" y2="33" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FBE0B4" />
        <stop offset="45%" stopColor="#E5A878" />
        <stop offset="100%" stopColor="#BA7A45" />
      </linearGradient>
    </defs>
  </svg>
);

export const CalendarIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className}>
    <rect
      x="2.5"
      y="4"
      width="15"
      height="13.5"
      rx="2.5"
      stroke="#C45B71"
      strokeWidth="1.5"
      fill="#FFF8FA"
    />
    <line x1="2.5" y1="8.2" x2="17.5" y2="8.2" stroke="#C45B71" strokeWidth="1.3" />
    <line x1="6.5" y1="2.2" x2="6.5" y2="5.3" stroke="#C45B71" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="13.5" y1="2.2" x2="13.5" y2="5.3" stroke="#C45B71" strokeWidth="1.5" strokeLinecap="round" />
    {/* 3x2 grid dots */}
    <rect x="5.5" y="10.3" width="1.8" height="1.8" rx="0.4" fill="#C45B71" />
    <rect x="9.1" y="10.3" width="1.8" height="1.8" rx="0.4" fill="#C45B71" />
    <rect x="12.7" y="10.3" width="1.8" height="1.8" rx="0.4" fill="#C45B71" />
    <rect x="5.5" y="13.4" width="1.8" height="1.8" rx="0.4" fill="#C45B71" />
    <rect x="9.1" y="13.4" width="1.8" height="1.8" rx="0.4" fill="#C45B71" />
    <rect x="12.7" y="13.4" width="1.8" height="1.8" rx="0.4" fill="#C45B71" />
  </svg>
);

export const ClockIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className}>
    <circle
      cx="10"
      cy="10"
      r="7.5"
      stroke="#C45B71"
      strokeWidth="1.5"
      fill="#FFF8FA"
    />
    <path
      d="M10 5.8V10.2L13.2 11.8"
      stroke="#C45B71"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const LocationPinIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className}>
    <path
      d="M10 17.8C10 17.8 15.8 12.4 15.8 8.1C15.8 4.9 13.2 2.3 10 2.3C6.8 2.3 4.2 4.9 4.2 8.1C4.2 12.4 10 17.8 10 17.8Z"
      fill="#C86278"
      stroke="#B24E64"
      strokeWidth="1.2"
    />
    <circle cx="10" cy="8" r="2.3" fill="#FFF8FA" />
  </svg>
);

export const CheckCircleBadge: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 22 22" fill="none" className={className}>
    <circle
      cx="11"
      cy="11"
      r="9"
      stroke="#B55066"
      strokeWidth="1.5"
      fill="#FCE2EA"
    />
    <path
      d="M7.3 11.3L9.8 13.8L14.8 8.6"
      stroke="#963B4F"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CrossCircleBadge: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 22 22" fill="none" className={className}>
    <circle
      cx="11"
      cy="11"
      r="9"
      stroke="#B55066"
      strokeWidth="1.5"
      fill="#FCE2EA"
    />
    <path
      d="M8.2 8.2L13.8 13.8M13.8 8.2L8.2 13.8"
      stroke="#963B4F"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const FALLING_PETALS = [
  { left: '4%', size: 28, duration: '9.5s', delay: '-1.2s', sway: '28px', opacity: 0.82 },
  { left: '12%', size: 22, duration: '12s', delay: '-4.8s', sway: '-34px', opacity: 0.72 },
  { left: '21%', size: 32, duration: '10.5s', delay: '-2.5s', sway: '36px', opacity: 0.86 },
  { left: '30%', size: 20, duration: '13.5s', delay: '-7.1s', sway: '-24px', opacity: 0.68 },
  { left: '39%', size: 26, duration: '11s', delay: '-0.8s', sway: '30px', opacity: 0.8 },
  { left: '48%', size: 24, duration: '9.8s', delay: '-5.6s', sway: '-32px', opacity: 0.76 },
  { left: '57%', size: 30, duration: '12.5s', delay: '-3.4s', sway: '26px', opacity: 0.84 },
  { left: '66%', size: 21, duration: '10.2s', delay: '-8.2s', sway: '-28px', opacity: 0.7 },
  { left: '75%', size: 29, duration: '11.8s', delay: '-1.9s', sway: '34px', opacity: 0.85 },
  { left: '84%', size: 23, duration: '13s', delay: '-6.3s', sway: '-30px', opacity: 0.74 },
  { left: '92%', size: 27, duration: '10.8s', delay: '-4.1s', sway: '-26px', opacity: 0.8 },
  { left: '16%', size: 25, duration: '14s', delay: '-9.5s', sway: '22px', opacity: 0.75 },
  { left: '52%', size: 19, duration: '11.4s', delay: '-10.2s', sway: '24px', opacity: 0.65 },
  { left: '88%', size: 31, duration: '12.2s', delay: '-7.8s', sway: '-36px', opacity: 0.82 },
];

export const FallingPetals: React.FC = () => (
  <div
    aria-hidden="true"
    className="fixed inset-x-0 top-0 h-[100lvh] pointer-events-none z-20 overflow-hidden contain-strict"
  >
    {FALLING_PETALS.map((petal, idx) => (
      <OptimizedPicture
        key={idx}
        avifSrc={rosePetalAvif}
        webpSrc={rosePetalWebp}
        fallbackSrc={rosePetalImg}
        alt=""
        width={384}
        height={206}
        loading="eager"
        decoding="async"
        style={
          {
            left: petal.left,
            top: '-10vh',
            width: `${petal.size}px`,
            '--petal-duration': petal.duration,
            '--petal-delay': petal.delay,
            '--petal-sway': petal.sway,
            '--petal-opacity': petal.opacity,
          } as React.CSSProperties
        }
        className="absolute h-auto select-none animate-petal-fall"
      />
    ))}
  </div>
);

interface FlowerSpot {
  id: string;
  className: string;
  burstDir: { xSign: number; ySign: number };
}

const DEFAULT_FLOWER_SPOTS: FlowerSpot[] = [
  { id: 'tl', className: 'top-0 left-0 w-[26%] h-[18%]', burstDir: { xSign: 1, ySign: 1 } },
  { id: 'tr', className: 'top-0 right-0 w-[26%] h-[18%]', burstDir: { xSign: -1, ySign: 1 } },
  { id: 'bl', className: 'bottom-0 left-0 w-[30%] h-[20%]', burstDir: { xSign: 1, ySign: -1 } },
  { id: 'br', className: 'bottom-0 right-0 w-[30%] h-[20%]', burstDir: { xSign: -1, ySign: -1 } },
];

const BURST_PETALS = [
  { dx: 18, dy: 28, rot: 120, size: 18 },
  { dx: 42, dy: 14, rot: -110, size: 15 },
  { dx: 10, dy: 48, rot: 165, size: 20 },
  { dx: 34, dy: 42, rot: -150, size: 16 },
  { dx: 52, dy: 28, rot: 95, size: 14 },
  { dx: 24, dy: 12, rot: -85, size: 17 },
];

export const FlowerTapLayer: React.FC<{ includeSides?: boolean }> = ({ includeSides = false }) => {
  const [bursts, setBursts] = useState<Array<{ key: number; spot: FlowerSpot }>>([]);

  const spots = includeSides
    ? [
        ...DEFAULT_FLOWER_SPOTS,
        { id: 'ml', className: 'top-[38%] left-0 w-[16%] h-[18%]', burstDir: { xSign: 1, ySign: -0.4 } },
        { id: 'mr', className: 'top-[38%] right-0 w-[16%] h-[18%]', burstDir: { xSign: -1, ySign: -0.4 } },
      ]
    : DEFAULT_FLOWER_SPOTS;

  const triggerBurst = (e: React.MouseEvent, spot: FlowerSpot) => {
    e.stopPropagation();
    const key = Date.now() + Math.random();
    setBursts((prev) => [...prev, { key, spot }]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.key !== key));
    }, 800);
  };

  return (
    <div className="absolute inset-0 z-20 pointer-events-none">
      {spots.map((spot) => (
        <button
          key={spot.id}
          type="button"
          aria-label="Tap flower"
          onClick={(e) => triggerBurst(e, spot)}
          className={`absolute ${spot.className} pointer-events-auto cursor-pointer bg-transparent border-0 focus:outline-none`}
        />
      ))}

      {bursts.map(({ key, spot }) => (
        <div
          key={key}
          className={`absolute ${spot.className} pointer-events-none flex items-center justify-center`}
        >
          {BURST_PETALS.map((p, i) => (
            <OptimizedPicture
              key={i}
              avifSrc={rosePetalAvif}
              webpSrc={rosePetalWebp}
              fallbackSrc={rosePetalImg}
              alt=""
              width={384}
              height={206}
              decoding="async"
              style={
                {
                  width: `${p.size}px`,
                  '--burst-x': `${p.dx * spot.burstDir.xSign}px`,
                  '--burst-y': `${p.dy * spot.burstDir.ySign}px`,
                  '--burst-rot': `${p.rot}deg`,
                } as React.CSSProperties
              }
              className="absolute h-auto animate-flower-burst"
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export const RibbonBowAnimation: React.FC<{ position: 'top' | 'bottom' }> = ({ position }) => {
  const [flutterKey, setFlutterKey] = useState(0);

  const posClass =
    position === 'top'
      ? 'top-[2.5%] left-[18%] right-[18%] h-[17%]'
      : 'bottom-[2.5%] left-[18%] right-[18%] h-[17%]';

  return (
    <button
      type="button"
      aria-label={`Animate ${position} ribbon`}
      onClick={(e) => {
        e.stopPropagation();
        playSparkleChime('ribbon');
        setFlutterKey((k) => k + 1);
      }}
      className={`absolute ${posClass} z-20 pointer-events-auto cursor-pointer bg-transparent border-0 focus:outline-none flex items-center justify-center overflow-visible`}
    >
      <div
        key={flutterKey}
        className={`w-full h-full flex items-center justify-center ${
          flutterKey > 0 ? 'animate-ribbon-flutter' : ''
        }`}
      >
        <div
          className="w-[72%] h-[58%] rounded-full animate-ribbon-sheen pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,248,250,0.65) 0%, rgba(255,222,233,0.28) 55%, rgba(255,222,233,0) 80%)',
          }}
        />
      </div>
    </button>
  );
};

interface ButterflyState {
  x: number;
  y: number;
  angle: number;
  scale: number;
  size: number;
  isSitting: boolean;
  flightMs: number;
  flapSpeed: string;
}

const FLOWER_PERCHES: Record<'intro' | 'hero' | 'rsvp', Array<{ x: number; y: number; restAngle: number }>> = {
  intro: [
    { x: 11, y: 9, restAngle: 28 },
    { x: 89, y: 10, restAngle: -32 },
    { x: 14, y: 86, restAngle: 22 },
    { x: 85, y: 87, restAngle: -24 },
    { x: 7, y: 45, restAngle: 45 },
    { x: 93, y: 46, restAngle: -42 },
  ],
  hero: [
    { x: 12, y: 11, restAngle: 30 },
    { x: 88, y: 12, restAngle: -28 },
    { x: 16, y: 85, restAngle: 24 },
    { x: 84, y: 86, restAngle: -26 },
  ],
  rsvp: [
    { x: 13, y: 10, restAngle: 26 },
    { x: 87, y: 11, restAngle: -30 },
    { x: 14, y: 87, restAngle: 20 },
    { x: 86, y: 86, restAngle: -22 },
  ],
};

function getInitialButterflies(variant: 'intro' | 'hero' | 'rsvp'): ButterflyState[] {
  const perches = FLOWER_PERCHES[variant];
  return [
    {
      x: perches[0].x,
      y: perches[0].y,
      angle: perches[0].restAngle,
      scale: 1,
      size: 38,
      isSitting: true,
      flightMs: 2400,
      flapSpeed: '1050ms',
    },
    {
      x: perches[1].x,
      y: perches[1].y,
      angle: perches[1].restAngle,
      scale: 0.96,
      size: 32,
      isSitting: false,
      flightMs: 2600,
      flapSpeed: '195ms',
    },
    {
      x: perches[3]?.x ?? 84,
      y: perches[3]?.y ?? 86,
      angle: perches[3]?.restAngle ?? -24,
      scale: 1,
      size: 35,
      isSitting: true,
      flightMs: 2800,
      flapSpeed: '1150ms',
    },
  ];
}

export const ButterflyLayer: React.FC<{ variant: 'intro' | 'hero' | 'rsvp' }> = ({ variant }) => {
  const [butterflies, setButterflies] = useState<ButterflyState[]>(() =>
    getInitialButterflies(variant)
  );

  useEffect(() => {
    const timers: number[] = [];
    let cancelled = false;
    const perches = FLOWER_PERCHES[variant];

    const scheduleNextHop = (idx: number, delayMs: number) => {
      const t = window.setTimeout(() => {
        if (cancelled) return;

        // 65% chance to land on a flower perch, 35% chance for random perimeter flight (avoiding center text)
        const goToFlower = Math.random() < 0.65;
        let target: { x: number; y: number; restAngle: number };
        if (goToFlower) {
          target = perches[Math.floor(Math.random() * perches.length)];
        } else {
          const edge = Math.floor(Math.random() * 4);
          if (edge === 0) {
            target = { x: 8 + Math.random() * 12, y: 15 + Math.random() * 70, restAngle: (Math.random() - 0.5) * 60 };
          } else if (edge === 1) {
            target = { x: 80 + Math.random() * 12, y: 15 + Math.random() * 70, restAngle: (Math.random() - 0.5) * 60 };
          } else if (edge === 2) {
            target = { x: 14 + Math.random() * 72, y: 8 + Math.random() * 10, restAngle: (Math.random() - 0.5) * 60 };
          } else {
            target = { x: 14 + Math.random() * 72, y: 82 + Math.random() * 9, restAngle: (Math.random() - 0.5) * 60 };
          }
        }

        const flightMs = 2000 + Math.floor(Math.random() * 1400);

        setButterflies((prev) =>
          prev.map((b, i) => {
            if (i !== idx) return b;
            const dx = target.x - b.x;
            const dy = target.y - b.y;
            const heading =
              Math.abs(dx) + Math.abs(dy) > 2
                ? Math.atan2(dy, dx) * (180 / Math.PI) + 90
                : target.restAngle;
            return {
              ...b,
              x: target.x + (goToFlower ? (Math.random() - 0.5) * 4 : 0),
              y: target.y + (goToFlower ? (Math.random() - 0.5) * 4 : 0),
              angle: heading,
              scale: 0.92 + Math.random() * 0.16,
              isSitting: false,
              flightMs,
              flapSpeed: `${175 + Math.floor(Math.random() * 45)}ms`,
            };
          })
        );

        // Once arrived, sit on flower (slow wing breathe) or keep fluttering
        const settleTimer = window.setTimeout(() => {
          if (cancelled) return;
          if (goToFlower) {
            setButterflies((prev) =>
              prev.map((b, i) =>
                i === idx
                  ? {
                      ...b,
                      isSitting: true,
                      angle: target.restAngle,
                      flapSpeed: `${950 + Math.floor(Math.random() * 350)}ms`,
                    }
                  : b
              )
            );
            scheduleNextHop(idx, 2200 + Math.floor(Math.random() * 2000));
          } else {
            scheduleNextHop(idx, 350 + Math.floor(Math.random() * 500));
          }
        }, flightMs);

        timers.push(settleTimer);
      }, delayMs);

      timers.push(t);
    };

    // Stagger start times for each of the 3 butterflies
    scheduleNextHop(0, 900);
    scheduleNextHop(1, 200);
    scheduleNextHop(2, 1600);

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [variant]);

  const flutterAway = (e: React.MouseEvent, idx: number) => {
    e.stopPropagation();
    playSparkleChime('butterfly');
    const perches = FLOWER_PERCHES[variant];
    const target = perches[Math.floor(Math.random() * perches.length)];
    setButterflies((prev) =>
      prev.map((b, i) => {
        if (i !== idx) return b;
        const dx = target.x - b.x;
        const dy = target.y - b.y;
        const heading = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
        return {
          ...b,
          x: target.x + (Math.random() - 0.5) * 4,
          y: target.y + (Math.random() - 0.5) * 4,
          angle: heading,
          isSitting: false,
          flightMs: 1700,
          flapSpeed: '170ms',
        };
      })
    );
  };

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-25 pointer-events-none overflow-hidden contain-layout"
    >
      {butterflies.map((b, idx) => (
        <button
          key={idx}
          type="button"
          tabIndex={-1}
          aria-label="Butterfly"
          onClick={(e) => flutterAway(e, idx)}
          style={{
            left: `${b.x}%`,
            top: `${b.y}%`,
            width: `${b.size}px`,
            height: `${Math.round(b.size * 0.82)}px`,
            transform: `translate(-50%, -50%) rotate(${b.angle}deg) scale(${b.scale})`,
            transition: `left ${b.flightMs}ms cubic-bezier(0.37, 0.08, 0.42, 0.96), top ${b.flightMs}ms cubic-bezier(0.28, 0.14, 0.46, 0.94), transform 650ms ease-out`,
          }}
          className="absolute pointer-events-auto cursor-pointer bg-transparent border-0 p-0 focus:outline-none"
        >
          <div
            style={
              {
                '--flap-speed': b.flapSpeed,
                '--wing-angle': b.isSitting ? '24deg' : '58deg',
              } as React.CSSProperties
            }
            className="relative w-full h-full drop-shadow-[0_4px_6px_rgba(122,42,68,0.28)]"
          >
            <OptimizedPicture
              avifSrc={pinkButterflyAvif}
              webpSrc={pinkButterflyWebp}
              fallbackSrc={pinkButterflyImg}
              alt=""
              width={280}
              height={228}
              decoding="async"
              className="absolute inset-0 w-full h-full object-contain butterfly-wing-left pointer-events-none"
            />
            <OptimizedPicture
              avifSrc={pinkButterflyAvif}
              webpSrc={pinkButterflyWebp}
              fallbackSrc={pinkButterflyImg}
              alt=""
              width={280}
              height={228}
              decoding="async"
              className="absolute inset-0 w-full h-full object-contain butterfly-wing-right pointer-events-none"
            />
          </div>
        </button>
      ))}
    </div>
  );
};

export const RsvpButterflyTap: React.FC = () => {
  const [tapKey, setTapKey] = useState(0);

  return (
    <button
      type="button"
      aria-label="Tap golden butterfly"
      onClick={(e) => {
        e.stopPropagation();
        playSparkleChime('butterfly');
        setTapKey((k) => k + 1);
      }}
      className="absolute bottom-[2%] left-[27%] right-[27%] h-[18%] z-20 pointer-events-auto cursor-pointer bg-transparent border-0 focus:outline-none flex items-center justify-center overflow-visible"
    >
      <div
        key={tapKey}
        className={`w-full h-full flex items-center justify-center relative ${
          tapKey > 0 ? 'animate-ribbon-flutter' : ''
        }`}
      >
        <div
          className="w-[74%] h-[62%] rounded-full animate-ribbon-sheen pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,248,225,0.6) 0%, rgba(255,222,233,0.22) 55%, rgba(255,222,233,0) 80%)',
          }}
        />
        {tapKey > 0 &&
          BURST_PETALS.slice(0, 4).map((p, i) => (
            <OptimizedPicture
              key={`${tapKey}-${i}`}
              avifSrc={rosePetalAvif}
              webpSrc={rosePetalWebp}
              fallbackSrc={rosePetalImg}
              alt=""
              width={384}
              height={206}
              decoding="async"
              style={
                {
                  width: `${p.size}px`,
                  '--burst-x': `${(i % 2 === 0 ? 1 : -1) * p.dx}px`,
                  '--burst-y': `${-p.dy}px`,
                  '--burst-rot': `${p.rot}deg`,
                } as React.CSSProperties
              }
              className="absolute h-auto animate-flower-burst pointer-events-none"
            />
          ))}
      </div>
    </button>
  );
};

const HERO_BALLOONS = [
  { type: 'pink', left: '7%', width: 46, duration: '6.4s', delay: '0s', sway: '14px' },
  { type: 'purple', left: '25%', width: 52, duration: '7.0s', delay: '0.35s', sway: '-16px' },
  { type: 'pink', left: '47%', width: 56, duration: '6.2s', delay: '0.15s', sway: '12px' },
  { type: 'purple', left: '67%', width: 50, duration: '7.3s', delay: '0.55s', sway: '-14px' },
  { type: 'pink', left: '84%', width: 48, duration: '6.7s', delay: '0.75s', sway: '-12px' },
] as const;

export const HeroBalloonRelease: React.FC<{ active: boolean }> = ({ active }) => {
  const [visible, setVisible] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);

  useEffect(() => {
    if (active && !hasPlayed) {
      setHasPlayed(true);
      setVisible(true);
      const timer = window.setTimeout(() => {
        setVisible(false);
      }, 8400);
      return () => window.clearTimeout(timer);
    }
  }, [active, hasPlayed]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-30 pointer-events-none overflow-hidden contain-strict"
    >
      {HERO_BALLOONS.map((b, idx) => {
        const isPink = b.type === 'pink';
        return (
          <div
            key={idx}
            style={
              {
                left: b.left,
                top: 0,
                width: `${b.width}px`,
                '--balloon-duration': b.duration,
                '--balloon-delay': b.delay,
                '--balloon-sway': b.sway,
              } as React.CSSProperties
            }
            className="absolute animate-hero-balloon opacity-0"
          >
            <OptimizedPicture
              avifSrc={isPink ? balloonPinkAvif : balloonPurpleAvif}
              webpSrc={isPink ? balloonPinkWebp : balloonPurpleWebp}
              fallbackSrc={isPink ? balloonPinkImg : balloonPurpleImg}
              alt=""
              width={260}
              height={isPink ? 605 : 624}
              loading="eager"
              decoding="async"
              className="w-full h-auto drop-shadow-[0_6px_12px_rgba(128,62,92,0.22)]"
            />
          </div>
        );
      })}
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import card1BgAvif from '../assets/card1-intro.avif';
import card1Bg from '../assets/card1-intro.jpg';
import card1BgWebp from '../assets/card1-intro.webp';
import card2BgAvif from '../assets/card2-hero.avif';
import card2Bg from '../assets/card2-hero.jpg';
import card2BgWebp from '../assets/card2-hero.webp';
import card3BgAvif from '../assets/card3-celebration.avif';
import card3Bg from '../assets/card3-celebration.jpg';
import card3BgWebp from '../assets/card3-celebration.webp';
import card4BgAvif from '../assets/card4-rsvp.avif';
import card4Bg from '../assets/card4-rsvp.jpg';
import card4BgWebp from '../assets/card4-rsvp.webp';
import carriageWheelAvif from '../assets/carriage-wheel.avif';
import carriageWheelImg from '../assets/carriage-wheel.png';
import carriageWheelWebp from '../assets/carriage-wheel.webp';
import celebrationCakeAvif from '../assets/celebration-cake.avif';
import celebrationCakeImg from '../assets/celebration-cake.png';
import celebrationCakeWebp from '../assets/celebration-cake.webp';
import celebrationCrownAvif from '../assets/celebration-crown.avif';
import celebrationCrownImg from '../assets/celebration-crown.png';
import celebrationCrownWebp from '../assets/celebration-crown.webp';
import introRibbonAvif from '../assets/intro-ribbon.avif';
import introRibbonImg from '../assets/intro-ribbon.png';
import introRibbonWebp from '../assets/intro-ribbon.webp';
import royalCarriageAvif from '../assets/royal-carriage.avif';
import royalCarriageImg from '../assets/royal-carriage.png';
import royalCarriageWebp from '../assets/royal-carriage.webp';
import { OptimizedPicture } from './OptimizedPicture';
import {
  ButterflyLayer,
  CalendarIcon,
  CheckCircleBadge,
  CrossCircleBadge,
  FlowerTapLayer,
  HeartDividerOrnament,
  HeroBalloonRelease,
  LocationPinIcon,
  RibbonBowAnimation,
  RsvpButterflyTap,
  RsvpTopGoldHeartCrest,
} from './Ornaments';
import { playSparkleChime } from '../utils/sound';

export interface InvitationData {
  name: string;
  age: string;
  date: string;
  time: string;
  venue: string;
  location: string;
}

interface CardCommonProps {
  data: InvitationData;
  onFieldClick?: (field: keyof InvitationData) => void;
  rsvpChoice?: 'yes' | 'no' | null;
  onRsvpSelect?: (choice: 'yes' | 'no') => void;
  showBalloons?: boolean;
}

/**
 * CARD 01 — 01 INTRO ("A little magic awaits...") + Interactive Ribbon Cover
 */
export const IntroCard01: React.FC<{
  onCardClick?: () => void;
  isOpening?: boolean;
  showRibbon?: boolean;
}> = ({ onCardClick, isOpening = false, showRibbon = false }) => {
  return (
    <div
      onClick={() => {
        if (showRibbon) {
          playSparkleChime('ribbon');
        }
        onCardClick?.();
      }}
      className={`gold-card-frame w-full min-h-[100svh] sm:min-h-0 sm:h-[844px] mx-auto select-none cursor-pointer group ${
        showRibbon ? `intro-cover-layer ${isOpening ? 'is-opening' : ''}` : ''
      }`}
    >
      <div className="gold-card-inner">
        {/* Background Artwork */}
        <OptimizedPicture
          avifSrc={card1BgAvif}
          webpSrc={card1BgWebp}
          fallbackSrc={card1Bg}
          alt="01 Intro Floral Ribbon Background"
          width={941}
          height={1672}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />

        {/* Subtle Inner Gold Hairline Border */}
        <div className="absolute inset-[8px] border border-[#c69853]/45 pointer-events-none" />

        {/* Soft central radial light behind typography for crisp legibility */}
        <div
          className="absolute inset-x-3 top-[24%] bottom-[22%] rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,244,248,0.68) 0%, rgba(255,240,245,0.32) 55%, rgba(255,240,245,0) 80%)',
          }}
        />

        {/* Centered Larger Pink Satin Ribbon Bow & "Tap to Open" Prompt */}
        <div className="relative z-20 flex-1 flex flex-col items-center justify-center px-4 text-center">
          {showRibbon && (
            <div
              className={`w-full flex flex-col items-center pointer-events-none intro-ribbon-layer ${
                isOpening ? 'is-opening' : ''
              }`}
            >
              <OptimizedPicture
                avifSrc={introRibbonAvif}
                webpSrc={introRibbonWebp}
                fallbackSrc={introRibbonImg}
                alt="Tap ribbon to open invitation"
                width={720}
                height={732}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-[78%] max-w-[310px] h-auto object-contain drop-shadow-[0_8px_20px_rgba(142,58,82,0.28)]"
              />
              <span className="mt-4 px-5 py-1.5 rounded-full bg-[#fff8fa]/90 border border-[#d699ab] text-[#6E4726] font-cormorant font-bold text-[clamp(0.85rem,3.5vw,1rem)] tracking-[0.18em] uppercase shadow-sm animate-pulse">
                Tap to Open
              </span>
            </div>
          )}
        </div>

        {/* Interactive Flower Tap Burst Layer */}
        <FlowerTapLayer includeSides />

        {/* Animated Butterflies (Intro) */}
        <ButterflyLayer variant="intro" />
      </div>
    </div>
  );
};

const DEFAULT_COUNTDOWN_MS = ((34 * 24 + 6) * 3600 + 36 * 60 + 3) * 1000;

function getCountdownParts(targetMs: number) {
  const diff = Math.max(0, targetMs - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

/**
 * CARD 02 — 02 HERO INVITATION ("YOU'RE INVITED / [NAME]'s / [AGE]th BIRTHDAY")
 */
export const HeroInvitationCard02: React.FC<CardCommonProps> = ({
  data,
  onFieldClick,
}) => {
  const isDefaultName = data.name === "[NAME]'s";
  const [targetMs, setTargetMs] = useState<number>(() => Date.now() + DEFAULT_COUNTDOWN_MS);
  const [countdown, setCountdown] = useState(() => getCountdownParts(targetMs));

  useEffect(() => {
    const parsed = Date.parse(data.date);
    if (!Number.isNaN(parsed) && parsed > Date.now()) {
      setTargetMs(parsed);
    } else {
      setTargetMs((prev) => (prev > Date.now() ? prev : Date.now() + DEFAULT_COUNTDOWN_MS));
    }
  }, [data.date]);

  useEffect(() => {
    setCountdown(getCountdownParts(targetMs));
    const timer = window.setInterval(() => {
      setCountdown(getCountdownParts(targetMs));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetMs]);

  return (
    <div className="gold-card-frame w-full min-h-[100svh] sm:min-h-0 sm:h-[844px] mx-auto select-none">
      <div className="gold-card-inner">
        {/* Background Artwork (Bow + Gold Rococo Arch Frame + Corner Roses) */}
        <OptimizedPicture
          avifSrc={card2BgAvif}
          webpSrc={card2BgWebp}
          fallbackSrc={card2Bg}
          alt="02 Hero Invitation Floral Rococo Frame"
          width={941}
          height={1672}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />

        {/* Interactive Flower Tap & Top Ribbon Bow Animations */}
        <FlowerTapLayer />
        <RibbonBowAnimation position="top" />
        <ButterflyLayer variant="hero" />

        {/* Inner Content Positioned Inside the Ornate Gold Frame */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center gap-2 pt-[7svh] pb-[6svh] sm:pt-[58px] sm:pb-[50px] px-7 text-center">
          {/* Top tiny filigree gold heart under the bow */}
          <svg
            width="18"
            height="14"
            viewBox="0 0 18 14"
            fill="none"
            className="shrink-0 -mb-0.5 opacity-90"
          >
            <path
              d="M9 12.2C9 12.2 3.5 8.6 3.5 5.2C3.5 3.4 4.9 2.1 6.6 2.1C7.7 2.1 8.5 2.7 9 3.6C9.5 2.7 10.3 2.1 11.4 2.1C13.1 2.1 14.5 3.4 14.5 5.2C14.5 8.6 9 12.2 9 12.2Z"
              stroke="#9D7237"
              strokeWidth="1.2"
              fill="#F8E4BC"
            />
          </svg>

          {/* YOU'RE INVITED */}
          <div className="flex flex-col items-center leading-none -mt-3 mb-2">
            <span className="font-playfair font-bold text-[clamp(1.2rem,5.4vw,1.5rem)] tracking-[0.12em] text-gold-metallic uppercase">
              YOU&apos;RE
            </span>
            <span className="font-playfair font-bold text-[clamp(1.95rem,9vw,2.5rem)] tracking-[0.05em] text-gold-metallic uppercase mt-0.5">
              INVITED
            </span>
          </div>

          {/* Divider 1 */}
          <HeartDividerOrnament className="w-[144px] sm:w-[158px] my-2" />

          {/* [NAME]'s & [AGE]th BIRTHDAY */}
          <div className="flex flex-col items-center w-full mt-1">
            <button
              type="button"
              onClick={() => onFieldClick?.('name')}
              title="Click to customize Name"
              className="group relative focus:outline-none cursor-pointer"
            >
              {isDefaultName ? (
                /* Exact match for the ornate calligraphic [NAME]'s in the reference image */
                <svg
                  viewBox="0 0 265 60"
                  className="w-[218px] sm:w-[236px] h-auto overflow-visible mx-auto"
                >
                  <defs>
                    <linearGradient id="nameRoseGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#CF778C" />
                      <stop offset="100%" stopColor="#B1586E" />
                    </linearGradient>
                  </defs>
                  {/* Decorative left calligraphic swash matching the reference [NAME]'s */}
                  <path
                    d="M 18 46 C 10 49, 10 37, 20 26 C 28 17, 43 13, 52 17 C 43 24, 34 39, 32 47"
                    fill="none"
                    stroke="url(#nameRoseGrad)"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                  <text
                    x="144"
                    y="43"
                    textAnchor="middle"
                    fill="url(#nameRoseGrad)"
                    className="font-cormorant italic font-semibold"
                    fontSize="38"
                    letterSpacing="0.5"
                  >
                    [NAME]’s
                  </text>
                </svg>
              ) : (
                <span className="font-vibes text-[clamp(2.65rem,11.5vw,3.375rem)] leading-tight text-[#C0647B] drop-shadow-[0_1px_0_rgba(255,255,255,0.8)]">
                  {data.name}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => onFieldClick?.('age')}
              title="Click to customize Age"
              className="font-cormorant font-bold text-[clamp(1.15rem,5.2vw,1.4375rem)] tracking-[0.04em] text-[#744D2F] hover:text-[#9c5067] transition-colors cursor-pointer"
            >
              {data.age} BIRTHDAY
            </button>
          </div>

          {/* Divider 2 */}
          <HeartDividerOrnament className="w-[144px] sm:w-[158px] -my-1" />

          {/* Live Countdown Timer (Days / Hours / Minutes / Seconds) */}
          <div className="grid grid-cols-4 gap-2.5 w-full max-w-[236px] mx-auto pt-0.5">
            {[
              { value: countdown.days, label: 'DAYS' },
              { value: countdown.hours, label: 'HOURS' },
              { value: countdown.minutes, label: 'MINUTES' },
              { value: countdown.seconds, label: 'SECONDS' },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center">
                <span className="font-playfair font-bold text-[clamp(1.2rem,5.4vw,1.5rem)] leading-none text-gold-metallic tabular-nums">
                  {item.value}
                </span>
                <span className="font-cormorant font-bold text-[clamp(0.5rem,2.1vw,0.59375rem)] tracking-[0.14em] text-[#744D2F] uppercase mt-1">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * CARD 03 — 03 CELEBRATION ("Let's Celebrate! / A day filled with joy, laughter & sweet memories")
 */
const CAKE_FLAME_POSITIONS = [
  { left: '29.4%', top: '12.2%', delay: '0s' },
  { left: '39.24%', top: '11.8%', delay: '0.25s' },
  { left: '50.13%', top: '10.0%', delay: '0.5s' },
  { left: '60.89%', top: '11.7%', delay: '0.15s' },
  { left: '70.57%', top: '12.2%', delay: '0.4s' },
];

export const CelebrationCard03: React.FC<{
  onCardClick?: () => void;
  showBalloons?: boolean;
}> = ({ onCardClick, showBalloons = false }) => {
  const [flameBoostKey, setFlameBoostKey] = useState(0);
  const [crownShakeKey, setCrownShakeKey] = useState(0);

  return (
    <div
      onClick={onCardClick}
      className="gold-card-frame w-full min-h-[100svh] sm:min-h-0 sm:h-[844px] mx-auto select-none cursor-pointer"
    >
      <div className="gold-card-inner">
        {/* Background Artwork (Balloons, Gifts, Roses) */}
        <OptimizedPicture
          avifSrc={card3BgAvif}
          webpSrc={card3BgWebp}
          fallbackSrc={card3Bg}
          alt="03 Celebration Balloons and Gifts"
          width={941}
          height={1672}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />

        {/* Subtle Inner Gold Hairline Border */}
        <div className="absolute inset-[8px] border border-[#c89d5c]/35 pointer-events-none" />

        {/* Interactive Flower Tap Burst Layer */}
        <FlowerTapLayer />
        <HeroBalloonRelease active={showBalloons} />

        {/* Crown & Typography Centered Above the Cake */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-start pt-[11.5svh] sm:pt-[96px] px-5 text-center pointer-events-none">
          {/* Gold & Pink Heart Crown Above "Let's Celebrate!" with Subtle Top Shine & Tap-to-Shake */}
          <button
            key={crownShakeKey}
            type="button"
            aria-label="Tap crown to shake"
            onClick={(e) => {
              e.stopPropagation();
              setCrownShakeKey((k) => k + 1);
            }}
            className={`relative w-[66%] max-w-[280px] mb-2 pointer-events-auto cursor-pointer bg-transparent border-0 p-0 focus:outline-none overflow-hidden ${
              crownShakeKey > 0 ? 'animate-crown-shake' : ''
            }`}
          >
            <OptimizedPicture
              avifSrc={celebrationCrownAvif}
              webpSrc={celebrationCrownWebp}
              fallbackSrc={celebrationCrownImg}
              alt="Princess Crown"
              width={840}
              height={279}
              loading="lazy"
              decoding="async"
              className="w-full h-auto drop-shadow-[0_4px_10px_rgba(145,82,58,0.22)]"
            />
            {/* Soft Diagonal Shine Sweep */}
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-[34%] animate-crown-shine pointer-events-none"
              style={{
                background:
                  'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,250,230,0.65) 50%, rgba(255,255,255,0) 100%)',
              }}
            />
            {/* Subtle Top Gem Sparkle */}
            <span
              aria-hidden="true"
              className="absolute top-[7%] left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-white/80 blur-[2px] animate-twinkle pointer-events-none"
            />
          </button>

          {/* "Let's Celebrate!" */}
          <div className="flex flex-col items-center leading-none">
            <span className="font-vibes text-[clamp(2.1rem,9.6vw,2.8125rem)] text-[#A34159] leading-[0.86] drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
              Let&apos;s
            </span>
            <span className="font-vibes text-[clamp(2.65rem,12vw,3.5rem)] text-[#9B3A52] leading-[0.88] -mt-0.5 drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
              Celebrate!
            </span>
          </div>

          {/* Pink Heart Divider */}
          <HeartDividerOrnament className="w-[138px] sm:w-[152px] my-1" />

          {/* Subtitle: "A day filled with joy, laughter & sweet memories" */}
          <p className="font-cormorant italic font-semibold text-[clamp(0.875rem,3.8vw,1.03125rem)] leading-[1.2] text-[#3D2320] max-w-[235px] drop-shadow-[0_1px_1px_rgba(255,255,255,0.92)]">
            A day filled with joy,
            <br />
            laughter &amp; sweet memories
          </p>
        </div>

        {/* Bottom Center Birthday Cake with Real Flickering Flames (Tap to Flare High) */}
        <button
          type="button"
          aria-label="Tap cake to make candle flames glow higher"
          onClick={(e) => {
            e.stopPropagation();
            setFlameBoostKey((k) => k + 1);
          }}
          className="absolute bottom-[7%] left-1/2 -translate-x-1/2 z-20 w-[54%] max-w-[230px] cursor-pointer bg-transparent border-0 p-0 focus:outline-none"
        >
          <div className="relative w-full">
            <OptimizedPicture
              avifSrc={celebrationCakeAvif}
              webpSrc={celebrationCakeWebp}
              fallbackSrc={celebrationCakeImg}
              alt="Birthday Cake"
              width={690}
              height={862}
              loading="lazy"
              decoding="async"
              className="w-full h-auto block drop-shadow-[0_10px_18px_rgba(128,58,76,0.28)]"
            />

            {/* 5 Real Animated Candle Flames */}
            {CAKE_FLAME_POSITIONS.map((flame, idx) => (
              <div
                key={`${idx}-${flameBoostKey}`}
                style={{ left: flame.left, top: flame.top }}
                className={`absolute -translate-x-1/2 -translate-y-full pointer-events-none ${
                  flameBoostKey > 0 ? 'animate-real-flame-high' : ''
                }`}
              >
                <div
                  style={{ animationDelay: flame.delay }}
                  className="relative flex items-center justify-center animate-real-flame"
                >
                  {/* Warm Ambient Glow */}
                  <span
                    className={`absolute w-5 h-8 rounded-full blur-[4px] transition-opacity duration-300 ${
                      flameBoostKey > 0 ? 'bg-amber-300/80' : 'bg-amber-300/45'
                    }`}
                  />
                  {/* Slender Realistic Candle Flame SVG */}
                  <svg width="9" height="24" viewBox="0 0 10 26" fill="none" className="relative">
                    <path
                      d="M5 0.8C5 0.8 8.2 10.5 8.2 17.5C8.2 21.8 6.8 24.5 5 24.5C3.2 24.5 1.8 21.8 1.8 17.5C1.8 10.5 5 0.8 5 0.8Z"
                      fill="url(#outerFlameGrad)"
                    />
                    <path
                      d="M5 9.2C5 9.2 6.8 14.5 6.8 18.6C6.8 21.3 6 23 5 23C4 23 3.2 21.3 3.2 18.6C3.2 14.5 5 9.2 5 9.2Z"
                      fill="url(#innerFlameGrad)"
                    />
                    <ellipse cx="5" cy="23.2" rx="1.1" ry="1.2" fill="#4A8FE7" opacity="0.55" />
                    <defs>
                      <linearGradient id="outerFlameGrad" x1="5" y1="0.8" x2="5" y2="24.5" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#FFF9CF" />
                        <stop offset="45%" stopColor="#FFC13B" />
                        <stop offset="85%" stopColor="#FF7A1A" />
                        <stop offset="100%" stopColor="#E85A1B" />
                      </linearGradient>
                      <linearGradient id="innerFlameGrad" x1="5" y1="9.2" x2="5" y2="23" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="100%" stopColor="#FFE678" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </button>

        {/* Continuous Royal Carriage Rolling Right-to-Left Along Bottom Border */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 z-25 pointer-events-none overflow-hidden"
        >
          <div className="w-full animate-carriage-drive">
            <div className="relative w-[33%] max-w-[136px]">
              <OptimizedPicture
                avifSrc={royalCarriageAvif}
                webpSrc={royalCarriageWebp}
                fallbackSrc={royalCarriageImg}
                alt=""
                width={340}
                height={343}
                loading="lazy"
                decoding="async"
                className="w-full h-auto block drop-shadow-[0_4px_8px_rgba(110,60,92,0.22)]"
              />
              {/* Spinning Front Wheel */}
              <OptimizedPicture
                avifSrc={carriageWheelAvif}
                webpSrc={carriageWheelWebp}
                fallbackSrc={carriageWheelImg}
                alt=""
                width={160}
                height={160}
                loading="lazy"
                decoding="async"
                className="absolute left-[3.8%] top-[57.7%] w-[36%] aspect-square animate-wheel-spin pointer-events-none"
              />
              {/* Spinning Rear Wheel */}
              <OptimizedPicture
                avifSrc={carriageWheelAvif}
                webpSrc={carriageWheelWebp}
                fallbackSrc={carriageWheelImg}
                alt=""
                width={160}
                height={160}
                loading="lazy"
                decoding="async"
                className="absolute left-[56%] top-[57.7%] w-[39.5%] aspect-square animate-wheel-spin pointer-events-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * CARD 04 — 04 RSVP ("Will you join us? / YES, I'LL BE THERE / SORRY, CAN'T MAKE IT")
 */
export const RsvpCard04: React.FC<CardCommonProps> = ({
  data,
  onFieldClick,
  rsvpChoice,
  onRsvpSelect,
}) => {
  return (
    <div className="gold-card-frame w-full min-h-[100svh] sm:min-h-0 sm:h-[844px] mx-auto select-none">
      <div className="gold-card-inner">
        {/* Background Artwork (Top Pink Bow, Gold Side Filigree, Bottom Pink Bow & Roses) */}
        <OptimizedPicture
          avifSrc={card4BgAvif}
          webpSrc={card4BgWebp}
          fallbackSrc={card4Bg}
          alt="04 RSVP Floral Satin Bow Frame"
          width={941}
          height={1672}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />

        {/* Interactive Flower Tap, Top Ribbon Bow & Bottom Butterfly Animations */}
        <FlowerTapLayer />
        <RibbonBowAnimation position="top" />
        <RsvpButterflyTap />
        <ButterflyLayer variant="rsvp" />

        {/* Center Content Positioned Between Top Bow and Bottom Bow */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center gap-2.5 pt-[5.5svh] pb-[9svh] sm:pt-[46px] sm:pb-[76px] px-7 text-center">
          {/* Top Golden Heart & Scrollwork Crest */}
          <RsvpTopGoldHeartCrest className="w-[122px] sm:w-[134px] -mb-1.5 shrink-0" />

          {/* "Will you join us?" */}
          <h3 className="font-vibes text-[clamp(2.25rem,10vw,2.875rem)] leading-none -mt-1 text-[#8B354B] drop-shadow-[0_1px_1px_rgba(255,255,255,0.85)]">
            Will you join us?
          </h3>

          {/* Date & Location */}
          <div className="flex flex-col items-start gap-1.5 text-left pl-2 mt-3.5">
            <button
              type="button"
              onClick={() => onFieldClick?.('date')}
              className="flex items-center gap-3 text-[#4A3026] hover:text-[#A84860] transition-colors cursor-pointer"
            >
              <CalendarIcon className="w-[17px] h-[17px] shrink-0" />
              <span className="font-cormorant font-semibold text-[clamp(0.9rem,3.9vw,1.0625rem)] leading-none">
                {data.date}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onFieldClick?.('location')}
              className="flex items-center gap-3 text-[#4A3026] hover:text-[#A84860] transition-colors cursor-pointer"
            >
              <LocationPinIcon className="w-[17px] h-[17px] shrink-0" />
              <span className="font-cormorant font-semibold text-[clamp(0.9rem,3.9vw,1.0625rem)] leading-none">
                {data.location}
              </span>
            </button>
          </div>

          {/* Heart Divider */}
          <HeartDividerOrnament className="w-[146px] sm:w-[162px] -my-0.5" />

          {/* Two Pill RSVP Buttons */}
          <div className="flex flex-col items-center gap-2.5 w-full max-w-[242px]">
            <button
              type="button"
              onClick={() => onRsvpSelect?.('yes')}
              className={`rsvp-pill-btn w-full h-[38px] sm:h-[41px] rounded-full flex items-center px-3.5 gap-2.5 cursor-pointer ${
                rsvpChoice === 'yes' ? 'rsvp-pill-btn-active ring-2 ring-[#b85d76]/40' : ''
              }`}
            >
              <CheckCircleBadge className="w-[21px] h-[21px] shrink-0" />
              <span className="font-cormorant font-bold text-[clamp(0.72rem,3.1vw,0.84375rem)] tracking-[0.04em] text-[#472927] uppercase whitespace-nowrap">
                YES, I&apos;LL BE THERE
              </span>
            </button>

            <button
              type="button"
              onClick={() => onRsvpSelect?.('no')}
              className={`rsvp-pill-btn w-full h-[38px] sm:h-[41px] rounded-full flex items-center px-3.5 gap-2.5 cursor-pointer ${
                rsvpChoice === 'no' ? 'rsvp-pill-btn-active ring-2 ring-[#b85d76]/40' : ''
              }`}
            >
              <CrossCircleBadge className="w-[21px] h-[21px] shrink-0" />
              <span className="font-cormorant font-bold text-[clamp(0.68rem,2.9vw,0.78125rem)] tracking-[0.03em] text-[#472927] uppercase whitespace-nowrap">
                SORRY, CAN&apos;T MAKE IT
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

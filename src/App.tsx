import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import bgMusicUrl from './assets/bg-music.mp3';
import outerBgAvif from './assets/outer-bg.avif';
import outerBg from './assets/outer-bg.jpg';
import outerBgWebp from './assets/outer-bg.webp';
import { OptimizedPicture } from './components/OptimizedPicture';
import {
  CelebrationCard03,
  IntroCard01,
  InvitationData,
} from './components/InvitationCards';

const HeroInvitationCard02 = lazy(() =>
  import('./components/InvitationCards').then((m) => ({ default: m.HeroInvitationCard02 }))
);
const RsvpCard04 = lazy(() =>
  import('./components/InvitationCards').then((m) => ({ default: m.RsvpCard04 }))
);
import { FallingPetals } from './components/Ornaments';

const DEFAULT_TEMPLATE_DATA: InvitationData = {
  name: "Khushi's",
  age: '11th',
  date: '14 Feb',
  time: '[Time]',
  venue: 'Taj view',
  location: 'Taj view',
};

const SAMPLE_FILLED_DATA: InvitationData = {
  name: "Sophia's",
  age: '7th',
  date: 'Saturday, May 24',
  time: '2:00 PM – 5:00 PM',
  venue: 'The Rose Garden Conservatory',
  location: '142 Blossom Lane, Beverly Hills',
};

const STORY_CHAPTERS = [
  {
    number: '01',
    title: 'CELEBRATION',
    subtitle: "Let's Celebrate!",
    description:
      'Tap the satin ribbon on the intro cover to reveal the birthday cake, glowing candles, princess crown, and royal carriage.',
    hint: 'Tap the ribbon to open, or tap the cake & crown.',
  },
  {
    number: '02',
    title: 'HERO INVITATION',
    subtitle: "Khushi's 11th Birthday",
    description:
      'Features the royal gold-framed invitation with the celebrant’s name, milestone age, and live countdown timer.',
    hint: 'Tap the name or age to customize text.',
  },
  {
    number: '03',
    title: 'RSVP',
    subtitle: 'Will You Join Us?',
    description:
      'Displays the celebration date and Taj view venue along with interactive one-tap RSVP response buttons.',
    hint: 'Tap Yes or Sorry inside the phone to RSVP.',
  },
];

export function App() {
  const [data, setData] = useState<InvitationData>(DEFAULT_TEMPLATE_DATA);
  const [rsvpChoice, setRsvpChoice] = useState<'yes' | 'no' | null>(null);
  const [rsvpToast, setRsvpToast] = useState<string | null>(null);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [introState, setIntroState] = useState<'closed' | 'opening' | 'opened'>('closed');
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [desktopStep, setDesktopStep] = useState(0);
  const phoneScrollRef = useRef<HTMLDivElement | null>(null);
  const scrollRafRef = useRef<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const introTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const audio = new Audio(bgMusicUrl);
    audio.loop = true;
    audio.preload = 'none';
    audio.volume = 0.6;
    audioRef.current = audio;

    return () => {
      if (introTimerRef.current !== null) {
        window.clearTimeout(introTimerRef.current);
      }
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (introState !== 'opened') {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [introState]);

  const handleOpenIntro = () => {
    if (introState !== 'closed') return;
    setIntroState('opening');

    // Unlock audio element within the user's tap gesture for mobile Safari/Chrome
    const audio = audioRef.current;
    if (audio) {
      audio.muted = true;
      audio
        .play()
        .then(() => {
          audio.pause();
          audio.currentTime = 0;
          audio.muted = false;
        })
        .catch(() => {
          audio.muted = false;
        });
    }

    introTimerRef.current = window.setTimeout(() => {
      setIntroState('opened');
      const player = audioRef.current;
      if (player) {
        player.muted = false;
        player
          .play()
          .then(() => setIsMusicPlaying(true))
          .catch(() => setIsMusicPlaying(false));
      }
    }, 950);
  };

  const handleToggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isMusicPlaying) {
      audio.pause();
      setIsMusicPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => setIsMusicPlaying(false));
    }
  };

  const handleDesktopStepSelect = (index: number) => {
    if (introState !== 'opened') return;
    setDesktopStep(index);
    const container = phoneScrollRef.current;
    if (container) {
      container.scrollTo({
        top: index * container.clientHeight,
        behavior: 'smooth',
      });
    }
  };

  const handlePhoneScroll = () => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const container = phoneScrollRef.current;
      if (!container || container.clientHeight === 0) return;
      const index = Math.round(container.scrollTop / container.clientHeight);
      if (index >= 0 && index < STORY_CHAPTERS.length) {
        setDesktopStep((prev) => (prev !== index ? index : prev));
      }
    });
  };

  const handleRsvpSelect = (choice: 'yes' | 'no') => {
    setRsvpChoice(choice);
    if (choice === 'yes') {
      setRsvpToast("✨ Wonderful! Your RSVP ('Yes, I'll be there') has been recorded.");
    } else {
      setRsvpToast("💌 Thank you for letting us know! You'll be missed.");
    }
    setTimeout(() => {
      setRsvpToast(null);
    }, 3400);
  };

  const handleFieldClick = () => {
    setIsCustomizerOpen(true);
  };

  return (
    <div className="relative min-h-[100svh] w-full overflow-x-clip bg-[#FCE8EE] flex flex-col items-center justify-center">
      {/* Ambient Full-Viewport Soft Blush Backdrop for Ultra-Wide Screens */}
      <div className="fixed inset-x-0 top-0 h-[100lvh] pointer-events-none z-0 overflow-hidden transform-gpu">
        <OptimizedPicture
          avifSrc={outerBgAvif}
          webpSrc={outerBgWebp}
          fallbackSrc={outerBg}
          alt=""
          width={1536}
          height={1024}
          loading="eager"
          fetchPriority="low"
          decoding="async"
          className="w-full h-full object-cover object-center opacity-50"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(253, 232, 239, 0.7) 0%, rgba(251, 221, 232, 0.45) 100%)',
          }}
        />
      </div>

      {/* Falling Rose Petals Overlay */}
      <FallingPetals />

      {/* Desktop & Laptop 3-Column Interactive Phone Showcase */}
      <div className="hidden lg:flex relative z-10 w-full max-w-[1220px] min-h-[100svh] mx-auto px-8 xl:px-12 items-center justify-center gap-10 xl:gap-16">
        {/* Left Column: Title & Chapter Selector */}
        <aside className="w-[260px] xl:w-[280px] shrink-0 flex flex-col items-start text-left">
          <span className="font-cormorant font-semibold text-[11px] tracking-[0.22em] text-[#8E6236] uppercase mb-2">
            ← STORYBOARD
          </span>
          <h1 className="font-cinzel font-semibold text-[22px] xl:text-[25px] leading-[1.2] tracking-[0.06em] text-[#6E4523] uppercase">
            {data.name.replace(/'s$/i, '')}&apos;s {data.age} Birthday
          </h1>
          <p className="font-cormorant font-semibold text-[11px] tracking-[0.22em] text-[#9C6C42] uppercase mt-2 mb-7">
            AN INTERACTIVE JOURNEY
          </p>

          <div className="flex flex-col gap-2.5 w-full">
            {STORY_CHAPTERS.map((chapter, idx) => {
              const isActive = desktopStep === idx;
              return (
                <button
                  key={chapter.number}
                  type="button"
                  onClick={() => handleDesktopStepSelect(idx)}
                  className={`w-full text-left px-4 py-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                    isActive
                      ? 'border-[#b88948] bg-[#fff7f9]/85 shadow-[0_8px_20px_rgba(162,78,102,0.12)]'
                      : 'border-transparent hover:border-[#d9b280]/60 hover:bg-[#fff7f9]/45 opacity-75 hover:opacity-100'
                  }`}
                >
                  <span
                    className={`font-cormorant font-bold text-xs tracking-widest mt-0.5 ${
                      isActive ? 'text-[#9F6F32]' : 'text-[#8C6854]'
                    }`}
                  >
                    {chapter.number}
                  </span>
                  <div className="flex flex-col">
                    <span
                      className={`font-cinzel font-semibold text-xs tracking-[0.12em] ${
                        isActive ? 'text-[#5C3A22]' : 'text-[#755342]'
                      }`}
                    >
                      {chapter.title}
                    </span>
                    <span className="font-cormorant italic text-xs text-[#8D685A] mt-0.5">
                      {chapter.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Center Column: Gold-Rimmed Phone Mockup */}
        <div className="relative shrink-0 p-[5px] rounded-[48px] bg-gradient-to-br from-[#b8863b] via-[#fff2c8] to-[#9b6c2e] shadow-[0_0_28px_rgba(232,199,136,0.45),0_28px_65px_-12px_rgba(116,52,72,0.38)]">
          <div className="relative w-[370px] xl:w-[390px] h-[min(800px,88vh)] rounded-[43px] bg-[#2a171c] p-[8px] overflow-hidden">
            {/* Dynamic Island / Speaker Pill */}
            <div className="pointer-events-none absolute top-[14px] left-1/2 -translate-x-1/2 z-30 w-[96px] h-[22px] rounded-full bg-[#1a0e11] shadow-inner border border-white/10" />

            {/* Scrollable Mobile Viewport */}
            <div
              ref={phoneScrollRef}
              onScroll={handlePhoneScroll}
              className={`phone-mockup-screen w-full h-full rounded-[35px] ${
                introState === 'opened' ? 'overflow-y-auto' : 'overflow-y-hidden'
              } snap-y snap-mandatory no-scrollbar scroll-smooth bg-[#FCE8EE]`}
            >
              <div className="relative w-full h-full snap-start">
                <CelebrationCard03
                  onCardClick={() => handleDesktopStepSelect(1)}
                  showBalloons={introState === 'opened'}
                />
                {introState !== 'opened' && (
                  <div className="absolute inset-0 z-20">
                    <IntroCard01
                      showRibbon
                      isOpening={introState === 'opening'}
                      onCardClick={handleOpenIntro}
                    />
                  </div>
                )}
              </div>
              {introState !== 'closed' && (
                <Suspense
                  fallback={
                    <div className="gold-card-frame w-full min-h-[100svh] sm:min-h-0 sm:h-[844px] bg-[#FCE8EE]" />
                  }
                >
                  <div className="w-full h-full snap-start">
                    <HeroInvitationCard02 data={data} onFieldClick={handleFieldClick} />
                  </div>
                  <div className="w-full h-full snap-start">
                    <RsvpCard04
                      data={data}
                      onFieldClick={handleFieldClick}
                      rsvpChoice={rsvpChoice}
                      onRsvpSelect={handleRsvpSelect}
                    />
                  </div>
                </Suspense>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Active Step Details */}
        <aside className="w-[260px] xl:w-[280px] shrink-0 flex flex-col items-start text-left">
          <span className="font-cinzel text-[42px] xl:text-[48px] leading-none text-[#A37438]">
            {STORY_CHAPTERS[desktopStep].number}
          </span>
          <h2 className="font-cinzel font-semibold text-base tracking-[0.16em] text-[#5C3A22] uppercase mt-3">
            {STORY_CHAPTERS[desktopStep].title}
          </h2>
          <p className="font-cormorant italic text-base text-[#8D685A] mt-1">
            ({STORY_CHAPTERS[desktopStep].subtitle})
          </p>
          <p className="font-cormorant text-[15px] leading-relaxed text-[#6E4D3F] mt-4">
            {STORY_CHAPTERS[desktopStep].description}
          </p>
          <div className="mt-5 px-4 py-2.5 rounded-xl border border-[#c99e63]/60 bg-[#fff7f9]/70 text-xs font-cormorant font-semibold text-[#6B4735] flex items-center gap-2">
            <span>✦</span>
            <span>{STORY_CHAPTERS[desktopStep].hint}</span>
          </div>
        </aside>
      </div>

      {/* Mobile & Tablet Full-Screen Vertical Stack */}
      <div className="lg:hidden relative z-10 w-full max-w-[430px] mx-auto py-0 px-0 overflow-hidden">
        {/* Top & Bottom Tiled Floral-Ribbon Border Layers Hugging the 2x2 Grid */}
        <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
          {/* Top Half Floral & Ribbon Frame */}
          <OptimizedPicture
            avifSrc={outerBgAvif}
            webpSrc={outerBgWebp}
            fallbackSrc={outerBg}
            alt="Floral Satin Ribbon Frame Top"
            width={1536}
            height={1024}
            loading="eager"
            decoding="async"
            className="w-full h-[53%] object-cover object-top"
          />
          {/* Bottom Half Floral & Ribbon Frame */}
          <OptimizedPicture
            avifSrc={outerBgAvif}
            webpSrc={outerBgWebp}
            fallbackSrc={outerBg}
            alt="Floral Satin Ribbon Frame Bottom"
            width={1536}
            height={1024}
            loading="lazy"
            decoding="async"
            className="w-full h-[53%] -mt-[3%] object-cover object-bottom transform scale-y-[-1]"
          />
          {/* Soft Seamless Center Blend so the 4 Cards Pop Cleanly */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 68% 84% at 50% 50%, rgba(254, 236, 242, 0.86) 0%, rgba(253, 229, 237, 0.62) 56%, rgba(252, 220, 232, 0.04) 92%)',
            }}
          />

          {/* Decorative Golden Gem Octagons & Floating Petals Matching Reference Image */}
          <svg
            viewBox="0 0 1000 1400"
            fill="none"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-90"
            preserveAspectRatio="none"
          >
            <g className="animate-twinkle">
              {/* Left side golden gem studs */}
              <polygon
                points="46,410 52,404 60,404 66,410 66,418 60,424 52,424 46,418"
                fill="#E8C788"
                stroke="#B4843E"
                strokeWidth="1.2"
              />
              <polygon
                points="52,728 58,722 66,722 72,728 72,736 66,742 58,742 52,736"
                fill="#E8C788"
                stroke="#B4843E"
                strokeWidth="1.2"
              />
              <polygon
                points="54,1005 60,999 68,999 74,1005 74,1013 68,1019 60,1019 54,1013"
                fill="#E8C788"
                stroke="#B4843E"
                strokeWidth="1.2"
              />
              {/* Right side golden gem studs */}
              <polygon
                points="912,495 918,489 926,489 932,495 932,503 926,509 918,509 912,503"
                fill="#E8C788"
                stroke="#B4843E"
                strokeWidth="1.2"
              />
              <polygon
                points="918,690 924,684 932,684 938,690 938,698 932,704 924,704 918,698"
                fill="#E8C788"
                stroke="#B4843E"
                strokeWidth="1.2"
              />
            </g>
          </svg>
        </div>

        {/* Vertical Storyboard Stack Container */}
        <main className="relative z-10 w-full mx-auto flex flex-col items-center">
          {/* 01 CELEBRATION with Intro Ribbon Cover Overlay */}
          <div className="relative w-full">
            <CelebrationCard03 showBalloons={introState === 'opened'} />
            {introState !== 'opened' && (
              <div className="absolute inset-0 z-20">
                <IntroCard01
                  showRibbon
                  isOpening={introState === 'opening'}
                  onCardClick={handleOpenIntro}
                />
              </div>
            )}
          </div>

          {introState !== 'closed' && (
            <Suspense
              fallback={
                <div className="gold-card-frame w-full min-h-[100svh] sm:min-h-0 sm:h-[844px] bg-[#FCE8EE]" />
              }
            >
              {/* 02 HERO INVITATION */}
              <HeroInvitationCard02 data={data} onFieldClick={handleFieldClick} />

              {/* 03 RSVP */}
              <RsvpCard04
                data={data}
                onFieldClick={handleFieldClick}
                rsvpChoice={rsvpChoice}
                onRsvpSelect={handleRsvpSelect}
              />
            </Suspense>
          )}
        </main>
      </div>

      {/* RSVP Feedback Toast */}
      {rsvpToast && (
        <div className="fixed bottom-16 left-1/2 -translate-x-1/2 z-50 bg-[#fff9fb]/95 backdrop-blur-md border border-[#d699ab] text-[#5B342E] font-cormorant font-semibold text-base sm:text-lg px-5 py-2.5 rounded-full shadow-[0_10px_25px_rgba(162,78,102,0.28)] flex items-center gap-2.5 animate-bounce">
          <span>{rsvpToast}</span>
        </div>
      )}

      {/* Floating Music Toggle Button in Bottom-Right Corner */}
      {introState === 'opened' && (
        <div className="fixed bottom-3 right-3 z-40 flex items-center opacity-85 hover:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={handleToggleMusic}
            aria-label={isMusicPlaying ? 'Pause background music' : 'Play background music'}
            className={`px-3.5 py-1.5 rounded-full border font-cormorant font-bold text-xs sm:text-sm tracking-wide shadow-md cursor-pointer flex items-center gap-1.5 transition-colors ${
              isMusicPlaying
                ? 'bg-[#fffaf2]/95 border-[#c89c5d] text-[#6E4726]'
                : 'bg-[#fff8fa]/90 border-[#d699ab] text-[#7a3146]'
            }`}
          >
            <span className={isMusicPlaying ? 'animate-pulse' : ''}>
              {isMusicPlaying ? '♫' : '♪'}
            </span>
            <span>{isMusicPlaying ? 'Music On' : 'Music Off'}</span>
          </button>
        </div>
      )}

      {/* Customize Invitation Modal */}
      {isCustomizerOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#3a1d26]/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsCustomizerOpen(false)}
        >
          <div
            className="bg-[#fffaf8] border-2 border-[#d1a76a] rounded-3xl max-w-md w-full p-6 shadow-2xl text-[#4E3224]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#ecd5dc] pb-3 mb-4">
              <h2 className="font-cormorant font-bold text-2xl text-[#754B29]">
                Customize Invitation Suite
              </h2>
              <button
                type="button"
                onClick={() => setIsCustomizerOpen(false)}
                className="w-8 h-8 rounded-full bg-[#fce4ec] text-[#8d3c52] font-bold flex items-center justify-center hover:bg-[#f8cddb] cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="flex gap-2 mb-4">
              <button
                type="button"
                onClick={() => setData(DEFAULT_TEMPLATE_DATA)}
                className="flex-1 py-1.5 px-3 rounded-full text-xs font-cormorant font-bold uppercase tracking-wider border border-[#c89c5d] bg-[#fdf3e7] text-[#5c3d22] hover:bg-[#f9e7d2] cursor-pointer"
              >
                Exact Template ([NAME]&apos;s)
              </button>
              <button
                type="button"
                onClick={() => setData(SAMPLE_FILLED_DATA)}
                className="flex-1 py-1.5 px-3 rounded-full text-xs font-cormorant font-bold uppercase tracking-wider border border-[#d68fa3] bg-[#fde2ea] text-[#7a3146] hover:bg-[#fbd0dd] cursor-pointer"
              >
                Sample Filled (Sophia&apos;s 7th)
              </button>
            </div>

            <div className="space-y-3 font-cormorant">
              <div>
                <label className="block text-sm font-bold text-[#6E4932] mb-0.5">
                  Celebrant Name (Card 02)
                </label>
                <input
                  type="text"
                  value={data.name}
                  onChange={(e) => setData({ ...data, name: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-xl border border-[#dfb6c2] bg-white text-base font-semibold focus:outline-none focus:border-[#b8627a]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-bold text-[#6E4932] mb-0.5">
                    Age (Card 02)
                  </label>
                  <input
                    type="text"
                    value={data.age}
                    onChange={(e) => setData({ ...data, age: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-xl border border-[#dfb6c2] bg-white text-base font-semibold focus:outline-none focus:border-[#b8627a]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#6E4932] mb-0.5">
                    Date (Cards 02 &amp; 04)
                  </label>
                  <input
                    type="text"
                    value={data.date}
                    onChange={(e) => setData({ ...data, date: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-xl border border-[#dfb6c2] bg-white text-base font-semibold focus:outline-none focus:border-[#b8627a]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-bold text-[#6E4932] mb-0.5">
                    Time (Card 02)
                  </label>
                  <input
                    type="text"
                    value={data.time}
                    onChange={(e) => setData({ ...data, time: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-xl border border-[#dfb6c2] bg-white text-base font-semibold focus:outline-none focus:border-[#b8627a]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#6E4932] mb-0.5">
                    Venue (Card 02)
                  </label>
                  <input
                    type="text"
                    value={data.venue}
                    onChange={(e) => setData({ ...data, venue: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-xl border border-[#dfb6c2] bg-white text-base font-semibold focus:outline-none focus:border-[#b8627a]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-[#6E4932] mb-0.5">
                  Location (Card 04)
                </label>
                <input
                  type="text"
                  value={data.location}
                  onChange={(e) => setData({ ...data, location: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-xl border border-[#dfb6c2] bg-white text-base font-semibold focus:outline-none focus:border-[#b8627a]"
                />
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setIsCustomizerOpen(false)}
                className="rsvp-pill-btn px-6 py-2 rounded-full font-cormorant font-bold text-sm uppercase tracking-wider text-[#4a2b29] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

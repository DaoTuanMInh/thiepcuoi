'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  X,
  Copy,
  Check,
  Heart,
  RotateCw,
} from 'lucide-react';
import { serifFont } from '@/lib/fonts';

export interface WishItem {
  _id?: string;
  name: string;
  relation?: string;
  message: string;
  attendance?: string;
  side?: string;
  createdAt?: string | Date;
}

interface Slide5RSVPProps {
  guestName?: string;
  side?: 'nha-trai' | 'nha-gai';
}

// Lịch Tháng 01 - 2027 (Ngày 01/01/2027 là Thứ Sáu - FRI; 09 là SAT; 10 là SUN)
const JAN_2027_WEEKDAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const JAN_2027_CELLS: (number | null)[] = [
  null, null, null, null, 1, 2, 3,
  4, 5, 6, 7, 8, 9, 10,
  11, 12, 13, 14, 15, 16, 17,
  18, 19, 20, 21, 22, 23, 24,
  25, 26, 27, 28, 29, 30, 31,
];

// Hai nhánh trái tim đối xứng ôm từ đỉnh giữa xuống gặp nhau tại đáy nhọn
const HEART_LEFT_HALF =
  'M22 10.2 C18.2 4.2 8.2 4.0 5.6 11.7 C3.0 19.8 11.5 28.4 22 36.8';
const HEART_RIGHT_HALF =
  'M22 10.2 C25.8 4.2 35.8 4.0 38.4 11.7 C41.0 19.8 32.5 28.4 22 36.8';
const HEART_SOLID_PATH =
  'M22 10.2 C18.2 4.2 8.2 4.0 5.6 11.7 C3.0 19.8 11.5 28.4 22 36.8 C32.5 28.4 41.0 19.8 38.4 11.7 C35.8 4.0 25.8 4.2 22 10.2 Z';

// Hình cánh hoa hồng cong mềm mại
const ROSE_PETAL_SHAPE =
  'M0 -2.8 C1.6 -2.4 2.3 -0.4 1.4 1.5 C0.8 2.5 -0.8 2.5 -1.4 1.5 C-2.3 -0.4 -1.6 -2.4 0 -2.8 Z';

// 6 cặp cánh hoa đối xứng (trái & phải) bay tản nhẹ ra khi 2 nét vẽ lướt qua
const HEART_PETAL_PAIRS = [
  { threshold: 0.14, lx: 15.2, ly: 5.8, rx: 28.8, ry: 5.8, dx: 5.2, dy: -4.2, color: '#FF9EBC', scale: 0.95 },
  { threshold: 0.30, lx: 8.1, ly: 8.0, rx: 35.9, ry: 8.0, dx: 6.4, dy: -1.6, color: '#FFD0E0', scale: 0.85 },
  { threshold: 0.46, lx: 4.9, ly: 14.8, rx: 39.1, ry: 14.8, dx: 6.8, dy: 2.0, color: '#F4729C', scale: 1.0 },
  { threshold: 0.62, lx: 7.4, ly: 22.0, rx: 36.6, ry: 22.0, dx: 6.2, dy: 4.2, color: '#FFB0C9', scale: 0.9 },
  { threshold: 0.78, lx: 13.4, ly: 29.3, rx: 30.6, ry: 29.3, dx: 5.2, dy: 5.4, color: '#FF8AB0', scale: 0.95 },
  { threshold: 0.92, lx: 18.8, ly: 34.4, rx: 25.2, ry: 34.4, dx: 4.0, dy: 6.2, color: '#FFD0E0', scale: 0.85 },
];

export default function Slide5RSVP({
  guestName = '',
  side = 'nha-gai',
}: Slide5RSVPProps) {
  const [name, setName] = useState(guestName);
  const [relation, setRelation] = useState('');
  const [message, setMessage] = useState('');
  const [attendance, setAttendance] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const [isWishesOpen, setIsWishesOpen] = useState(false);
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState(false);

  const copyAccountNumber = (acct: string) => {
    navigator.clipboard.writeText(acct);
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2500);
  };

  const [wishes, setWishes] = useState<WishItem[]>([]);
  const [isLoadingWishes, setIsLoadingWishes] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);
  const [calendarVisible, setCalendarVisible] = useState(false);
  const [heartKissed, setHeartKissed] = useState(false);
  const [heartFilled, setHeartFilled] = useState(false);
  const [petalStep, setPetalStep] = useState(0);
  const leftAuraRef = useRef<SVGPathElement>(null);
  const rightAuraRef = useRef<SVGPathElement>(null);
  const leftStrokeRef = useRef<SVGPathElement>(null);
  const rightStrokeRef = useRef<SVGPathElement>(null);
  const leftBeadRef = useRef<SVGGElement>(null);
  const rightBeadRef = useRef<SVGGElement>(null);
  const liquidClipRectRef = useRef<SVGRectElement>(null);

  const weddingDay = side === 'nha-trai' ? 17 : 10;
  const coupleDisplay =
    side === 'nha-trai' ? 'Quốc Đại & Mai Phương' : 'Mai Phương & Quốc Đại';

  useEffect(() => {
    const el = calendarRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setCalendarVisible(true);
          }
        });
      },
      { threshold: 0.25 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Hiệu ứng: 2 nhánh đối xứng có cánh hoa dẫn đầu & tung cánh hoa dọc đường vẽ -> mực hồng dâng đầy -> đập nhịp + tim mini bay
  useEffect(() => {
    if (!calendarVisible) return;

    const leftAura = leftAuraRef.current;
    const rightAura = rightAuraRef.current;
    const leftEl = leftStrokeRef.current;
    const rightEl = rightStrokeRef.current;
    const leftBead = leftBeadRef.current;
    const rightBead = rightBeadRef.current;
    const clipRect = liquidClipRectRef.current;
    if (!leftAura || !rightAura || !leftEl || !rightEl || !leftBead || !rightBead || !clipRect) return;

    const leftLen = leftEl.getTotalLength();
    const rightLen = rightEl.getTotalLength();

    leftEl.style.strokeDasharray = `${leftLen}`;
    leftEl.style.strokeDashoffset = `${leftLen}`;
    rightEl.style.strokeDasharray = `${rightLen}`;
    rightEl.style.strokeDashoffset = `${rightLen}`;
    leftAura.style.strokeDasharray = `${leftLen}`;
    leftAura.style.strokeDashoffset = `${leftLen}`;
    rightAura.style.strokeDasharray = `${rightLen}`;
    rightAura.style.strokeDashoffset = `${rightLen}`;
    leftBead.style.opacity = '0';
    rightBead.style.opacity = '0';
    clipRect.setAttribute('y', '40');
    clipRect.setAttribute('height', '0');

    const DELAY_MS = 320;
    const DRAW_MS = 2150;
    const FILL_MS = 780;
    const startTime = performance.now() + DELAY_MS;
    let rafId = 0;
    let kissedTriggered = false;
    let lastPetalStep = 0;

    const tick = (now: number) => {
      if (now < startTime) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const elapsed = now - startTime;

      if (elapsed <= DRAW_MS) {
        // Pha 1: Hai nhánh vẽ đối xứng ôm quanh ngày cưới kèm cánh hoa bay nhẹ
        const raw = elapsed / DRAW_MS;
        const eased = -(Math.cos(Math.PI * raw) - 1) / 2;

        const leftOff = leftLen * (1 - eased);
        const rightOff = rightLen * (1 - eased);
        leftEl.style.strokeDashoffset = `${leftOff}`;
        rightEl.style.strokeDashoffset = `${rightOff}`;
        leftAura.style.strokeDashoffset = `${leftOff}`;
        rightAura.style.strokeDashoffset = `${rightOff}`;

        const lDist = eased * leftLen;
        const rDist = eased * rightLen;
        const lp = leftEl.getPointAtLength(lDist);
        const rp = rightEl.getPointAtLength(rDist);
        const lpAhead = leftEl.getPointAtLength(Math.min(leftLen, lDist + 0.8));
        const rpAhead = rightEl.getPointAtLength(Math.min(rightLen, rDist + 0.8));

        // Góc hướng tự nhiên theo tiếp tuyến đường cong + nhịp nghiêng cánh hoa dịu nhẹ
        const flutter = Math.sin(raw * Math.PI * 5) * 16;
        const lAngle = (Math.atan2(lpAhead.y - lp.y, lpAhead.x - lp.x) * 180) / Math.PI + 90 + flutter;
        const rAngle = (Math.atan2(rpAhead.y - rp.y, rpAhead.x - rp.x) * 180) / Math.PI + 90 - flutter;

        const tipOpacity = raw < 0.08 ? raw / 0.08 : raw > 0.91 ? Math.max(0, (1 - raw) / 0.09) : 1;
        const tipScale = raw < 0.08 ? 0.5 + 0.5 * tipOpacity : raw > 0.91 ? 0.45 + 0.55 * tipOpacity : 1;

        leftBead.setAttribute(
          'transform',
          `translate(${lp.x.toFixed(2)} ${lp.y.toFixed(2)}) rotate(${lAngle.toFixed(1)}) scale(${tipScale.toFixed(3)})`
        );
        rightBead.setAttribute(
          'transform',
          `translate(${rp.x.toFixed(2)} ${rp.y.toFixed(2)}) rotate(${rAngle.toFixed(1)}) scale(${tipScale.toFixed(3)})`
        );
        leftBead.style.opacity = `${tipOpacity}`;
        rightBead.style.opacity = `${tipOpacity}`;

        // Nhả từng cặp cánh hoa đối xứng khi 2 nét vẽ đi qua
        let nextStep = lastPetalStep;
        while (nextStep < HEART_PETAL_PAIRS.length && eased >= HEART_PETAL_PAIRS[nextStep].threshold) {
          nextStep += 1;
        }
        if (nextStep !== lastPetalStep) {
          lastPetalStep = nextStep;
          setPetalStep(nextStep);
        }

        rafId = requestAnimationFrame(tick);
      } else {
        // Kết thúc pha vẽ viền -> bật lóe sáng điểm hội tụ đáy tim & chuyển sang pha dâng đầy mực hồng
        if (!kissedTriggered) {
          kissedTriggered = true;
          leftEl.style.strokeDashoffset = '0';
          rightEl.style.strokeDashoffset = '0';
          leftAura.style.strokeDashoffset = '0';
          rightAura.style.strokeDashoffset = '0';
          leftBead.style.opacity = '0';
          rightBead.style.opacity = '0';
          setHeartKissed(true);
        }

        const fillRaw = Math.min(1, (elapsed - DRAW_MS) / FILL_MS);
        const fillEased = 1 - Math.pow(1 - fillRaw, 3);
        const fillHeight = fillEased * 38;
        const fillY = 39 - fillHeight;
        clipRect.setAttribute('y', fillY.toFixed(2));
        clipRect.setAttribute('height', fillHeight.toFixed(2));

        if (fillRaw < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          clipRect.setAttribute('y', '0');
          clipRect.setAttribute('height', '42');
          setHeartFilled(true);
        }
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [calendarVisible]);

  useEffect(() => {
    if (guestName && !name) {
      setName(guestName);
    }
  }, [guestName, name]);

  const fetchWishes = async () => {
    setIsLoadingWishes(true);
    try {
      const targetSide = side === 'nha-trai' ? 'nha-trai' : 'nha-gai';
      const url = `/api/wishes?side=${encodeURIComponent(targetSide)}`;
      const res = await fetch(url, {
        cache: 'no-store',
        headers: {
          Pragma: 'no-cache',
          'Cache-Control': 'no-cache',
        },
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.wishes)) {
        setWishes(data.wishes);
      }
    } catch (err) {
      console.warn('Error fetching wishes:', err);
    } finally {
      setIsLoadingWishes(false);
    }
  };

  useEffect(() => {
    fetchWishes();
  }, [side]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('Vui lòng nhập tên của Quý khách.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/wishes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          relation: relation.trim(),
          message: message.trim(),
          attendance: attendance || 'Xác nhận tham dự',
          side: side || 'nha-gai',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitSuccess(true);
        setMessage('');
        setRelation('');
        await fetchWishes();
        setTimeout(() => {
          setIsWishesOpen(true);
          setSubmitSuccess(false);
        }, 1200);
      } else {
        alert(data.error || 'Có lỗi xảy ra, vui lòng thử lại.');
      }
    } catch (err) {
      console.error(err);
      alert('Có lỗi kết nối. Vui lòng thử lại sau.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatTime = (dateInput?: string | Date) => {
    if (!dateInput) return 'Vừa xong';
    const date = new Date(dateInput);
    if (isNaN(date.getTime())) return 'Vừa xong';
    const diff = Math.floor((Date.now() - date.getTime()) / 1000);
    if (diff < 60) return 'Vừa xong';
    if (diff < 3600) return `${Math.floor(diff / 60)} phút trước`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} giờ trước`;
    return date.toLocaleDateString('vi-VN');
  };

  return (
    <section className="relative w-full bg-[#FEDBE7] pt-0 pb-12 select-none overflow-x-hidden">
      <div className="relative w-full max-w-[430px] sm:max-w-[450px] mx-auto flex flex-col items-center">
        {/* ============================================================== */}
        {/* 1. LỊCH THÁNG 01 PHỦ MỜ ĐỒNG NHẤT MÀU NỀN #FEDBE7 */}
        {/* ============================================================== */}
        <div
          ref={calendarRef}
          className="relative w-full min-h-[385px] sm:min-h-[425px] bg-[#FEDBE7] overflow-hidden py-11 sm:py-14 px-4 sm:px-6 mb-8 flex flex-col justify-center"
        >
          {/* Nền ảnh cưới rõ nét vừa phải phía sau lịch, hòa biên cùng nền #FEDBE7 */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/album_4.jpg"
              alt=""
              aria-hidden="true"
              fill
              unoptimized
              sizes="(max-width: 480px) 100vw, 450px"
              className="object-cover object-top w-full h-full opacity-62"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#FEDBE7]/55 via-[#FEDBE7]/25 to-[#FEDBE7]/62" />
          </div>

          <div className="relative z-10 w-full flex flex-col items-center text-center">
            <h3
              style={{
                fontFamily: "'Imperial Script', cursive",
                opacity: calendarVisible ? 1 : 0,
                transform: calendarVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, -18px, 0)',
                transition:
                  'opacity 850ms ease-out 60ms, transform 1000ms cubic-bezier(0.16, 1, 0.3, 1) 60ms',
              }}
              className="font-script text-[44px] sm:text-[50px] text-[#9D2B4C] leading-[1.1] mb-5 drop-shadow-[0_1px_6px_rgba(255,246,249,0.9)]"
            >
              Tháng 01
            </h3>

            {/* Thứ trong tuần: MON -> SUN */}
            <div
              style={{
                opacity: calendarVisible ? 1 : 0,
                transition: 'opacity 750ms ease-out 160ms',
              }}
              className={`${serifFont.className} w-full grid grid-cols-7 gap-y-2 text-center mb-4`}
            >
              {JAN_2027_WEEKDAYS.map((day) => (
                <span
                  key={day}
                  className="text-[11px] sm:text-[12px] font-bold text-[#9D2B4C] tracking-[0.04em]"
                >
                  {day}
                </span>
              ))}
            </div>

            {/* Các ngày Tháng 01/2027 - Vẽ 1 vòng viền trái tim quanh ngày cưới rồi tô đậm & đập nhịp */}
            <div
              style={{
                fontVariantNumeric: 'lining-nums tabular-nums',
                opacity: calendarVisible ? 1 : 0,
                transition: 'opacity 750ms ease-out 200ms',
              }}
              className={`${serifFont.className} w-full grid grid-cols-7 gap-y-4 sm:gap-y-5 text-center items-center`}
            >
              {JAN_2027_CELLS.map((day, idx) => {
                if (day === null) return <span key={`empty-${idx}`} />;

                if (day === weddingDay) {
                  return (
                    <div
                      key={day}
                      className="relative flex items-center justify-center mx-auto w-11 h-11"
                      aria-label={`Ngày cưới ${weddingDay} tháng 01 năm 2027`}
                    >
                      {/* 1. Vòng sóng hồng lan tỏa sau khi trái tim dâng đầy */}
                      {heartFilled && (
                        <span
                          aria-hidden="true"
                          className="animate-calendar-heart-ripple absolute inset-1.5 rounded-full border-2 border-[#DF4C78]/75 bg-[#DF4C78]/15 pointer-events-none"
                        />
                      )}

                      {/* 2. Hai trái tim mini trong suốt bay nhẹ lên sau khi tim đã đầy */}
                      {heartFilled && (
                        <>
                          <svg
                            viewBox="0 0 16 15"
                            className="animate-calendar-mini-float-a absolute -top-1 left-1 w-2.5 h-2.5 pointer-events-none"
                            aria-hidden="true"
                          >
                            <path
                              d="M8 3.2 C6.4 0.8 2.2 0.8 1.2 4.0 C0.2 7.3 3.8 10.6 8 13.8 C12.2 10.6 15.8 7.3 14.8 4.0 C13.8 0.8 9.6 0.8 8 3.2 Z"
                              fill="#F06292"
                            />
                          </svg>
                          <svg
                            viewBox="0 0 16 15"
                            className="animate-calendar-mini-float-b absolute -top-0.5 right-1 w-2 h-2 pointer-events-none"
                            aria-hidden="true"
                          >
                            <path
                              d="M8 3.2 C6.4 0.8 2.2 0.8 1.2 4.0 C0.2 7.3 3.8 10.6 8 13.8 C12.2 10.6 15.8 7.3 14.8 4.0 C13.8 0.8 9.6 0.8 8 3.2 Z"
                              fill="#FF8EB2"
                            />
                          </svg>
                        </>
                      )}

                      {/* 3. Trái tim: 2 nhánh đối xứng ôm từ đỉnh xuống đáy -> mực hồng dâng đầy -> nhịp đập */}
                      <svg
                        viewBox="0 0 44 42"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className={`absolute -inset-0.5 w-[calc(100%+4px)] h-[calc(100%+4px)] overflow-visible pointer-events-none ${
                          heartFilled
                            ? 'animate-calendar-heart-beat drop-shadow-[0_3px_10px_rgba(223,76,120,0.45)]'
                            : ''
                        }`}
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient id="heartLiquidGrad" x1="22" y1="6" x2="22" y2="38" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#EC5B88" />
                            <stop offset="55%" stopColor="#DF4C78" />
                            <stop offset="100%" stopColor="#C93A65" />
                          </linearGradient>
                          <linearGradient id="leadPetalGrad" x1="0" y1="-3" x2="0" y2="3" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#FFF0F5" />
                            <stop offset="48%" stopColor="#FF8CB4" />
                            <stop offset="100%" stopColor="#DF4C78" />
                          </linearGradient>
                          <radialGradient id="pearlBeadGlow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                            <stop offset="55%" stopColor="#FFB0CC" stopOpacity="0.5" />
                            <stop offset="100%" stopColor="#DF4C78" stopOpacity="0" />
                          </radialGradient>
                          <clipPath id="heartLiquidClip">
                            <rect ref={liquidClipRectRef} x="0" y="40" width="44" height="0" />
                          </clipPath>
                        </defs>

                        {/* Nền mực hồng dâng đầy dần từ đáy tim lên đỉnh */}
                        <path
                          d={HEART_SOLID_PATH}
                          fill="url(#heartLiquidGrad)"
                          clipPath="url(#heartLiquidClip)"
                        />

                        {/* Lớp ánh hồng phấn mềm lót dưới 2 nét vẽ */}
                        <path
                          ref={leftAuraRef}
                          d={HEART_LEFT_HALF}
                          stroke="#F8BBD0"
                          strokeOpacity={heartFilled ? '0' : '0.55'}
                          strokeWidth="4.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="transition-opacity duration-500"
                          style={{ strokeDasharray: 120, strokeDashoffset: 120 }}
                        />
                        <path
                          ref={rightAuraRef}
                          d={HEART_RIGHT_HALF}
                          stroke="#F8BBD0"
                          strokeOpacity={heartFilled ? '0' : '0.55'}
                          strokeWidth="4.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="transition-opacity duration-500"
                          style={{ strokeDasharray: 120, strokeDashoffset: 120 }}
                        />

                        {/* 2 nhánh viền đối xứng ôm từ đỉnh giữa xuống gặp nhau ở đáy */}
                        <path
                          ref={leftStrokeRef}
                          d={HEART_LEFT_HALF}
                          stroke="#DF4C78"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ strokeDasharray: 120, strokeDashoffset: 120 }}
                        />
                        <path
                          ref={rightStrokeRef}
                          d={HEART_RIGHT_HALF}
                          stroke="#DF4C78"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{ strokeDasharray: 120, strokeDashoffset: 120 }}
                        />

                        {/* Các cặp cánh hoa hồng bay tản nhẹ ra dọc 2 nét vẽ khi đang chạy */}
                        {HEART_PETAL_PAIRS.slice(0, petalStep).map((pair, pIdx) => (
                          <React.Fragment key={pIdx}>
                            {/* Cánh hoa nhánh trái */}
                            <g transform={`translate(${pair.lx} ${pair.ly})`}>
                              <g
                                className="animate-calendar-petal-flutter"
                                style={
                                  {
                                    '--px': `${-pair.dx}px`,
                                    '--py': `${pair.dy}px`,
                                    '--r0': `${-20 - pIdx * 10}deg`,
                                    '--r1': `${-55 - pIdx * 12}deg`,
                                    '--r2': `${-95 - pIdx * 14}deg`,
                                    '--r3': `${-135 - pIdx * 15}deg`,
                                  } as React.CSSProperties
                                }
                              >
                                <path
                                  d={ROSE_PETAL_SHAPE}
                                  transform={`scale(${pair.scale})`}
                                  fill={pair.color}
                                  stroke="#DF4C78"
                                  strokeOpacity="0.28"
                                  strokeWidth="0.3"
                                />
                              </g>
                            </g>
                            {/* Cánh hoa nhánh phải */}
                            <g transform={`translate(${pair.rx} ${pair.ry})`}>
                              <g
                                className="animate-calendar-petal-flutter"
                                style={
                                  {
                                    '--px': `${pair.dx}px`,
                                    '--py': `${pair.dy}px`,
                                    '--r0': `${20 + pIdx * 10}deg`,
                                    '--r1': `${55 + pIdx * 12}deg`,
                                    '--r2': `${95 + pIdx * 14}deg`,
                                    '--r3': `${135 + pIdx * 15}deg`,
                                  } as React.CSSProperties
                                }
                              >
                                <path
                                  d={ROSE_PETAL_SHAPE}
                                  transform={`scale(${pair.scale})`}
                                  fill={pair.color}
                                  stroke="#DF4C78"
                                  strokeOpacity="0.28"
                                  strokeWidth="0.3"
                                />
                              </g>
                            </g>
                          </React.Fragment>
                        ))}

                        {/* 2 cánh hoa hồng mềm mại dẫn đầu 2 nhánh đối xứng */}
                        <g ref={leftBeadRef} style={{ opacity: 0 }}>
                          <circle cx="0" cy="0" r="4.6" fill="url(#pearlBeadGlow)" />
                          <path
                            d={ROSE_PETAL_SHAPE}
                            transform="scale(1.35)"
                            fill="url(#leadPetalGrad)"
                            stroke="#C93A65"
                            strokeOpacity="0.35"
                            strokeWidth="0.3"
                          />
                        </g>
                        <g ref={rightBeadRef} style={{ opacity: 0 }}>
                          <circle cx="0" cy="0" r="4.6" fill="url(#pearlBeadGlow)" />
                          <path
                            d={ROSE_PETAL_SHAPE}
                            transform="scale(1.35)"
                            fill="url(#leadPetalGrad)"
                            stroke="#C93A65"
                            strokeOpacity="0.35"
                            strokeWidth="0.3"
                          />
                        </g>

                        {/* Điểm lóe sáng dịu khi 2 nhánh chạm nhau ở đáy tim */}
                        {heartKissed && (
                          <circle
                            cx="22"
                            cy="36.8"
                            r="4.5"
                            fill="none"
                            stroke="#FFD6E5"
                            strokeWidth="1.5"
                            className="animate-calendar-kiss-flash"
                          />
                        )}
                      </svg>

                      {/* 4. Số ngày cưới chuyển mượt từ đỏ rượu sang trắng khi mực hồng dâng đầy */}
                      <span
                        className={`animate-calendar-day-white relative z-10 text-[13.5px] font-semibold pb-0.5 ${
                          heartKissed ? 'text-white' : 'text-[#9A3D58]'
                        }`}
                      >
                        {day}
                      </span>
                    </div>
                  );
                }

                return (
                  <span
                    key={day}
                    className="h-11 flex items-center justify-center text-[14px] sm:text-[15px] text-[#9A3D58] font-medium"
                  >
                    {day}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* 2. FORM XÁC NHẬN THAM DỰ (4 Ô BO TRÒN + 2 NÚT HỒNG ĐẬM) */}
        {/* ============================================================== */}
        <div className="w-full px-5 sm:px-6 flex flex-col items-center">
          <h2
            style={{ fontFamily: "'Imperial Script', cursive" }}
            className="font-script text-[44px] sm:text-[52px] text-[#9D2B4C] leading-[1.15] mb-5 text-center"
          >
            Xác Nhận Tham Dự
          </h2>

          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-3.5">
            {/* Ô 1: Tên của Quý khách? */}
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tên của Quý khách?"
              required
              className={`${serifFont.className} w-full px-5 py-3 rounded-full bg-[#FFF5F9]/65 border border-[#C76C8B]/75 text-[#82203E] placeholder-[#A85A74] text-[14.5px] sm:text-[15.5px] font-normal focus:outline-none focus:ring-2 focus:ring-[#DF4C78]/35 transition-all`}
            />

            {/* Ô 2: Quý khách là gì của Chú Rể & Cô Dâu / Dâu Rể? */}
            <input
              type="text"
              value={relation}
              onChange={(e) => setRelation(e.target.value)}
              placeholder={
                side === 'nha-trai'
                  ? 'Quý khách là gì của Chú Rể & Cô Dâu?'
                  : 'Quý khách là gì của Dâu Rể?'
              }
              className={`${serifFont.className} w-full px-5 py-3 rounded-full bg-[#FFF5F9]/65 border border-[#C76C8B]/75 text-[#82203E] placeholder-[#A85A74] text-[14.5px] sm:text-[15.5px] font-normal focus:outline-none focus:ring-2 focus:ring-[#DF4C78]/35 transition-all`}
            />

            {/* Ô 3: Gửi lời chúc */}
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={`Gửi lời chúc đến ${coupleDisplay}`}
              className={`${serifFont.className} w-full px-5 py-3 rounded-full bg-[#FFF5F9]/65 border border-[#C76C8B]/75 text-[#82203E] placeholder-[#A85A74] text-[14.5px] sm:text-[15.5px] font-normal focus:outline-none focus:ring-2 focus:ring-[#DF4C78]/35 transition-all`}
            />

            {/* Ô 4: Quý khách có tham dự không? */}
            <select
              value={attendance}
              onChange={(e) => setAttendance(e.target.value)}
              className={`${serifFont.className} w-full px-5 py-3 rounded-full bg-[#FFF5F9]/65 border border-[#C76C8B]/75 text-[#82203E] text-[14.5px] sm:text-[15.5px] font-normal focus:outline-none focus:ring-2 focus:ring-[#DF4C78]/35 transition-all cursor-pointer`}
            >
              <option value="">Quý khách có tham dự không?</option>
              <option value="Chắc chắn tham dự">Chắc chắn tham dự</option>
              <option value="Rất tiếc không thể tham dự">
                Rất tiếc không thể tham dự
              </option>
              <option value="Gửi lời chúc mừng từ xa">Gửi lời chúc mừng từ xa</option>
            </select>

            {submitSuccess && (
              <div
                className={`${serifFont.className} w-full py-2.5 px-4 rounded-xl bg-[#FFF6F9] border border-[#D990AA] text-[#9D2B4C] text-center text-sm font-medium flex items-center justify-center gap-1.5 animate-in fade-in`}
              >
                <Check size={16} className="text-[#DF4C78]" />
                Cảm ơn Quý khách đã gửi lời chúc và xác nhận tham dự!
              </div>
            )}

            {/* Nút 1: GỬI LỜI CHÚC & XÁC NHẬN */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`${serifFont.className} w-full mt-1 py-3.5 px-5 rounded-full bg-gradient-to-r from-[#E2527D] to-[#D6416E] hover:from-[#D6416E] hover:to-[#C0305C] text-white text-[14px] sm:text-[15px] font-semibold tracking-[-0.01em] uppercase shadow-[0_6px_18px_rgba(214,65,110,0.28)] active:scale-[0.98] transition-all disabled:opacity-75 cursor-pointer`}
            >
              {isSubmitting ? 'Đang gửi...' : 'GỬI LỜI CHÚC & XÁC NHẬN'}
            </button>

            {/* Nút 2: GỬI QUÀ MỪNG CƯỚI */}
            <button
              type="button"
              onClick={() => setIsQrOpen(true)}
              className={`${serifFont.className} w-full py-3.5 px-5 rounded-full bg-gradient-to-r from-[#E2527D] to-[#D6416E] hover:from-[#D6416E] hover:to-[#C0305C] text-white text-[14px] sm:text-[15px] font-semibold tracking-[-0.01em] uppercase shadow-[0_6px_18px_rgba(214,65,110,0.28)] active:scale-[0.98] transition-all cursor-pointer`}
            >
              GỬI QUÀ MỪNG CƯỚI
            </button>
          </form>

          {/* Liên kết gọn mở Sổ Lưu Bút */}
          <button
            type="button"
            onClick={() => {
              fetchWishes();
              setIsWishesOpen(true);
            }}
            className={`${serifFont.className} mt-4 inline-flex items-center gap-1.5 text-[13px] text-[#9D2B4C] hover:underline font-medium cursor-pointer`}
          >
            <Heart size={14} className="fill-[#DF4C78] text-[#DF4C78]" />
            <span>
              Xem sổ lưu bút {wishes.length > 0 ? `(${wishes.length} lời chúc)` : ''}
            </span>
          </button>
        </div>
      </div>

      {/* MODAL 1: SỔ LƯU BÚT */}
      {isWishesOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#3B0F1E]/55 backdrop-blur-sm flex items-center justify-center p-3.5 sm:p-4 animate-in fade-in duration-200"
          onClick={() => setIsWishesOpen(false)}
        >
          <div
            className="relative w-full max-w-[430px] max-h-[85vh] bg-[#FEDBE7] rounded-[28px] border border-[#E5A7BE] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative px-6 pt-6 pb-3 border-b border-[#E5B2C5]/70 flex flex-col items-center text-center bg-gradient-to-b from-[#F5CEE0]/60 to-transparent">
              <button
                onClick={fetchWishes}
                title="Làm mới danh sách lời chúc"
                className="absolute left-4 top-4 w-8 h-8 rounded-full bg-[#9D2B4C]/10 hover:bg-[#9D2B4C]/20 text-[#9D2B4C] flex items-center justify-center transition active:scale-90 cursor-pointer"
              >
                <RotateCw size={15} className={isLoadingWishes ? 'animate-spin' : ''} />
              </button>

              <button
                onClick={() => setIsWishesOpen(false)}
                className="absolute right-4 top-4 w-8 h-8 rounded-full bg-[#9D2B4C]/10 hover:bg-[#9D2B4C]/20 text-[#9D2B4C] flex items-center justify-center transition active:scale-90 cursor-pointer"
              >
                <X size={18} />
              </button>

              <div className="w-10 h-10 rounded-full bg-[#DF4C78] text-white flex items-center justify-center shadow-md mb-1.5">
                <Heart size={20} className="fill-white" />
              </div>

              <h3
                style={{ fontFamily: "'Imperial Script', cursive" }}
                className="font-script text-[38px] sm:text-[42px] text-[#9D2B4C] leading-[1.1]"
              >
                Sổ Lưu Bút
              </h3>
              <p
                className={`${serifFont.className} text-[13px] sm:text-[14px] text-[#9A4863] italic font-medium mt-0.5`}
              >
                Những tình cảm và lời chúc phúc chân thành dành tặng {coupleDisplay}
              </p>
              {wishes.length > 0 && (
                <span
                  className={`${serifFont.className} mt-1.5 px-3 py-0.5 rounded-full bg-[#9D2B4C]/10 text-[#9D2B4C] text-[11.5px] font-semibold tracking-wide`}
                >
                  {wishes.length} lời chúc phúc đã gửi
                </span>
              )}
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5">
              {isLoadingWishes ? (
                <div className={`${serifFont.className} text-center py-8 text-[#9A4863] text-sm`}>
                  Đang tải những lời chúc ngọt ngào...
                </div>
              ) : wishes.length === 0 ? (
                <div className="text-center py-10 px-4 flex flex-col items-center justify-center gap-2.5">
                  <div className="w-12 h-12 rounded-full bg-[#9D2B4C]/10 flex items-center justify-center text-[#9D2B4C]">
                    <Heart size={22} className="stroke-[1.5]" />
                  </div>
                  <p className={`${serifFont.className} text-[15.5px] text-[#9D2B4C] font-semibold`}>
                    Chưa có lời chúc nào
                  </p>
                  <p className={`${serifFont.className} text-[13px] text-[#9A4863] max-w-[270px] leading-relaxed`}>
                    Hãy là người đầu tiên gửi gắm lời chúc phúc yêu thương tới {coupleDisplay} nhé!
                  </p>
                </div>
              ) : (
                wishes.map((item, idx) => (
                  <div
                    key={item._id || idx}
                    className="p-3.5 sm:p-4 rounded-2xl bg-[#FFF8FA] border border-[#E5B2C5]/80 shadow-[0_2px_10px_rgba(157,43,76,0.06)] flex flex-col gap-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4
                        className={`${serifFont.className} font-bold text-[15px] text-[#9D2B4C] tracking-wide flex items-center gap-1.5`}
                      >
                        <span className="w-2 h-2 rounded-full bg-[#DF4C78]" />
                        {item.name}
                        {item.relation && (
                          <span className="text-[11.5px] font-normal text-[#9A4863]">
                            ({item.relation})
                          </span>
                        )}
                      </h4>
                      <span className={`${serifFont.className} text-[11px] text-[#B07388] font-normal`}>
                        {formatTime(item.createdAt)}
                      </span>
                    </div>

                    {item.message ? (
                      <p
                        className={`${serifFont.className} text-[14px] sm:text-[14.5px] text-[#7D324A] leading-relaxed pl-3.5 italic`}
                      >
                        “{item.message}”
                      </p>
                    ) : (
                      <p className={`${serifFont.className} text-[13px] text-[#B07388] pl-3.5 italic`}>
                        Đã xác nhận gửi lời chúc mừng đến ngày trọng đại!
                      </p>
                    )}

                    {item.attendance && (
                      <div className="flex justify-end mt-1 pt-1.5 border-t border-[#F3D5E1]">
                        <span
                          className={`${serifFont.className} text-[11px] px-2.5 py-0.5 rounded-full bg-[#FCECF2] text-[#9D2B4C] font-medium tracking-wide`}
                        >
                          {item.attendance}
                        </span>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            <div className="px-5 py-3 border-t border-[#E5B2C5]/70 bg-[#FFF6F9]/70 text-center">
              <button
                onClick={() => setIsWishesOpen(false)}
                className={`${serifFont.className} text-xs font-bold uppercase text-[#9D2B4C] hover:underline tracking-wider cursor-pointer`}
              >
                Đóng cửa sổ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: HỘP MỪNG CƯỚI */}
      {isQrOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#3B0F1E]/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200"
          onClick={() => setIsQrOpen(false)}
        >
          <div
            className="relative w-full max-w-[420px] max-h-[90vh] bg-[#FEDBE7] rounded-[30px] border border-[#E5A7BE] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsQrOpen(false)}
              className="absolute right-3.5 top-3.5 z-20 w-8 h-8 rounded-full bg-[#FFF6F9]/90 hover:bg-white text-[#9D2B4C] shadow-md flex items-center justify-center transition active:scale-90 cursor-pointer"
              aria-label="Đóng"
            >
              <X size={18} />
            </button>

            <div className="px-6 pt-6 pb-4 bg-gradient-to-b from-[#F5CEE0]/65 to-transparent text-center flex flex-col items-center">
              <h3
                style={{ fontFamily: "'Imperial Script', cursive" }}
                className="font-script text-[42px] sm:text-[46px] text-[#9D2B4C] leading-[1.1]"
              >
                Hộp Mừng Cưới
              </h3>
              <p
                className={`${serifFont.className} text-[13px] sm:text-[14px] text-[#9A4863] italic font-medium max-w-[320px] mt-0.5 leading-snug`}
              >
                {side === 'nha-trai'
                  ? 'Gửi gắm lời chúc phúc và món quà ý nghĩa đến Chú rể Quốc Đại & Nhà Trai'
                  : 'Gửi gắm lời chúc phúc và món quà ý nghĩa đến Cô dâu Mai Phương & Nhà Gái'}
              </p>
            </div>

            <div className="flex-1 overflow-y-auto px-5 pb-6 pt-1 flex flex-col items-center text-center">
              {side === 'nha-trai' ? (
                <div className="w-full flex flex-col items-center">
                  {/* Khung mã QR Nhà Trai */}
                  <div className="relative p-2.5 rounded-2xl bg-white border-2 border-[#E5B2C5] shadow-[0_6px_20px_rgba(157,43,76,0.14)] my-2">
                    <div className="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 border-[#DF4C78]" />
                    <div className="absolute top-1 right-1 w-3 h-3 border-t-2 border-r-2 border-[#DF4C78]" />
                    <div className="absolute bottom-1 left-1 w-3 h-3 border-b-2 border-l-2 border-[#DF4C78]" />
                    <div className="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 border-[#DF4C78]" />

                    <div className="relative w-[215px] h-[215px] sm:w-[230px] sm:h-[230px] overflow-hidden rounded-lg bg-[#FFFAFC] flex items-center justify-center">
                      <Image
                        src="/images/qr-nha-trai-rose.png"
                        alt="Mã QR mừng cưới Chú rể Vũ Quốc Đại"
                        fill
                        unoptimized
                        sizes="240px"
                        className="object-contain"
                        priority
                      />
                    </div>
                  </div>

                  {/* Thông tin tài khoản Nhà Trai & nút sao chép nhanh */}
                  <div className="w-full mt-3 px-4 py-3 rounded-xl bg-[#FFF8FA] border border-[#E5B2C5]/80 flex flex-col items-center gap-1">
                    <span
                      className={`${serifFont.className} text-[11.5px] uppercase tracking-wider text-[#9A4863] font-semibold`}
                    >
                      Vietcombank
                    </span>
                    <span
                      className={`${serifFont.className} text-[16.5px] sm:text-[17.5px] font-bold text-[#9D2B4C] tracking-wider`}
                    >
                      VŨ QUỐC ĐẠI
                    </span>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span
                        style={{ fontVariantNumeric: 'lining-nums tabular-nums' }}
                        className={`${serifFont.className} text-[16px] sm:text-[17px] font-semibold text-[#82203E] tracking-wider`}
                      >
                        9911796222
                      </span>
                      <button
                        type="button"
                        onClick={() => copyAccountNumber('9911796222')}
                        className={`${serifFont.className} px-2.5 py-1 rounded-full bg-[#DF4C78]/12 hover:bg-[#DF4C78]/20 text-[#9D2B4C] text-xs font-semibold inline-flex items-center gap-1 active:scale-95 transition cursor-pointer`}
                      >
                        {copiedAccount ? (
                          <>
                            <Check size={13} className="text-[#DF4C78]" />
                            <span>Đã chép</span>
                          </>
                        ) : (
                          <>
                            <Copy size={13} />
                            <span>Sao chép</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="w-full flex flex-col items-center">
                  {/* Khung mã QR Nhà Gái */}
                  <div className="relative p-2.5 rounded-2xl bg-white border-2 border-[#E5B2C5] shadow-[0_6px_20px_rgba(157,43,76,0.14)] my-2">
                    <div className="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 border-[#DF4C78]" />
                    <div className="absolute top-1 right-1 w-3 h-3 border-t-2 border-r-2 border-[#DF4C78]" />
                    <div className="absolute bottom-1 left-1 w-3 h-3 border-b-2 border-l-2 border-[#DF4C78]" />
                    <div className="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 border-[#DF4C78]" />

                    <div className="relative w-[215px] h-[215px] sm:w-[230px] sm:h-[230px] overflow-hidden rounded-lg bg-[#FFFAFC] flex items-center justify-center">
                      <Image
                        src="/images/qr-nha-gai-rose.png"
                        alt="Mã QR mừng cưới Cô dâu Khúc Mai Phương"
                        fill
                        unoptimized
                        sizes="240px"
                        className="object-contain"
                        priority
                      />
                    </div>
                  </div>

                  {/* Thông tin tài khoản & nút sao chép nhanh */}
                  <div className="w-full mt-3 px-4 py-3 rounded-xl bg-[#FFF8FA] border border-[#E5B2C5]/80 flex flex-col items-center gap-1">
                    <span
                      className={`${serifFont.className} text-[16.5px] sm:text-[17.5px] font-bold text-[#9D2B4C] tracking-wider`}
                    >
                      KHÚC MAI PHƯƠNG
                    </span>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span
                        style={{ fontVariantNumeric: 'lining-nums tabular-nums' }}
                        className={`${serifFont.className} text-[16px] sm:text-[17px] font-semibold text-[#82203E] tracking-wider`}
                      >
                        9762385099
                      </span>
                      <button
                        type="button"
                        onClick={() => copyAccountNumber('9762385099')}
                        className={`${serifFont.className} px-2.5 py-1 rounded-full bg-[#DF4C78]/12 hover:bg-[#DF4C78]/20 text-[#9D2B4C] text-xs font-semibold inline-flex items-center gap-1 active:scale-95 transition cursor-pointer`}
                      >
                        {copiedAccount ? (
                          <>
                            <Check size={13} className="text-[#DF4C78]" />
                            <span>Đã chép</span>
                          </>
                        ) : (
                          <>
                            <Copy size={13} />
                            <span>Sao chép</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <p
                className={`${serifFont.className} text-[12.5px] sm:text-[13.5px] text-[#9A4863] italic font-medium mt-4 max-w-[320px]`}
              >
                Sự hiện diện và lời chúc phúc của Quý khách là món quà ý nghĩa nhất đối với chúng tôi!
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

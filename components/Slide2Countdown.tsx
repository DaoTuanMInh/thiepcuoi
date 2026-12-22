'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { scriptFont, serifFont } from '@/lib/fonts';

interface Slide2CountdownProps {
  targetDate?: string;
  photoUrl?: string;
  side?: 'nha-trai' | 'nha-gai';
}

function getInitialTimeLeft(targetIso: string) {
  const target = new Date(targetIso).getTime();
  const now = new Date().getTime();
  const distance = target - now;

  if (distance <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((distance % (1000 * 60)) / 1000),
  };
}

export default function Slide2Countdown({
  targetDate,
  photoUrl = '/images/og-mai-phuong-quoc-dai.jpg',
}: Slide2CountdownProps) {
  // Ngày cưới theo thông tin thiệp: Chủ Nhật 10.01.2027 (giờ Việt Nam UTC+7)
  const finalTargetDate = targetDate || '2027-01-10T10:00:00+07:00';

  const [timeLeft, setTimeLeft] = useState(() => getInitialTimeLeft(finalTargetDate));

  useEffect(() => {
    const target = new Date(finalTargetDate).getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
      const distance = target - now;

      if (distance <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      };
    };

    setTimeLeft(calculateTime());
    const interval = setInterval(() => {
      setTimeLeft(calculateTime());
    }, 1000);

    return () => clearInterval(interval);
  }, [finalTargetDate]);

  const format = (num: number) => num.toString().padStart(2, '0');

  const items = [
    { value: format(timeLeft.days), label: 'Ngày' },
    { value: format(timeLeft.hours), label: 'Giờ' },
    { value: format(timeLeft.minutes), label: 'Phút' },
    { value: format(timeLeft.seconds), label: 'Giây' },
  ];

  return (
    <section className="relative w-full flex flex-col items-center justify-center bg-[#FCECF2] pt-4 pb-12 select-none overflow-x-hidden">
      <div className="relative w-full max-w-[450px] mx-auto flex flex-col items-center text-center">
        {/* Title: Ngày tình yêu đơm hoa... */}
        <div className="w-full px-4 flex flex-col items-center overflow-visible">
          <h2
            className={`${scriptFont.className} text-[42px] min-[390px]:text-[48px] sm:text-[54px] text-[#9D2B4C] leading-[1.2] py-1 mb-4 sm:mb-5 tracking-[0.01em] text-center max-w-full select-none`}
          >
            Ngày tình yêu đơm hoa...
          </h2>

          {/* 4 Countdown Boxes */}
          <div className="flex items-center justify-center gap-2.5 sm:gap-3.5 mb-7 sm:mb-8">
            {items.map((item) => (
              <div key={item.label} className="flex flex-col items-center">
                <div className="w-[62px] h-[62px] sm:w-[70px] sm:h-[70px] bg-gradient-to-b from-[#C45276] to-[#A63457] rounded-2xl border border-[#FFF5F8]/30 flex items-center justify-center shadow-[0_6px_18px_rgba(157,43,76,0.25)] transition-transform hover:scale-105">
                  <span
                    suppressHydrationWarning
                    style={{ fontVariantNumeric: 'lining-nums tabular-nums' }}
                    className={`${serifFont.className} text-[#FFF8FA] text-[26px] sm:text-[30px] font-medium leading-none`}
                  >
                    {item.value}
                  </span>
                </div>
                <span
                  className={`${serifFont.className} text-[13px] sm:text-[14px] text-[#9A4863] tracking-wider mt-1.5 font-medium`}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Couple Photo */}
        <div className="relative w-full aspect-[1024/683] overflow-hidden bg-[#FCECF2]">
          <Image
            src={photoUrl}
            alt="Ảnh cưới Mai Phương & Quốc Đại"
            fill
            unoptimized
            sizes="(max-width: 480px) 100vw, 450px"
            className="object-cover w-full h-full"
            priority
          />
        </div>
      </div>
    </section>
  );
}

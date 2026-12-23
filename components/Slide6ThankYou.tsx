'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { thankYouScriptFont, serifFont } from '@/lib/fonts';

interface Slide6ThankYouProps {
  photoUrl?: string;
  title?: string;
  side?: 'nha-trai' | 'nha-gai';
}

export default function Slide6ThankYou({
  photoUrl = '/images/thankyou-bg.jpg',
  title = 'Lời cảm ơn!',
  side = 'nha-gai',
}: Slide6ThankYouProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setVisible(true);
        });
      },
      { threshold: 0.18 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full flex flex-col overflow-hidden select-none bg-[#FEDBE7]"
    >
      {/* Khung ảnh cuối tỉ lệ dọc giữ trọn vẹn gương mặt cô dâu chú rể phía trên */}
      <div className="relative w-full aspect-[3/4] min-h-[500px] sm:min-h-[560px] flex flex-col justify-end overflow-hidden pb-14 sm:pb-16">
        <Image
          src={photoUrl}
          alt={
            side === 'nha-trai'
              ? 'Lời cảm ơn Quý khách - Quốc Đại & Mai Phương'
              : 'Lời cảm ơn Quý khách - Mai Phương & Quốc Đại'
          }
          fill
          priority
          unoptimized
          sizes="(max-width: 480px) 100vw, 450px"
          className="object-cover object-top w-full h-full"
        />

        {/* Dải hồng phấn mờ #FEDBE7 đồng nhất màu nền thiệp */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 20px, 0)',
            transition:
              'opacity 950ms ease-out 100ms, transform 1100ms cubic-bezier(0.16, 1, 0.3, 1) 100ms',
            willChange: 'transform, opacity',
          }}
          className="relative z-10 w-full px-2.5 sm:px-3.5 py-5 sm:py-6 bg-[#FEDBE7]/78 backdrop-blur-[1px] flex flex-col items-center text-center"
        >
          {/* Tiêu đề Lời cảm ơn! bằng Pinyon Script - tách nhẹ khoảng cách chữ L khỏi dấu huyền của chữ ờ */}
          <h2
            style={{ fontFamily: "'Pinyon Script', cursive" }}
            className={`${thankYouScriptFont.className} text-[44px] sm:text-[50px] leading-[1.15] text-[#9D2B4C] font-normal mb-2.5`}
          >
            {title === 'Lời cảm ơn!' ? (
              <>
                <span style={{ marginRight: '0.1em' }}>L</span>
                <span>ời cảm ơn!</span>
              </>
            ) : (
              title
            )}
          </h2>

          {/* 4 dòng lời cảm ơn bằng Pinyon Script thanh mảnh, đều nét và sắc nét từng dấu */}
          <div
            style={{
              fontFamily: "'Pinyon Script', cursive",
              fontSize: 'clamp(16px, 3.9vw, 19px)',
            }}
            className={`${thankYouScriptFont.className} w-full text-[#9D2B4C] leading-[1.52] font-normal space-y-0.5`}
          >
            <p className="whitespace-nowrap">
              Cảm ơn quý khách đã dành tình cảm cho gia đình chúng tôi!
            </p>
            <p className="whitespace-nowrap">
              Sự hiện diện của quý khách chính là món quà ý nghĩa nhất,
            </p>
            <p className="whitespace-nowrap">
              gia đình chúng tôi vô cùng trân quý khi được cùng quý khách
            </p>
            <p className="whitespace-nowrap">
              chia sẻ niềm hạnh phúc trong ngày trọng đại này.
            </p>
          </div>
        </div>
      </div>

      {/* Dải chân trang hồng đậm gọn mỏng vừa đủ 1 dòng chữ */}
      <div
        className={`${serifFont.className} w-full bg-[#DF4C78] text-[#FFF8FA] text-[11px] sm:text-[12px] tracking-[0.16em] uppercase py-2.5 text-center font-medium leading-none`}
      >
        {side === 'nha-trai'
          ? 'QUỐC ĐẠI & MAI PHƯƠNG'
          : 'MAI PHƯƠNG & QUỐC ĐẠI'}
      </div>
    </section>
  );
}

'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { serifFont } from '@/lib/fonts';
import { ScriptTextCleanQ } from '@/components/ScriptTextCleanQ';

interface Slide2FamilyCoupleProps {
  side?: 'nha-trai' | 'nha-gai';
}

export default function Slide2FamilyCouple({
  side = 'nha-gai',
}: Slide2FamilyCoupleProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const brideFamily = {
    heading: 'NHÀ GÁI',
    father: 'BỐ KHÚC MINH VƯƠNG',
    mother: 'MẸ NGUYỄN THỊ THU HƯƠNG',
    city: 'Quảng Ninh',
  };

  const groomFamily = {
    heading: 'NHÀ TRAI',
    father: 'BỐ VŨ VĂN QUÂN',
    mother: 'MẸ PHẠM THỊ DƯƠNG',
    city: 'Quảng Ninh',
  };

  const brideCard = {
    role: 'CÔ DÂU',
    name: 'Mai Phương',
    photo: '/images/slide2-bride.jpg',
    alt: 'Cô dâu Khúc Mai Phương',
  };

  const groomCard = {
    role: 'CHÚ RỂ',
    name: 'Quốc Đại',
    photo: '/images/slide2-groom.jpg',
    alt: 'Chú rể Vũ Quốc Đại',
  };

  const leftFamily = side === 'nha-trai' ? groomFamily : brideFamily;
  const rightFamily = side === 'nha-trai' ? brideFamily : groomFamily;
  const leftPerson = side === 'nha-trai' ? groomCard : brideCard;
  const rightPerson = side === 'nha-trai' ? brideCard : groomCard;

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#FEDBE7] pt-3 pb-12 px-4 sm:px-5 select-none overflow-x-hidden"
    >
      <div className="w-full max-w-[430px] sm:max-w-[450px] mx-auto flex flex-col items-center text-center">
        {/* 1. Câu trích dẫn thư pháp 2 dòng */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, -24px, 0)',
            transition:
              'opacity 900ms ease-out 60ms, transform 1050ms cubic-bezier(0.16, 1, 0.3, 1) 60ms',
            willChange: 'transform, opacity',
          }}
          className="w-full mb-7 sm:mb-8"
        >
          <p
            style={{ fontFamily: "'Imperial Script', cursive" }}
            className="font-script text-[30px] min-[390px]:text-[33px] sm:text-[36px] font-normal text-[#9D2B4C] leading-[1.24] tracking-[0.01em]"
          >
            “Hôn nhân là chuyện cả đời,
            <br />
            Yêu người vừa ý, cưới người mình thương...”
          </p>
        </div>

        {/* 2. Thông tin 2 họ: NHÀ GÁI & NHÀ TRAI */}
        <div className="w-full grid grid-cols-2 gap-2.5 sm:gap-4 items-start">
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(-34px, 0, 0)',
              transition:
                'opacity 900ms ease-out 180ms, transform 1050ms cubic-bezier(0.16, 1, 0.3, 1) 180ms',
              willChange: 'transform, opacity',
            }}
            className="flex flex-col items-center text-center"
          >
            <h3
              className={`${serifFont.className} text-[13.5px] min-[390px]:text-[14.5px] sm:text-[15.5px] font-semibold uppercase tracking-[0.01em] text-[#9A3D58] mb-1.5`}
            >
              {leftFamily.heading}
            </h3>
            <p
              className={`${serifFont.className} text-[10.5px] min-[390px]:text-[11.5px] sm:text-[12.5px] uppercase tracking-[0.01em] text-[#9A4863] leading-[1.65] font-normal whitespace-nowrap`}
            >
              {leftFamily.father}
            </p>
            <p
              className={`${serifFont.className} text-[10.5px] min-[390px]:text-[11.5px] sm:text-[12.5px] uppercase tracking-[0.01em] text-[#9A4863] leading-[1.65] font-normal whitespace-nowrap`}
            >
              {leftFamily.mother}
            </p>
            <p
              className={`${serifFont.className} text-[12px] sm:text-[13px] text-[#9A4863] mt-1 font-normal`}
            >
              {leftFamily.city}
            </p>
          </div>

          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(34px, 0, 0)',
              transition:
                'opacity 900ms ease-out 180ms, transform 1050ms cubic-bezier(0.16, 1, 0.3, 1) 180ms',
              willChange: 'transform, opacity',
            }}
            className="flex flex-col items-center text-center"
          >
            <h3
              className={`${serifFont.className} text-[13.5px] min-[390px]:text-[14.5px] sm:text-[15.5px] font-semibold uppercase tracking-[0.01em] text-[#9A3D58] mb-1.5`}
            >
              {rightFamily.heading}
            </h3>
            <p
              className={`${serifFont.className} text-[10.5px] min-[390px]:text-[11.5px] sm:text-[12.5px] uppercase tracking-[0.01em] text-[#9A4863] leading-[1.65] font-normal whitespace-nowrap`}
            >
              {rightFamily.father}
            </p>
            <p
              className={`${serifFont.className} text-[10.5px] min-[390px]:text-[11.5px] sm:text-[12.5px] uppercase tracking-[0.01em] text-[#9A4863] leading-[1.65] font-normal whitespace-nowrap`}
            >
              {rightFamily.mother}
            </p>
            <p
              className={`${serifFont.className} text-[12px] sm:text-[13px] text-[#9A4863] mt-1 font-normal`}
            >
              {rightFamily.city}
            </p>
          </div>
        </div>

        {/* 3. Đôi nhẫn cưới ánh kim hồng tách chuẩn từ ảnh mẫu */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'scale(1)' : 'scale(0.55)',
            transition:
              'opacity 900ms ease-out 300ms, transform 1100ms cubic-bezier(0.22, 1.15, 0.36, 1) 300ms',
            willChange: 'transform, opacity',
          }}
          className="mt-5 mb-7 sm:mt-6 sm:mb-8 flex items-center justify-center"
        >
          <div className="relative w-[104px] h-[96px] sm:w-[116px] sm:h-[108px]">
            <Image
              src="/images/slide2-rings.png"
              alt="Đôi nhẫn cưới"
              fill
              unoptimized
              sizes="120px"
              className="object-contain w-full h-full"
              priority
            />
          </div>
        </div>

        {/* 4. CÔ DÂU & CHÚ RỂ chuẩn tỉ lệ chữ và 2 khung ảnh bo góc */}
        <div className="w-full grid grid-cols-2 gap-3 sm:gap-3.5 items-start">
          {/* Cột trái */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(-26px, 28px, 0)',
              transition:
                'opacity 950ms ease-out 420ms, transform 1150ms cubic-bezier(0.16, 1, 0.3, 1) 420ms',
              willChange: 'transform, opacity',
            }}
            className="flex flex-col items-center text-center"
          >
            <span
              className={`${serifFont.className} text-[16px] min-[390px]:text-[17px] sm:text-[18px] font-medium uppercase tracking-[0.01em] text-[#9A3D58] leading-snug`}
            >
              {leftPerson.role}
            </span>
            <h4
              style={{ fontFamily: "'Imperial Script', cursive" }}
              className="font-script text-[42px] min-[390px]:text-[46px] sm:text-[50px] font-normal text-[#9D2B4C] leading-[1.12] mt-1.5 mb-5 sm:mb-6 whitespace-nowrap"
            >
              <ScriptTextCleanQ text={leftPerson.name} />
            </h4>
            <div className="relative w-full aspect-[3/4] rounded-[14px] overflow-hidden bg-[#FFF6F9] shadow-[0_4px_18px_rgba(157,43,76,0.1)]">
              <Image
                src={leftPerson.photo}
                alt={leftPerson.alt}
                fill
                unoptimized
                sizes="(max-width: 480px) 46vw, 210px"
                className="object-cover object-top w-full h-full transition-transform duration-700 hover:scale-105"
                priority
              />
            </div>
          </div>

          {/* Cột phải */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(26px, 28px, 0)',
              transition:
                'opacity 950ms ease-out 500ms, transform 1150ms cubic-bezier(0.16, 1, 0.3, 1) 500ms',
              willChange: 'transform, opacity',
            }}
            className="flex flex-col items-center text-center"
          >
            <span
              className={`${serifFont.className} text-[16px] min-[390px]:text-[17px] sm:text-[18px] font-medium uppercase tracking-[0.01em] text-[#9A3D58] leading-snug`}
            >
              {rightPerson.role}
            </span>
            <h4
              style={{ fontFamily: "'Imperial Script', cursive" }}
              className="font-script text-[42px] min-[390px]:text-[46px] sm:text-[50px] font-normal text-[#9D2B4C] leading-[1.12] mt-1.5 mb-5 sm:mb-6 whitespace-nowrap"
            >
              <ScriptTextCleanQ text={rightPerson.name} />
            </h4>
            <div className="relative w-full aspect-[3/4] rounded-[14px] overflow-hidden bg-[#FFF6F9] shadow-[0_4px_18px_rgba(157,43,76,0.1)]">
              <Image
                src={rightPerson.photo}
                alt={rightPerson.alt}
                fill
                unoptimized
                sizes="(max-width: 480px) 46vw, 210px"
                className="object-cover object-top w-full h-full transition-transform duration-700 hover:scale-105"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

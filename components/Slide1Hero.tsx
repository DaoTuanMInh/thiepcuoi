'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { scriptFont, serifFont } from '@/lib/fonts';
import { ScriptTextCleanQ } from '@/components/ScriptTextCleanQ';

interface Slide1HeroProps {
  side?: 'nha-trai' | 'nha-gai';
  brideDay?: 9 | 10;
  guestName?: string;
}

export default function Slide1Hero({
  side = 'nha-gai',
  brideDay = 10,
}: Slide1HeroProps) {
  const [entered, setEntered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const firstName = side === 'nha-trai' ? 'Quốc Đại' : 'Mai Phương';
  const secondName = side === 'nha-trai' ? 'Mai Phương' : 'Quốc Đại';
  const weddingDate =
    side === 'nha-trai'
      ? '17.01.2027'
      : brideDay === 9
        ? '09.01.2027'
        : '10.01.2027';

  // Kích hoạt ngay chuỗi hiệu ứng khi vừa mở thiệp
  useEffect(() => {
    let raf1 = 0;
    let raf2 = 0;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setEntered(true);
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, []);

  // Phát lại hiệu ứng mượt mà nếu khách cuộn xuống xa rồi cuộn ngược về đầu thiệp
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setEntered(true);
          } else if (entry.boundingClientRect.bottom < -120) {
            setEntered(false);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="wedding-hero"
      ref={sectionRef}
      className="relative w-full flex flex-col items-center justify-center bg-[#FEDBE7] pt-0 pb-0 select-none overflow-x-hidden"
    >
      <div className="relative w-full max-w-[450px] mx-auto">
        <div className="relative w-full aspect-[9/16] min-h-[670px] sm:min-h-[740px] bg-[#FEDBE7] overflow-hidden flex flex-col items-center justify-center">
          {/* 1. Nền giấy màu nước hồng pastel gốc + lớp phủ nhẹ hòa vào #FEDBE7 */}
          <Image
            src="/images/slide1-paper-bg.jpg"
            alt=""
            aria-hidden="true"
            fill
            priority
            unoptimized
            sizes="(max-width: 480px) 100vw, 450px"
            className="object-cover object-center w-full h-full pointer-events-none"
          />
          <div className="absolute inset-0 bg-[#FEDBE7]/40 pointer-events-none" />

          {/* 2. Cụm hoa mộc lan gốc phía TRÊN - đẩy từ trên xuống */}
          <div
            style={{
              opacity: entered ? 1 : 0,
              transform: entered
                ? 'translate3d(0, 0, 0) scale(1)'
                : 'translate3d(0, -105%, 0) scale(1.05)',
              transition:
                'transform 1400ms cubic-bezier(0.16, 1, 0.3, 1) 60ms, opacity 900ms ease-out 60ms',
              willChange: 'transform, opacity',
            }}
            className="absolute top-0 inset-x-0 z-10 pointer-events-none"
          >
            <div
              style={{ aspectRatio: '756 / 310' }}
              className={`relative w-full ${
                entered ? 'animate-floral-float-top' : ''
              }`}
            >
              <Image
                src="/images/slide1-flowers-top.png"
                alt="Hoa mộc lan hồng viền trên"
                fill
                priority
                unoptimized
                sizes="(max-width: 480px) 100vw, 450px"
                className="object-cover object-top w-full h-full"
              />
            </div>
          </div>

          {/* 3. Cụm hoa mộc lan gốc phía DƯỚI - đẩy từ dưới lên */}
          <div
            style={{
              opacity: entered ? 1 : 0,
              transform: entered
                ? 'translate3d(0, 0, 0) scale(1)'
                : 'translate3d(0, 105%, 0) scale(1.05)',
              transition:
                'transform 1450ms cubic-bezier(0.16, 1, 0.3, 1) 100ms, opacity 950ms ease-out 100ms',
              willChange: 'transform, opacity',
            }}
            className="absolute bottom-0 inset-x-0 z-10 pointer-events-none"
          >
            <div
              style={{ aspectRatio: '756 / 410' }}
              className={`relative w-full ${
                entered ? 'animate-floral-float-bottom' : ''
              }`}
            >
              <Image
                src="/images/slide1-flowers-bottom.png"
                alt="Hoa mộc lan hồng viền dưới"
                fill
                priority
                unoptimized
                sizes="(max-width: 480px) 100vw, 450px"
                className="object-cover object-bottom w-full h-full"
              />
            </div>
          </div>

          {/* 4A. Cánh hoa mộc lan gốc BÊN TRÁI - bung mở từ giữa sang trái */}
          <div
            style={{
              opacity: entered ? 1 : 0,
              transform: entered
                ? 'translate3d(0, 0, 0) scale(1) rotate(0deg)'
                : 'translate3d(125%, 0, 0) scale(0.72) rotate(14deg)',
              transition:
                'transform 1550ms cubic-bezier(0.16, 1, 0.3, 1) 120ms, opacity 950ms ease-out 100ms',
              willChange: 'transform, opacity',
            }}
            className="absolute left-0 top-[25%] w-[29%] z-10 pointer-events-none"
          >
            <div
              style={{ aspectRatio: '220 / 560' }}
              className={`relative w-full ${
                entered ? 'animate-floral-sway-left' : ''
              }`}
            >
              <Image
                src="/images/slide1-petals-left-v2.png"
                alt="Cánh hoa mộc lan bên trái"
                fill
                priority
                unoptimized
                sizes="140px"
                className="object-contain object-left w-full h-full"
              />
            </div>
          </div>

          {/* 4B. Cánh hoa mộc lan gốc BÊN PHẢI - bung mở từ giữa sang phải */}
          <div
            style={{
              opacity: entered ? 1 : 0,
              transform: entered
                ? 'translate3d(0, 0, 0) scale(1) rotate(0deg)'
                : 'translate3d(-125%, 0, 0) scale(0.72) rotate(-14deg)',
              transition:
                'transform 1550ms cubic-bezier(0.16, 1, 0.3, 1) 120ms, opacity 950ms ease-out 100ms',
              willChange: 'transform, opacity',
            }}
            className="absolute right-0 top-[25%] w-[29%] z-10 pointer-events-none"
          >
            <div
              style={{ aspectRatio: '220 / 560' }}
              className={`relative w-full ${
                entered ? 'animate-floral-sway-right' : ''
              }`}
            >
              <Image
                src="/images/slide1-petals-right-v2.png"
                alt="Cánh hoa mộc lan bên phải"
                fill
                priority
                unoptimized
                sizes="140px"
                className="object-contain object-right w-full h-full"
              />
            </div>
          </div>

          {/* Lớp chuyển mượt cực nhẹ ở cạnh đáy để hòa liền vào nền #FEDBE7 bên dưới */}
          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#FEDBE7] via-[#FEDBE7]/45 to-transparent pointer-events-none z-10" />

          {/* 5. Khối chữ chính giữa theo đúng thứ tự hiệu ứng */}
          <div className="relative z-20 w-full px-6 -mt-8 flex flex-col items-center justify-center text-center">
            {/* Dòng 1: Save The Date - trượt từ TRÊN XUỐNG */}
            <h1
              style={{
                opacity: entered ? 1 : 0,
                transform: entered
                  ? 'translate3d(0, 0, 0)'
                  : 'translate3d(0, -52px, 0)',
                filter: entered ? 'blur(0px)' : 'blur(4px)',
                transition:
                  'opacity 1000ms ease-out 240ms, transform 1200ms cubic-bezier(0.16, 1, 0.3, 1) 240ms, filter 900ms ease-out 240ms',
                willChange: 'transform, opacity, filter',
              }}
              className={`font-script ${scriptFont.className} text-[#9D2B4C] text-[52px] min-[390px]:text-[58px] sm:text-[64px] font-normal leading-[1.12] tracking-[0.01em]`}
            >
              Save The Date
            </h1>

            {/* Dòng 2: for the wedding of - trượt từ TRÊN XUỐNG */}
            <p
              style={{
                opacity: entered ? 1 : 0,
                transform: entered
                  ? 'translate3d(0, 0, 0)'
                  : 'translate3d(0, -38px, 0)',
                filter: entered ? 'blur(0px)' : 'blur(3px)',
                transition:
                  'opacity 950ms ease-out 380ms, transform 1150ms cubic-bezier(0.16, 1, 0.3, 1) 380ms, filter 850ms ease-out 380ms',
                willChange: 'transform, opacity, filter',
              }}
              className={`${serifFont.className} text-[#9A4863] text-[16px] min-[390px]:text-[17.5px] sm:text-[18.5px] font-normal tracking-[0.04em] mt-4 sm:mt-5`}
            >
              for the wedding of
            </p>

            {/* Tên Cô Dâu & Chú Rể: ZOOM TỪ GIỮA RA theo đúng class .wedding-name */}
            <div
              style={{
                opacity: entered ? 1 : 0,
                transform: entered ? 'scale(1)' : 'scale(0.42)',
                filter: entered ? 'blur(0px)' : 'blur(6px)',
                transformOrigin: 'center center',
                transition:
                  'opacity 1050ms ease-out 480ms, transform 1300ms cubic-bezier(0.22, 1.18, 0.36, 1) 480ms, filter 950ms ease-out 480ms',
                willChange: 'transform, opacity, filter',
              }}
              className={`wedding-name ${scriptFont.className} text-[#9D2B4C] mt-6 sm:mt-7 flex flex-col items-center`}
            >
              <div className="whitespace-nowrap">
                <ScriptTextCleanQ text={firstName} />
              </div>
              <div style={{ fontSize: '0.55em', lineHeight: 0.9 }}>and</div>
              <div className="whitespace-nowrap">
                <ScriptTextCleanQ text={secondName} />
              </div>
            </div>

            {/* Ngày cưới: 17.01.2027 (Nhà Trai) / 10.01.2027 (Nhà Gái) - trượt từ DƯỚI LÊN */}
            <div
              style={{
                opacity: entered ? 1 : 0,
                transform: entered
                  ? 'translate3d(0, 0, 0)'
                  : 'translate3d(0, 54px, 0)',
                filter: entered ? 'blur(0px)' : 'blur(3px)',
                transition:
                  'opacity 1000ms ease-out 760ms, transform 1200ms cubic-bezier(0.16, 1, 0.3, 1) 760ms, filter 900ms ease-out 760ms',
                willChange: 'transform, opacity, filter',
                fontVariantNumeric: 'lining-nums tabular-nums',
              }}
              className={`${serifFont.className} text-[#9A4863] text-[18px] min-[390px]:text-[19.5px] sm:text-[21px] font-normal tracking-[0.14em] mt-7 sm:mt-8`}
            >
              {weddingDate}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

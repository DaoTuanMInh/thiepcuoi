'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { MapPin } from 'lucide-react';
import { serifFont } from '@/lib/fonts';

export interface EventCardInfo {
  id: string;
  title: string;
  time: string;
  day: string;
  monthLabel: string;
  yearLabel: string;
  lunarDate: string;
  venueName: string;
  address: string;
  mapUrl?: string;
  qrMapSrc?: string;
}

export interface Slide3InvitationProps {
  side?: 'nha-trai' | 'nha-gai';
  brideDay?: 9 | 10;
}

export const MAP_LINK_BRIDE =
  'https://maps.app.goo.gl/x3e7bLtJQMpkuEVe8?g_st=ic';

export const MAP_LINK_GROOM =
  'https://maps.app.goo.gl/jQ7TRtQzSDvKKbwm6';

// Thẻ sự kiện Nhà Gái - Ngày 09/01/2027 (17:00, Thứ Bảy - Buổi tiệc chung vui)
export const EVENTS_BRIDE_DAY9: EventCardInfo[] = [
  {
    id: 'bride-party-day9',
    title: 'BUỔI TIỆC CHUNG VUI',
    time: 'ĐƯỢC TỔ CHỨC VÀO LÚC 17:00, THỨ BẢY',
    day: '09',
    monthLabel: 'Tháng 01',
    yearLabel: 'Năm 2027',
    lunarDate: '(Tức ngày 02 tháng 12 năm Bính Ngọ)',
    venueName: 'TẠI TƯ GIA NHÀ GÁI',
    address: 'Đầm Vĩnh Thái, Khu Thượng Thông, Phường Hoàng Quế, Thành phố Quảng Ninh',
    mapUrl: MAP_LINK_BRIDE,
    qrMapSrc: '/images/qr-map-rose.png',
  },
];

// Thẻ sự kiện Nhà Gái - Ngày 10/01/2027 (09:30, Chủ Nhật - Lễ Vu Quy)
export const EVENTS_BRIDE_DAY10: EventCardInfo[] = [
  {
    id: 'bride-ceremony-day10',
    title: 'LỄ VU QUY',
    time: 'ĐƯỢC TỔ CHỨC VÀO LÚC 09:30, CHỦ NHẬT',
    day: '10',
    monthLabel: 'Tháng 01',
    yearLabel: 'Năm 2027',
    lunarDate: '(Tức ngày 03 tháng 12 năm Bính Ngọ)',
    venueName: 'TẠI TƯ GIA NHÀ GÁI',
    address: 'Đầm Vĩnh Thái, Khu Thượng Thông, Phường Hoàng Quế, Thành phố Quảng Ninh',
    mapUrl: MAP_LINK_BRIDE,
    qrMapSrc: '/images/qr-map-rose.png',
  },
];

// 1 thẻ sự kiện duy nhất cho Nhà Trai (17/01/2027 lúc 10:30)
export const EVENTS_GROOM: EventCardInfo[] = [
  {
    id: 'groom-ceremony',
    title: 'BỮA CƠM THÂN MẬT',
    time: 'ĐƯỢC TỔ CHỨC VÀO LÚC 10:30, CHỦ NHẬT',
    day: '17',
    monthLabel: 'Tháng 01',
    yearLabel: 'Năm 2027',
    lunarDate: '(Tức ngày 10 tháng 12 năm Bính Ngọ)',
    venueName: 'TẠI TƯ GIA NHÀ TRAI',
    address: 'Thôn An Thanh, Xã Chí Minh, TP. Hải Phòng',
    mapUrl: MAP_LINK_GROOM,
    qrMapSrc: '/images/qr-map-nha-trai-v2.png',
  },
];

// 3 khung ảnh đôi kèm số ngày cưới theo từng thiệp (09 / 10 / 17 - 01 - 2027)
function getDatePhotoCards(side: 'nha-trai' | 'nha-gai', brideDay: 9 | 10) {
  const day = side === 'nha-trai' ? '17' : brideDay === 9 ? '09' : '10';
  const coupleLabel =
    side === 'nha-trai' ? 'Quốc Đại & Mai Phương' : 'Mai Phương & Quốc Đại';
  return [
    {
      src: '/images/slide3-card-1.jpg',
      alt: `${coupleLabel} - Ngày ${day}`,
      label: day,
    },
    {
      src: '/images/slide3-card-2.jpg',
      alt: `${coupleLabel} - Tháng 01`,
      label: '01',
    },
    {
      src: '/images/slide3-card-3.jpg',
      alt: `${coupleLabel} - Năm 2027`,
      label: '2027',
    },
  ];
}

function PinkEventCard({ event, index }: { event: EventCardInfo; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [cardVisible, setCardVisible] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCardVisible(true);
        });
      },
      { threshold: 0.14 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const hasAddress = event.address && event.address !== '...';

  return (
    <div
      ref={cardRef}
      style={{
        opacity: cardVisible ? 1 : 0,
        transform: cardVisible
          ? 'translate3d(0, 0, 0) scale(1)'
          : 'translate3d(0, 34px, 0) scale(0.97)',
        transition: `opacity 900ms ease-out ${index * 100}ms, transform 1050ms cubic-bezier(0.16, 1, 0.3, 1) ${index * 100}ms`,
        willChange: 'transform, opacity',
      }}
      className="w-full rounded-[22px] sm:rounded-[28px] bg-gradient-to-b from-[#F9C6D9] via-[#F6BDD3] to-[#F4B4CC] px-4 py-5 min-[380px]:px-5 min-[380px]:py-6 sm:px-7 sm:py-7 text-center shadow-[0_8px_24px_rgba(157,43,76,0.1)] flex flex-col items-center overflow-hidden"
    >
      {/* Tiêu đề sự kiện - trượt nhẹ từ trên xuống */}
      <h4
        style={{
          opacity: cardVisible ? 1 : 0,
          transform: cardVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, -18px, 0)',
          transition:
            'opacity 800ms ease-out 140ms, transform 950ms cubic-bezier(0.16, 1, 0.3, 1) 140ms',
          willChange: 'transform, opacity',
          letterSpacing: '-0.025em',
          wordSpacing: '-0.04em',
        }}
        className={`${serifFont.className} text-[14px] min-[380px]:text-[15.5px] sm:text-[16.5px] font-semibold uppercase text-[#9D2B4C]`}
      >
        {event.title}
      </h4>

      {/* Giờ & Thứ - trượt nối tiếp từ trên xuống */}
      <p
        style={{
          opacity: cardVisible ? 1 : 0,
          transform: cardVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, -14px, 0)',
          transition:
            'opacity 800ms ease-out 240ms, transform 950ms cubic-bezier(0.16, 1, 0.3, 1) 240ms',
          willChange: 'transform, opacity',
          fontVariantNumeric: 'lining-nums tabular-nums',
          letterSpacing: '-0.025em',
          wordSpacing: '-0.04em',
        }}
        className={`${serifFont.className} text-[11px] min-[360px]:text-[12px] min-[400px]:text-[13px] sm:text-[14px] uppercase text-[#9A3D58] mt-1 font-medium leading-snug`}
      >
        {event.time}
      </p>

      {/* Hàng nổi bật: Tháng 01 (trái vào) | Ngày (zoom bật giữa ra) | Năm 2027 (phải vào) */}
      <div
        style={{ fontVariantNumeric: 'lining-nums tabular-nums' }}
        className="w-full max-w-[320px] grid grid-cols-[1fr_auto_1fr] items-center gap-2.5 min-[380px]:gap-3.5 sm:gap-5 my-4 sm:my-5"
      >
        <div
          style={{
            opacity: cardVisible ? 1 : 0,
            transform: cardVisible ? 'translate3d(0, 0, 0)' : 'translate3d(-32px, 0, 0)',
            transition:
              'opacity 850ms ease-out 340ms, transform 1050ms cubic-bezier(0.16, 1, 0.3, 1) 340ms',
            willChange: 'transform, opacity',
          }}
          className={`${serifFont.className} border-y border-[#C76C8B]/65 py-1.5 sm:py-2 text-[13px] min-[380px]:text-[14.5px] sm:text-[16px] text-[#9D2B4C] font-medium whitespace-nowrap`}
        >
          {event.monthLabel}
        </div>

        <div
          style={{
            opacity: cardVisible ? 1 : 0,
            transform: cardVisible ? 'scale(1)' : 'scale(0.35)',
            filter: cardVisible ? 'blur(0px)' : 'blur(4px)',
            transition:
              'opacity 850ms ease-out 380ms, transform 1150ms cubic-bezier(0.22, 1.35, 0.36, 1) 380ms, filter 800ms ease-out 380ms',
            willChange: 'transform, opacity, filter',
          }}
          className={`${serifFont.className} text-[44px] min-[380px]:text-[54px] sm:text-[62px] leading-none font-normal text-[#B5355B] px-1`}
        >
          {event.day}
        </div>

        <div
          style={{
            opacity: cardVisible ? 1 : 0,
            transform: cardVisible ? 'translate3d(0, 0, 0)' : 'translate3d(32px, 0, 0)',
            transition:
              'opacity 850ms ease-out 340ms, transform 1050ms cubic-bezier(0.16, 1, 0.3, 1) 340ms',
            willChange: 'transform, opacity',
          }}
          className={`${serifFont.className} border-y border-[#C76C8B]/65 py-1.5 sm:py-2 text-[13px] min-[380px]:text-[14.5px] sm:text-[16px] text-[#9D2B4C] font-medium whitespace-nowrap`}
        >
          {event.yearLabel}
        </div>
      </div>

      {/* Ngày âm lịch - trượt từ dưới lên */}
      <p
        style={{
          opacity: cardVisible ? 1 : 0,
          transform: cardVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 18px, 0)',
          transition:
            'opacity 800ms ease-out 480ms, transform 950ms cubic-bezier(0.16, 1, 0.3, 1) 480ms',
          willChange: 'transform, opacity',
        }}
        className={`${serifFont.className} text-[12.5px] min-[380px]:text-[13.5px] sm:text-[14.5px] text-[#9A3D58] font-normal`}
      >
        {event.lunarDate}
      </p>

      {/* Địa điểm - trượt từ dưới lên (thu gọn khoảng cách chữ & từ cho gọn gàng) */}
      <h5
        style={{
          opacity: cardVisible ? 1 : 0,
          transform: cardVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 20px, 0)',
          transition:
            'opacity 800ms ease-out 560ms, transform 950ms cubic-bezier(0.16, 1, 0.3, 1) 560ms',
          willChange: 'transform, opacity',
          letterSpacing: '-0.03em',
          wordSpacing: '-0.08em',
          fontKerning: 'normal',
        }}
        className={`${serifFont.className} text-[14px] min-[380px]:text-[15px] sm:text-[16px] font-semibold uppercase text-[#9D2B4C] mt-2.5 sm:mt-3`}
      >
        {event.venueName}
      </h5>

      {/* Địa chỉ chi tiết - trượt từ dưới lên */}
      <p
        style={{
          opacity: cardVisible ? 1 : 0,
          transform: cardVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 20px, 0)',
          transition:
            'opacity 800ms ease-out 640ms, transform 950ms cubic-bezier(0.16, 1, 0.3, 1) 640ms',
          willChange: 'transform, opacity',
        }}
        className={`${serifFont.className} text-[12.5px] min-[380px]:text-[13.5px] sm:text-[14px] text-[#9A3D58] leading-snug mt-1 max-w-[310px] sm:max-w-[330px] px-1`}
      >
        {event.address}
      </p>

      {/* Mã QR bản đồ + Nút chỉ đường - phóng nhẹ từ dưới lên */}
      <a
        href={
          event.mapUrl ||
          `https://maps.google.com/?q=${encodeURIComponent(
            `${event.venueName} ${event.address}`
          )}`
        }
        target="_blank"
        rel="noopener noreferrer"
        style={{
          opacity: cardVisible ? 1 : 0,
          transform: cardVisible
            ? 'translate3d(0, 0, 0) scale(1)'
            : 'translate3d(0, 22px, 0) scale(0.84)',
          transition:
            'opacity 850ms ease-out 720ms, transform 1050ms cubic-bezier(0.22, 1.18, 0.36, 1) 720ms',
          willChange: 'transform, opacity',
        }}
        className="mt-3.5 sm:mt-4 flex flex-col items-center group active:scale-95"
      >
        {event.qrMapSrc && (
          <div className="relative w-[88px] h-[88px] min-[380px]:w-[96px] min-[380px]:h-[96px] sm:w-[104px] sm:h-[104px] p-1.5 rounded-xl bg-white/95 border border-[#C76C8B]/35 shadow-[0_4px_14px_rgba(157,43,76,0.12)] mb-2.5 overflow-hidden group-hover:scale-105 transition-transform duration-300">
            <div className="relative w-full h-full">
              <Image
                src={event.qrMapSrc}
                alt="Quét mã QR để xem bản đồ chỉ đường"
                fill
                unoptimized
                sizes="104px"
                className="object-contain"
              />
            </div>
          </div>
        )}
        <span
          className={`${serifFont.className} inline-flex items-center justify-center gap-1.5 text-[#B5355B] text-[13px] min-[380px]:text-[13.5px] sm:text-[14.5px] font-semibold uppercase tracking-normal group-hover:opacity-80`}
        >
          <MapPin size={17} className="fill-[#B5355B] text-[#F9C6D9]" />
          <span>{hasAddress ? 'CHỈ ĐƯỜNG' : 'CHỈ ĐƯỜNG (...)'}</span>
        </span>
      </a>
    </div>
  );
}

export default function Slide3Invitation({
  side = 'nha-gai',
  brideDay = 10,
}: Slide3InvitationProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [topVisible, setTopVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setTopVisible(true);
        });
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const events =
    side === 'nha-trai'
      ? EVENTS_GROOM
      : brideDay === 9
        ? EVENTS_BRIDE_DAY9
        : EVENTS_BRIDE_DAY10;
  const datePhotoCards = getDatePhotoCards(side, brideDay);

  return (
    <section
      ref={sectionRef}
      className="relative w-full flex flex-col items-center justify-center bg-[#FEDBE7] pt-4 pb-14 select-none overflow-x-hidden"
    >
      <div className="relative w-full max-w-[430px] sm:max-w-[450px] mx-auto px-4 sm:px-5 flex flex-col items-center text-center">
        {/* 1. TIÊU ĐỀ MỜI KHÁCH - Đồng bộ đúng kiểu chữ thanh thoát của CÔ DÂU / CHÚ RỂ ở Slide 2 */}
        <div
          style={{
            opacity: topVisible ? 1 : 0,
            transform: topVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, -20px, 0)',
            transition:
              'opacity 900ms ease-out 60ms, transform 1050ms cubic-bezier(0.16, 1, 0.3, 1) 60ms',
            willChange: 'transform, opacity',
          }}
          className="flex flex-col items-center text-center mb-5"
        >
          <h3
            className={`${serifFont.className} text-[16px] min-[390px]:text-[17px] sm:text-[18px] font-medium uppercase tracking-[-0.015em] text-[#9A3D58] leading-[1.48]`}
          >
            TRÂN TRỌNG KÍNH MỜI QUÝ KHÁCH
            <br />
            ĐẾN DỰ VÀ CHIA SẺ NIỀM VUI
          </h3>
        </div>

        {/* 2. BỘ 3 ẢNH CƯỚI XẾP NGANG KÈM NGÀY CƯỚI */}
        <div className="w-full grid grid-cols-3 gap-2 min-[380px]:gap-2.5 sm:gap-3 mb-5">
          {datePhotoCards.map((card, index) => (
            <div
              key={card.label}
              style={{
                opacity: topVisible ? 1 : 0,
                transform: topVisible
                  ? 'translate3d(0, 0, 0) scale(1)'
                  : 'translate3d(0, 26px, 0) scale(0.95)',
                transition: `opacity 900ms ease-out ${160 + index * 120}ms, transform 1100ms cubic-bezier(0.16, 1, 0.3, 1) ${160 + index * 120}ms`,
                willChange: 'transform, opacity',
              }}
              className="relative w-full aspect-[2/3] rounded-[12px] sm:rounded-[14px] overflow-hidden bg-[#FFF6F9] shadow-[0_6px_18px_rgba(157,43,76,0.12)]"
            >
              <Image
                src={card.src}
                alt={card.alt}
                fill
                unoptimized
                sizes="(max-width: 480px) 31vw, 140px"
                className="object-cover object-top w-full h-full"
              />
              <div className="absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-[#FFF8FA]/85 via-[#FFF8FA]/35 to-transparent pointer-events-none" />
              <span
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontVariantNumeric: 'lining-nums tabular-nums',
                }}
                className="absolute inset-x-0 bottom-2 sm:bottom-3 text-center text-[22px] min-[360px]:text-[26px] min-[400px]:text-[29px] sm:text-[33px] font-normal text-[#B5355B] leading-none tracking-[0.02em] drop-shadow-[0_1px_6px_rgba(255,255,255,0.95)]"
              >
                {card.label}
              </span>
            </div>
          ))}
        </div>

        {/* 3. HAI KHUNG HỒNG PHẤN XẾP DỌC: BUỔI TIỆC CHUNG VUI (09/01 - 17:00) & LỄ VU QUY (10/01 - 09:30) */}
        <div className="w-full flex flex-col gap-5">
          {events.map((event, idx) => (
            <PinkEventCard key={event.id} event={event} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

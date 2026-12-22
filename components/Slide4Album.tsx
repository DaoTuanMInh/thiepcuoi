'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { serifFont } from '@/lib/fonts';

export interface AlbumPhoto {
  src: string;
  alt: string;
  caption?: string;
}

const DEFAULT_ALBUM_PHOTOS: AlbumPhoto[] = [
  {
    src: '/images/album_1.jpg',
    alt: 'Ảnh cưới Mai Phương & Quốc Đại - Trao nhau nhẫn cưới ngọt ngào',
    caption: 'Trao nhau chiếc nhẫn hẹn ước cùng đi qua năm tháng bình yên',
  },
  {
    src: '/images/album_2.jpg',
    alt: 'Ảnh cưới Mai Phương & Quốc Đại - Nụ cười rạng rỡ ngày chung đôi',
    caption: 'Tình yêu bắt đầu từ những điều ngọt ngào và chân thành nhất',
  },
  {
    src: '/images/album_3.jpg',
    alt: 'Ảnh cưới Mai Phương & Quốc Đại - Khoảnh khắc cầu hôn hạnh phúc',
    caption: 'Khoảnh khắc trái tim chung nhịp và nụ cười rạng rỡ nhất đời',
  },
  {
    src: '/images/album_4.jpg',
    alt: 'Ảnh cưới Mai Phương & Quốc Đại - Ánh nhìn tinh nghịch yêu thương',
    caption: 'Bên anh là bình yên, cùng nhau đi qua mọi nẻo đường',
  },
  {
    src: '/images/album_5.jpg',
    alt: 'Ảnh cưới Mai Phương & Quốc Đại - Hạnh phúc trọn vẹn ngày chung đôi',
    caption: 'Nắm chặt tay nhau bước vào hành trình hạnh phúc trọn đời',
  },
  {
    src: '/images/album_6.jpg',
    alt: 'Ảnh cưới Mai Phương & Quốc Đại - Áo dài đỏ trao ánh mắt say đắm',
    caption: 'Tình yêu đong đầy trong từng ánh mắt và cử chỉ dịu dàng trao nhau',
  },
  {
    src: '/images/album_7.jpg',
    alt: 'Ảnh cưới Mai Phương & Quốc Đại - Áo dài truyền thống Nhà Có Hỷ',
    caption: 'Bình yên là khi có anh và em cùng sẻ chia mọi phút giây',
  },
  {
    src: '/images/album_8.jpg',
    alt: 'Ảnh cưới Mai Phương & Quốc Đại - Rạng rỡ trong trang phục áo dài cưới',
    caption: 'Nguyện cùng nhau đi qua năm tháng, trọn vẹn nghĩa phu thê',
  },
];

interface Slide4AlbumProps {
  title?: string;
  photos?: AlbumPhoto[];
}

export default function Slide4Album({
  title = 'Album Hình Cưới',
  photos = DEFAULT_ALBUM_PHOTOS,
}: Slide4AlbumProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const prevPhoto = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const nextPhoto = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevPhoto();
      if (e.key === 'ArrowRight') nextPhoto();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, nextPhoto, prevPhoto]);

  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxIndex]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#FEDBE7] text-[#9D2B4C] pt-4 pb-10 select-none overflow-hidden"
    >
      <div className="relative w-full max-w-[430px] sm:max-w-[450px] mx-auto px-3.5 sm:px-4 flex flex-col items-center">
        {/* Title: Album Hình Cưới (đúng ảnh mẫu 2) */}
        <h2
          style={{
            fontFamily: "'Imperial Script', cursive",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, -16px, 0)',
            transition:
              'opacity 1100ms ease-out, transform 1100ms cubic-bezier(0.16, 1, 0.3, 1)',
            willChange: 'transform, opacity',
          }}
          className="font-script text-[46px] sm:text-[54px] text-[#9D2B4C] text-center leading-[1.15] mb-5 sm:mb-6 tracking-[0.01em]"
        >
          {title}
        </h2>

        {/* Lưới 2 cột các ảnh bo góc liền viền giống ảnh mẫu 2 & 3 */}
        <div className="w-full grid grid-cols-2 gap-3 sm:gap-3.5">
          {photos.map((photo, index) => {
            const isLeft = index % 2 === 0;
            const rowIndex = Math.floor(index / 2);
            const delay = rowIndex * 160;

            return (
              <div
                key={index}
                onClick={() => openLightbox(index)}
                style={{
                  transform: isVisible
                    ? 'translate3d(0, 0, 0) scale(1)'
                    : isLeft
                    ? 'translate3d(34px, 0, 0) scale(0.95)'
                    : 'translate3d(-34px, 0, 0) scale(0.95)',
                  opacity: isVisible ? 1 : 0,
                  transition: `transform 1400ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, opacity 1200ms ease-out ${delay}ms`,
                  willChange: 'transform, opacity',
                }}
                className="group relative w-full aspect-[3/4] rounded-[16px] overflow-hidden bg-[#FFF7FA] shadow-[0_6px_18px_rgba(157,43,76,0.12)] cursor-pointer hover:scale-[1.02] hover:shadow-[0_10px_24px_rgba(157,43,76,0.2)] active:scale-95"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 480px) 48vw, 220px"
                  className="object-cover object-top w-full h-full transition-transform duration-500 ease-out group-hover:scale-105"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-[#82203E]/18 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-[#FFF6F9]/90 backdrop-blur-sm text-[#9D2B4C] flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300 shadow-md">
                    <ZoomIn size={20} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#2A0A15]/95 backdrop-blur-md flex flex-col items-center justify-between p-4 sm:p-6 transition-opacity animate-in fade-in duration-200 select-none"
          onClick={closeLightbox}
        >
          <div
            className="w-full max-w-4xl flex items-center justify-between text-[#FFF5F8]/85 z-10 py-2"
            onClick={(e) => e.stopPropagation()}
          >
            <span className={`${serifFont.className} text-sm font-medium tracking-wider`}>
              {lightboxIndex + 1} / {photos.length}
            </span>
            <button
              onClick={closeLightbox}
              className="p-2 rounded-full hover:bg-white/10 active:scale-90 transition text-white hover:text-white/80 cursor-pointer"
              aria-label="Đóng ảnh"
            >
              <X size={26} />
            </button>
          </div>

          <div
            className="relative w-full max-w-3xl flex-1 flex items-center justify-center my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={prevPhoto}
              className="absolute left-2 sm:-left-12 z-20 p-2.5 sm:p-3 rounded-full bg-[#9D2B4C]/60 hover:bg-[#9D2B4C]/85 text-white backdrop-blur-sm transition active:scale-90 cursor-pointer"
              aria-label="Ảnh trước"
            >
              <ChevronLeft size={28} />
            </button>

            <div className="relative w-full h-[65vh] sm:h-[75vh] max-h-[750px]">
              <Image
                src={photos[lightboxIndex].src}
                alt={photos[lightboxIndex].alt}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 900px"
                className="object-contain"
                priority
              />
            </div>

            <button
              onClick={nextPhoto}
              className="absolute right-2 sm:-right-12 z-20 p-2.5 sm:p-3 rounded-full bg-[#9D2B4C]/60 hover:bg-[#9D2B4C]/85 text-white backdrop-blur-sm transition active:scale-90 cursor-pointer"
              aria-label="Ảnh kế tiếp"
            >
              <ChevronRight size={28} />
            </button>
          </div>

          <div
            className="w-full max-w-xl text-center py-2 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            {photos[lightboxIndex].caption && (
              <p
                className={`${serifFont.className} text-sm sm:text-base text-[#FCECF2]/90 font-normal tracking-wide italic`}
              >
                {photos[lightboxIndex].caption}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

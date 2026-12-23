'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Slide1Hero from '@/components/Slide1Hero';
import Slide2FamilyCouple from '@/components/Slide2FamilyCouple';
import Slide3Invitation from '@/components/Slide3Invitation';
import Slide4Album from '@/components/Slide4Album';
import Slide5RSVP from '@/components/Slide5RSVP';
import Slide6ThankYou from '@/components/Slide6ThankYou';
import AutoScrollController from '@/components/AutoScrollController';
import BackgroundMusic from '@/components/BackgroundMusic';

interface WeddingExperienceProps {
  side?: 'nha-trai' | 'nha-gai';
  brideDay?: 9 | 10;
  guestName?: string;
}

function WeddingContent({
  side = 'nha-gai',
  brideDay = 10,
  guestName = '',
}: WeddingExperienceProps) {
  const searchParams = useSearchParams();

  // Mặc định luôn là Nhà Gái, chỉ khi có tham số hoặc đường dẫn Nhà Trai mới hiển thị Nhà Trai
  const sideQuery = searchParams.get('side')?.toLowerCase();
  let effectiveSide: 'nha-trai' | 'nha-gai' = side;
  if (sideQuery === 'trai' || sideQuery === 'nha-trai' || sideQuery === 'groom') {
    effectiveSide = 'nha-trai';
  } else if (sideQuery === 'gai' || sideQuery === 'nha-gai' || sideQuery === 'bride') {
    effectiveSide = 'nha-gai';
  }

  // Cho phép chọn ngày 9 hoặc 10 của Nhà Gái qua prop hoặc query (?day=9 | ?day=10)
  const dayQuery = searchParams.get('day');
  const effectiveBrideDay: 9 | 10 =
    dayQuery === '9' || dayQuery === '09'
      ? 9
      : dayQuery === '10'
        ? 10
        : brideDay;

  // Cho phép nhận tên khách mời từ URL query (?to=Tên+Khách)
  const toQuery = searchParams.get('to');
  const effectiveGuestName = toQuery || guestName;

  return (
    <main className="w-full min-h-screen bg-[#FEDBE7] flex flex-col items-center">
      {/* Nhạc nền cưới góc trên bên trái */}
      <BackgroundMusic />

      {/* Bộ điều khiển tự động cuộn mượt */}
      <AutoScrollController />

      {/* Khung thiệp chuẩn tỉ lệ di động thanh lịch - tone hồng phấn #FEDBE7 */}
      <div className="w-full max-w-[430px] sm:max-w-[450px] mx-auto bg-[#FEDBE7] flex flex-col items-center shadow-[0_12px_48px_rgba(157,43,76,0.16)] relative">
        {/* Slide 1: Save The Date - hoa mộc lan 4 phía */}
        <Slide1Hero
          side={effectiveSide}
          brideDay={effectiveBrideDay}
          guestName={effectiveGuestName}
        />

        {/* Slide 2: Hôn nhân..., Nhà Gái & Nhà Trai, Nhẫn cưới & Chân dung Cô dâu - Chú rể */}
        <Slide2FamilyCouple side={effectiveSide} />

        {/* Slide 3: Trân trọng kính mời, bộ 3 ảnh ngày cưới & khung sự kiện */}
        <Slide3Invitation side={effectiveSide} brideDay={effectiveBrideDay} />

        {/* Slide 4: Lịch Tháng 01 phủ mờ trên ảnh cưới & Form Xác Nhận Tham Dự */}
        <Slide5RSVP
          side={effectiveSide}
          brideDay={effectiveBrideDay}
          guestName={effectiveGuestName}
        />

        {/* Slide 5: Album Hình Cưới */}
        <Slide4Album />

        {/* Slide 6: Lời cảm ơn trên dải hồng phấn mờ */}
        <Slide6ThankYou side={effectiveSide} />
      </div>
    </main>
  );
}

export default function WeddingExperience(props: WeddingExperienceProps) {
  return (
    <Suspense fallback={<div className="w-full min-h-screen bg-[#FEDBE7]" />}>
      <WeddingContent {...props} />
    </Suspense>
  );
}

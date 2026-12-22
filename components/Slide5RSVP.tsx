'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  X,
  Copy,
  Check,
  Heart,
  Sparkles,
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
  const [copiedBride, setCopiedBride] = useState(false);

  const copyAccountNumber = (acct: string) => {
    navigator.clipboard.writeText(acct);
    setCopiedBride(true);
    setTimeout(() => setCopiedBride(false), 2500);
  };

  const [wishes, setWishes] = useState<WishItem[]>([]);
  const [isLoadingWishes, setIsLoadingWishes] = useState(false);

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
        <div className="relative w-full min-h-[385px] sm:min-h-[425px] bg-[#FEDBE7] overflow-hidden py-11 sm:py-14 px-4 sm:px-6 mb-8 flex flex-col justify-center">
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
              style={{ fontFamily: "'Imperial Script', cursive" }}
              className="font-script text-[44px] sm:text-[50px] text-[#9D2B4C] leading-[1.1] mb-5 drop-shadow-[0_1px_6px_rgba(255,246,249,0.9)]"
            >
              Tháng 01
            </h3>

            {/* Thứ trong tuần: MON -> SUN */}
            <div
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

            {/* Các ngày Tháng 01/2027 - Đánh dấu 2 trái tim đỏ hồng ngày 9 & 10 */}
            <div
              style={{ fontVariantNumeric: 'lining-nums tabular-nums' }}
              className={`${serifFont.className} w-full grid grid-cols-7 gap-y-4 sm:gap-y-5 text-center items-center`}
            >
              {JAN_2027_CELLS.map((day, idx) =>
                day === null ? (
                  <span key={`empty-${idx}`} />
                ) : day === 9 || day === 10 ? (
                  <div
                    key={day}
                    className="relative flex items-center justify-center mx-auto w-9 h-9"
                    aria-label={
                      day === 9
                        ? 'Buổi tiệc chung vui 09 tháng 01 năm 2027'
                        : 'Lễ Vu Quy 10 tháng 01 năm 2027'
                    }
                  >
                    <Heart
                      size={35}
                      className="text-[#DF4C78] fill-[#DF4C78] drop-shadow-[0_2px_6px_rgba(223,76,120,0.35)]"
                    />
                    <span className="absolute inset-0 flex items-center justify-center text-white text-[13px] font-semibold pb-0.5">
                      {day}
                    </span>
                  </div>
                ) : (
                  <span
                    key={day}
                    className="text-[14px] sm:text-[15px] text-[#9A3D58] font-medium"
                  >
                    {day}
                  </span>
                )
              )}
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

            {/* Ô 2: Quý khách là gì của Dâu Rể? */}
            <input
              type="text"
              value={relation}
              onChange={(e) => setRelation(e.target.value)}
              placeholder="Quý khách là gì của Dâu Rể?"
              className={`${serifFont.className} w-full px-5 py-3 rounded-full bg-[#FFF5F9]/65 border border-[#C76C8B]/75 text-[#82203E] placeholder-[#A85A74] text-[14.5px] sm:text-[15.5px] font-normal focus:outline-none focus:ring-2 focus:ring-[#DF4C78]/35 transition-all`}
            />

            {/* Ô 3: Gửi lời chúc đến Dâu Rể */}
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Gửi lời chúc đến Dâu Rể"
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
                Những tình cảm và lời chúc phúc chân thành dành tặng Mai Phương & Quốc Đại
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
                    Hãy là người đầu tiên gửi gắm lời chúc phúc yêu thương tới Mai Phương & Quốc Đại nhé!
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
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#DF4C78] text-white shadow-md mb-1.5">
                <Sparkles size={22} />
              </div>
              <h3
                style={{ fontFamily: "'Imperial Script', cursive" }}
                className="font-script text-[40px] sm:text-[44px] text-[#9D2B4C] leading-[1.1]"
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
                  <div className="relative p-2.5 rounded-2xl bg-white border-2 border-[#E5B2C5] shadow-[0_6px_20px_rgba(157,43,76,0.14)] my-2">
                    <div className="relative w-[210px] h-[220px] sm:w-[225px] sm:h-[235px] overflow-hidden rounded-lg bg-[#FFF8FA] flex flex-col items-center justify-center px-4 text-center">
                      <Heart size={36} className="text-[#DF4C78] mb-3" />
                      <p className={`${serifFont.className} text-[13.5px] text-[#9D2B4C] font-semibold`}>
                        VŨ QUỐC ĐẠI
                      </p>
                      <p className={`${serifFont.className} text-[12px] text-[#9A4863] italic mt-1.5 leading-relaxed`}>
                        Mã QR mừng cưới sẽ được cập nhật sớm
                      </p>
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

                    <div className="relative w-[215px] h-[310px] sm:w-[230px] sm:h-[330px] overflow-hidden rounded-lg bg-white flex items-center justify-center">
                      <Image
                        src="/images/qr-nha-gai.png"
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
                        {copiedBride ? (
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

import { Imperial_Script, Lora, Pinyon_Script } from 'next/font/google';

// Kiểu chữ 1: Thư pháp Copperplate nghiêng, nét thanh đậm sang trọng (Save The Date, tên cô dâu chú rể, tiêu đề cảm xúc)
export const scriptFont = Imperial_Script({
  weight: '400',
  subsets: ['latin', 'vietnamese'],
  variable: '--font-script',
  display: 'swap',
});

// Kiểu chữ thư pháp thanh mảnh chuẩn dấu tiếng Việt cho phần Lời cảm ơn
export const thankYouScriptFont = Pinyon_Script({
  weight: '400',
  subsets: ['latin', 'vietnamese'],
  variable: '--font-thankyou-script',
  display: 'swap',
});

// Kiểu chữ 2: Serif thanh lịch cổ điển (for the wedding of, ngày tháng, nội dung thiệp)
export const serifFont = Lora({
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  subsets: ['latin', 'vietnamese'],
  variable: '--font-serif',
  display: 'swap',
});

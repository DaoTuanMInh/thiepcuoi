import { Metadata } from 'next';
import WeddingExperience from '@/components/WeddingExperience';

export const metadata: Metadata = {
  title: 'Thiệp Cưới Nhà Trai - Vũ Quốc Đại & Khúc Mai Phương',
  description:
    'Trân trọng kính mời Quý khách đến dự Bữa cơm thân mật chung vui cùng gia đình chúng tôi - Quốc Đại & Mai Phương tại Tư gia Nhà trai (Thôn An Thanh, Xã Chí Minh, TP. Hải Phòng) lúc 10:30, Chủ Nhật 17.01.2027',
  openGraph: {
    title: 'Thiệp Cưới Nhà Trai - Vũ Quốc Đại & Khúc Mai Phương',
    description:
      'Trân trọng kính mời Quý khách đến dự Bữa cơm thân mật chung vui cùng gia đình chúng tôi - Quốc Đại & Mai Phương tại Tư gia Nhà trai (Thôn An Thanh, Xã Chí Minh, TP. Hải Phòng) lúc 10:30, Chủ Nhật 17.01.2027',
    type: 'website',
    locale: 'vi_VN',
    images: [
      {
        url: '/images/og-mai-phuong-quoc-dai.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Thiệp Cưới Quốc Đại & Mai Phương - Nhà Trai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thiệp Cưới Nhà Trai - Vũ Quốc Đại & Khúc Mai Phương',
    description:
      'Trân trọng kính mời Quý khách đến dự Bữa cơm thân mật chung vui cùng gia đình chúng tôi - Quốc Đại & Mai Phương tại Tư gia Nhà trai (Thôn An Thanh, Xã Chí Minh, TP. Hải Phòng) lúc 10:30, Chủ Nhật 17.01.2027',
    images: ['/images/og-mai-phuong-quoc-dai.jpg'],
  },
};

export default function NhaTraiPage() {
  return <WeddingExperience side="nha-trai" />;
}

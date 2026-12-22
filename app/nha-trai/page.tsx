import { Metadata } from 'next';
import WeddingExperience from '@/components/WeddingExperience';

export const metadata: Metadata = {
  title: 'Thiệp Cưới Nhà Trai - Vũ Quốc Đại & Khúc Mai Phương',
  description:
    'Trân trọng kính mời Quý khách tới dự bữa cơm thân mật chung vui cùng gia đình chúng tôi - Quốc Đại & Mai Phương, Chủ Nhật 10.01.2027',
  openGraph: {
    title: 'Thiệp Cưới Nhà Trai - Vũ Quốc Đại & Khúc Mai Phương',
    description:
      'Trân trọng kính mời Quý khách tới dự bữa cơm thân mật chung vui cùng gia đình chúng tôi - Quốc Đại & Mai Phương, Chủ Nhật 10.01.2027',
    type: 'website',
    locale: 'vi_VN',
    images: [
      {
        url: '/images/og-wedding-cover.jpg',
        width: 1200,
        height: 630,
        alt: 'Thiệp Cưới Quốc Đại & Mai Phương - Nhà Trai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thiệp Cưới Nhà Trai - Vũ Quốc Đại & Khúc Mai Phương',
    description:
      'Trân trọng kính mời Quý khách tới dự bữa cơm thân mật chung vui cùng gia đình chúng tôi - Quốc Đại & Mai Phương, Chủ Nhật 10.01.2027',
    images: ['/images/og-wedding-cover.jpg'],
  },
};

export default function NhaTraiPage() {
  return <WeddingExperience side="nha-trai" />;
}

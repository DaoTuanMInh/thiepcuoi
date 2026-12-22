import { Metadata } from 'next';
import WeddingExperience from '@/components/WeddingExperience';

export const metadata: Metadata = {
  title: 'Thiệp Cưới Nhà Trai - Vũ Quốc Đại & Khúc Mai Phương',
  description:
    'Trân trọng kính mời Quý khách đến dự lễ cưới của Vũ Quốc Đại & Khúc Mai Phương',
  openGraph: {
    title: 'Thiệp Cưới Nhà Trai - Vũ Quốc Đại & Khúc Mai Phương',
    description:
      'Trân trọng kính mời Quý khách đến dự lễ cưới của Vũ Quốc Đại & Khúc Mai Phương',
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
      'Trân trọng kính mời Quý khách đến dự lễ cưới của Vũ Quốc Đại & Khúc Mai Phương',
    images: ['/images/og-mai-phuong-quoc-dai.jpg'],
  },
};

export default function NhaTraiPage() {
  return <WeddingExperience side="nha-trai" />;
}

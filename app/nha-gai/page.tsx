import { Metadata } from 'next';
import WeddingExperience from '@/components/WeddingExperience';

export const metadata: Metadata = {
  title: 'Thiệp Cưới Nhà Gái - Khúc Mai Phương & Vũ Quốc Đại',
  description:
    'Trân trọng kính mời Quý khách đến dự Buổi tiệc chung vui (17:00, Thứ Bảy 09.01.2027) & Lễ Vu Quy (09:30, Chủ Nhật 10.01.2027) cùng gia đình chúng tôi - Mai Phương & Quốc Đại tại Tư gia Nhà gái',
  openGraph: {
    title: 'Thiệp Cưới Nhà Gái - Khúc Mai Phương & Vũ Quốc Đại',
    description:
      'Trân trọng kính mời Quý khách đến dự Buổi tiệc chung vui (17:00, Thứ Bảy 09.01.2027) & Lễ Vu Quy (09:30, Chủ Nhật 10.01.2027) cùng gia đình chúng tôi - Mai Phương & Quốc Đại tại Tư gia Nhà gái',
    type: 'website',
    locale: 'vi_VN',
    images: [
      {
        url: '/images/og-mai-phuong-quoc-dai.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Thiệp Cưới Mai Phương & Quốc Đại - Nhà Gái',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thiệp Cưới Nhà Gái - Khúc Mai Phương & Vũ Quốc Đại',
    description:
      'Trân trọng kính mời Quý khách đến dự Buổi tiệc chung vui (17:00, Thứ Bảy 09.01.2027) & Lễ Vu Quy (09:30, Chủ Nhật 10.01.2027) cùng gia đình chúng tôi - Mai Phương & Quốc Đại tại Tư gia Nhà gái',
    images: ['/images/og-mai-phuong-quoc-dai.jpg'],
  },
};

export default function NhaGaiPage() {
  return <WeddingExperience side="nha-gai" />;
}

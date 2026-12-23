import { Metadata } from 'next';
import WeddingExperience from '@/components/WeddingExperience';

export const metadata: Metadata = {
  title: 'Thiệp Mời Lễ Vu Quy - Khúc Mai Phương & Vũ Quốc Đại (10.01.2027)',
  description:
    'Trân trọng kính mời Quý khách đến dự Lễ Vu Quy chung vui cùng gia đình chúng tôi - Mai Phương & Quốc Đại tại Tư gia Nhà gái (Đầm Vĩnh Thái, Khu Thượng Thông, Phường Hoàng Quế, TP. Quảng Ninh) lúc 09:30, Chủ Nhật 10.01.2027',
  openGraph: {
    title: 'Thiệp Mời Lễ Vu Quy - Khúc Mai Phương & Vũ Quốc Đại (10.01.2027)',
    description:
      'Trân trọng kính mời Quý khách đến dự Lễ Vu Quy chung vui cùng gia đình chúng tôi - Mai Phương & Quốc Đại tại Tư gia Nhà gái (Đầm Vĩnh Thái, Khu Thượng Thông, Phường Hoàng Quế, TP. Quảng Ninh) lúc 09:30, Chủ Nhật 10.01.2027',
    type: 'website',
    locale: 'vi_VN',
    images: [
      {
        url: '/images/og-mai-phuong-quoc-dai.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Thiệp Mời Lễ Vu Quy - Mai Phương & Quốc Đại (10.01.2027)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thiệp Mời Lễ Vu Quy - Khúc Mai Phương & Vũ Quốc Đại (10.01.2027)',
    description:
      'Trân trọng kính mời Quý khách đến dự Lễ Vu Quy chung vui cùng gia đình chúng tôi - Mai Phương & Quốc Đại tại Tư gia Nhà gái lúc 09:30, Chủ Nhật 10.01.2027',
    images: ['/images/og-mai-phuong-quoc-dai.jpg'],
  },
};

export default function LeVuQuyPage() {
  return <WeddingExperience side="nha-gai" brideDay={10} />;
}

import { Metadata } from 'next';
import WeddingExperience from '@/components/WeddingExperience';

export const metadata: Metadata = {
  title: 'Thiệp Mời Buổi Tiệc Chung Vui - Khúc Mai Phương & Vũ Quốc Đại (09.01.2027)',
  description:
    'Trân trọng kính mời Quý khách đến dự Buổi tiệc chung vui cùng gia đình chúng tôi - Mai Phương & Quốc Đại tại Tư gia Nhà gái (Đầm Vĩnh Thái, Khu Thượng Thông, Phường Hoàng Quế, TP. Quảng Ninh) lúc 17:00, Thứ Bảy 09.01.2027',
  openGraph: {
    title: 'Thiệp Mời Buổi Tiệc Chung Vui - Khúc Mai Phương & Vũ Quốc Đại (09.01.2027)',
    description:
      'Trân trọng kính mời Quý khách đến dự Buổi tiệc chung vui cùng gia đình chúng tôi - Mai Phương & Quốc Đại tại Tư gia Nhà gái (Đầm Vĩnh Thái, Khu Thượng Thông, Phường Hoàng Quế, TP. Quảng Ninh) lúc 17:00, Thứ Bảy 09.01.2027',
    type: 'website',
    locale: 'vi_VN',
    images: [
      {
        url: '/images/og-mai-phuong-quoc-dai.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Thiệp Mời Buổi Tiệc Chung Vui - Mai Phương & Quốc Đại (09.01.2027)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thiệp Mời Buổi Tiệc Chung Vui - Khúc Mai Phương & Vũ Quốc Đại (09.01.2027)',
    description:
      'Trân trọng kính mời Quý khách đến dự Buổi tiệc chung vui cùng gia đình chúng tôi - Mai Phương & Quốc Đại tại Tư gia Nhà gái lúc 17:00, Thứ Bảy 09.01.2027',
    images: ['/images/og-mai-phuong-quoc-dai.jpg'],
  },
};

export default function BuoiTiecChungVuiPage() {
  return <WeddingExperience side="nha-gai" brideDay={9} />;
}

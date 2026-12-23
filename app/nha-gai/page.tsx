import { Metadata } from 'next';
import WeddingExperience from '@/components/WeddingExperience';

export const metadata: Metadata = {
  title: 'Thiệp Cưới Nhà Gái - Khúc Mai Phương & Vũ Quốc Đại',
  description:
    'Trân trọng kính mời Quý khách đến dự Bữa cơm thân mật chung vui cùng gia đình chúng tôi - Mai Phương & Quốc Đại tại Tư gia Nhà gái (Đầm Vĩnh Thái, Khu Thượng Thông, Phường Hoàng Quế, TP. Quảng Ninh) lúc 09:30, Chủ Nhật 10.01.2027',
  openGraph: {
    title: 'Thiệp Cưới Nhà Gái - Khúc Mai Phương & Vũ Quốc Đại',
    description:
      'Trân trọng kính mời Quý khách đến dự Bữa cơm thân mật chung vui cùng gia đình chúng tôi - Mai Phương & Quốc Đại tại Tư gia Nhà gái (Đầm Vĩnh Thái, Khu Thượng Thông, Phường Hoàng Quế, TP. Quảng Ninh) lúc 09:30, Chủ Nhật 10.01.2027',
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
      'Trân trọng kính mời Quý khách đến dự Bữa cơm thân mật chung vui cùng gia đình chúng tôi - Mai Phương & Quốc Đại tại Tư gia Nhà gái (Đầm Vĩnh Thái, Khu Thượng Thông, Phường Hoàng Quế, TP. Quảng Ninh) lúc 09:30, Chủ Nhật 10.01.2027',
    images: ['/images/og-mai-phuong-quoc-dai.jpg'],
  },
};

export default function NhaGaiPage() {
  return <WeddingExperience side="nha-gai" />;
}

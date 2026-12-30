import AdminPanelClient from '@/components/pages/AdminPanelClient';
import '@/app/admin.css';

export const metadata = {
  title: 'Yönetici Paneli | Altınçınar Eğitim Kurumları',
  robots: { index: false, follow: false }
};

export default function AdminPanelPage() {
  return <AdminPanelClient />;
}

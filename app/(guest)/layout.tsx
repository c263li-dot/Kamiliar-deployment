import { StickyHeaderWrapper } from '@/components/custom-ui/stick-header-wrap';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <StickyHeaderWrapper>
        <Header />
      </StickyHeaderWrapper>
      {children}
      <Footer />
    </>
  );
}

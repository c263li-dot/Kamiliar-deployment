import { StickyHeaderWrapper } from '@/components/custom-ui/stick-header-wrap';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import Amenities from '@/components/sections/main/Amenities';
import Amentities2 from '@/components/sections/main/Amenities2';
import Developer from '@/components/sections/main/Developer';
import Hero from '@/components/sections/main/Hero';
import KamiliaLangley from '@/components/sections/main/KamiliaLangley';
import Location from '@/components/sections/main/Location';
import RegisterForm from '@/components/sections/main/RegisterForm';
import Residences from '@/components/sections/main/Residences';

export default function Home() {
  return (
    <>
      <StickyHeaderWrapper>
        <Header />
      </StickyHeaderWrapper>
      <main>
        <Hero />
        <KamiliaLangley />
        <Residences />
        <Location />
        <Amenities />
        <Amentities2 />
        <Developer />
        <RegisterForm />
      </main>
      <Footer />
    </>
  );
}

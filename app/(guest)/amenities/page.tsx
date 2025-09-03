import FadeInOnScroll from '@/components/custom-ui/face-in-on-scroll';
import RegisterFormInCommonPage from '@/components/sections/common/RegisterForm';
import { Separator } from '@/components/ui/separator';
import { HouseWifiIcon, TreesIcon } from 'lucide-react';
import Image from 'next/image';

export default function AmenitiesPage() {
  return (
    <main className='flex min-h-screen flex-col items-center justify-between'>
      <section className='relative bg-[#42a394] w-full py-30 md:py-36 lg:py-58 h-[233px] md:h-[386px] lg:h-[538px] overflow-x-hidden overflow-y-hidden'>
        <FadeInOnScroll direction='right'>
          <div className='container px-6 md:px-18 text-left'>
            <h1 className='text-[40px] md:text-[120px] font-normal tracking-[2.4px] md:tracking-[7.2px] leading-tight mb-4 text-white uppercase z-1'>
              Amenities
            </h1>
          </div>
        </FadeInOnScroll>
        <Separator className='my-4 md:my-6 md:mb-8 w-full h-2 bg-white ml-6 md:ml-18' />
      </section>

      <section className='w-full py-16 lg:py-32 bg-[#accfbe] text-[#42a394] text-left overflow-x-hidden'>
        <div className='max-w-[1360px] container mx-auto grid lg:grid-cols-2 lg:place-items-center gap-8 lg:gap-16 pl-6 xl:px-6'>
          <div className='text-left'>
            <FadeInOnScroll direction='right'>
              <h2 className='text-[26px] lg:text-6xl tracking-[3px] font-medium md:mb-4 uppercase lg:leading-[84px]'>
                Fitness
              </h2>
              <Separator className='my-4 md:my-8 md:mb-8 w-full h-2 bg-[#42a394]' />
              <p className='mx-auto text-[20px] mb-4 md:mb-8 font-["Arapey"] font-medium text-[#2f2f2f]'>
                Kamilia’s on-site fitness centre provides a fully equipped space
                to support your active lifestyle. Featuring a variety of
                equipment for all workout styles, it’s designed to help you stay
                motivated, maintain your routine, and achieve your health goals
                with ease.
              </p>
            </FadeInOnScroll>
          </div>

          <Image
            src='/images/GYM-1.png'
            alt='Amenities'
            width={2000}
            height={1183}
            className='object-cover transition-all duration-500 h-fit'
          />
        </div>
      </section>

      <section className='w-full py-12 md:py-24 lg:py-32 mx-auto overflow-x-hidden'>
        <div className='max-w-[1360px] container px-6 grid grid-cols-1 md:grid-cols-10 gap-8 md:gap-16 mx-auto'>
          <div className='col-span-1 md:col-span-4 place-items-center'>
            <FadeInOnScroll direction='right'>
              <h2 className='text-[26px] tracking-[1.3px] md:text-[30px] md:tracking-[1.5px] lg:text-[60px] lg:tracking-[3px] font-medium text-[#42a394] mb-8 uppercase'>
                Thoughtful Amenities for Modern Living
              </h2>
              <Separator className='my-4 md:my-8 md:mb-8 w-full h-2 bg-[#93624f]' />
            </FadeInOnScroll>
          </div>

          <div className='col-span-1 md:col-span-3 place-items-center'>
            <FadeInOnScroll direction='down'>
              <TreesIcon className='text-[#42a394] h-[40px] w-[40px] stroke-[1.5]' />
              <div className='text-[16px] md:text-[20px] font-medium pt-[6px] text-[#42a394] uppercase tracking-[5px]'>
                Courtyard
              </div>
              <p className='max-w-3xl mx-auto text-[16px] md:text-[20px] text-[#2f2f2f] leading-relaxed font-["Arapey"]'>
                Welcome to your urban oasis at Kamilia! The courtyard offers a
                vibrant space for relaxation and recreation. Featuring a
                children’s playground, scenic pathways, lush gardens, and a BBQ
                area, residents can enjoy fresh air in a beautifully landscaped
                setting. Whether for play, socializing, or unwinding, the
                courtyard is the perfect place to connect with nature and
                community.
              </p>
            </FadeInOnScroll>
          </div>

          <div className='col-span-1 md:col-span-3 place-items-center'>
            <FadeInOnScroll direction='down' threshold={0.8}>
              <HouseWifiIcon className='text-[#42a394] h-[40px] w-[40px] stroke-[1.5]' />
              <div className='text-[16px] md:text-[20px] font-medium pt-[6px] text-[#42a394] uppercase tracking-[5px]'>
                Office Space
              </div>
              <p className='max-w-3xl mx-auto text-[16px] md:text-[20px] text-[#2f2f2f] leading-relaxed font-["Arapey"]'>
                Kamilia’s office hub provides a quiet and focused space for work
                or study. Whether you work from home or need a dedicated area
                for productivity, this thoughtfully designed space offers the
                ideal environment right within the building.
              </p>
            </FadeInOnScroll>
          </div>
        </div>
      </section>

      <FadeInOnScroll direction='up' className='w-full h-full'>
        <section className='relative w-full h-[90vh] bg-[url(/images/Lounge.jpeg)] bg-cover bg-center text-white text-left overflow-x-hidden overflow-y-hidden'>
          <div className='absolute inset-0 bg-black/30' />
          <div className='container py-12 md:py-24 lg:py-32 px-4 md:px-6 text-center mx-auto flex flex-col items-center justify-center h-full'>
            <h2 className='text-[26px] tracking-[1.3px] md:text-[30px] md:tracking-[1.5px] lg:text-[60px] lg:tracking-[3px] font-medium text-white uppercase z-1'>
              Lounge
            </h2>
            <p className='max-w-3xl mx-auto text-[20px] text-white leading-relaxed font-["Arapey"] font-medium z-1'>
              The lounge at Kamilia offers a stylish and inviting space to
              gather. Featuring a fully equipped kitchen and flexible seating,
              it’s perfect for entertaining, watching the big game, or enjoying
              a relaxing night with friends—all in an atmosphere that blends
              comfort and functionality.
            </p>
          </div>
        </section>
      </FadeInOnScroll>

      <RegisterFormInCommonPage />
    </main>
  );
}

import FadeInOnScroll from '@/components/custom-ui/face-in-on-scroll';
import RegisterFormInCommonPage from '@/components/sections/common/RegisterForm';
import { Separator } from '@/components/ui/separator';
import { ChevronDownIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function NeighbourhoodPage() {
  return (
    <main className='flex min-h-screen flex-col items-center w-full'>
      <section className='relative w-full pt-30 md:pt-36 lg:pt-58 overflow-x-hidden'>
        <div className='absolute bg-[#93624F] left-0 top-0 w-1/2 h-full' />
        <div className='absolute bg-[#A3715D] right-0 top-0 w-1/2 h-full' />

        <div className='relative'>
          <FadeInOnScroll direction='right'>
            <div className='container pl-6 md:pl-18 text-left w-full'>
              <h1 className='text-[40px] md:text-[120px] font-normal tracking-[2.4px] md:tracking-[7.2px] leading-tight mb-4 text-white uppercase'>
                Downtown Langley
              </h1>
            </div>
          </FadeInOnScroll>
          <div className='container px-6 md:px-18 text-left'>
            <p className='text-white text-[20px] font-["Arapey"] font-normal'>
              Kamilia’s prime location offers easy access to everything Langley
              has to offer. Just moments from the vibrant core of Downtown
              Langley, residents can enjoy a wide range of amenities, from
              charming cafés and boutique shops to lively entertainment venues,
              all within reach for daily needs and leisure.
            </p>
          </div>
          <Separator className='my-4 mb-12 md:my-6 md:mb-14 lg:mb-36 w-full h-2 bg-white ml-6 md:ml-18' />
        </div>
      </section>

      <section className='w-full bg-white overflow-x-hidden py-[30px] md:py-[50px] lg:py-[80px] flex flex-col items-center justify-center'>
        <div className='max-w-[1360px] w-full'>
          <div className='container px-6 text-left'>
            <FadeInOnScroll direction='right'>
              <h3 className='w-full text-[#42a394] text-[16px] md:text-[20px] font-normal tracking-[4px] md:tracking-[5px] leading-tight mb-4 uppercase'>
                Embrace a new way of living and invest in a promising future.
              </h3>
            </FadeInOnScroll>
          </div>

          <FadeInOnScroll direction='zoom' className='mx-auto px-6 w-full'>
            <Separator className='my-4 md:my-8 md:mb-8 w-full h-2 bg-[#42a394] ' />
          </FadeInOnScroll>
          <FadeInOnScroll
            direction='down'
            className='flex items-end justify-end w-full px-6'
          >
            <Link
              href='#local-amenities'
              className='h-[75px] w-[75px] rounded-full border-1 border-[#42a394] flex items-center justify-center'
            >
              <ChevronDownIcon className='text-[#42a394] stroke-1 w-full h-full p-4' />
            </Link>
          </FadeInOnScroll>
        </div>
      </section>

      <section className='w-full py-16 lg:py-32 bg-white text-[#42a394] text-left overflow-x-hidden'>
        <div className='max-w-[1360px] container mx-auto grid lg:grid-cols-2 lg:place-items-center gap-8 lg:gap-16 px-6'>
          <div className='text-left'>
            <FadeInOnScroll direction='left'>
              <h2 className='text-[26px] lg:text-6xl tracking-[3px] font-medium md:mb-4 uppercase lg:leading-[84px]'>
                Skytrain Station
              </h2>
              <p className='mx-auto text-[20px] mb-4 md:mb-8 font-["Arapey"] font-medium text-[#2f2f2f]'>
                With the future Langley Skytrain station only a short 10-minute
                walk away, Kamilia ensures unmatched connectivity. This upcoming
                transportation hub will link residents all over the Lower
                Mainland, including the bustling urban centers of Surrey and
                Vancouver. Whether commuting for work or simply exploring the
                area, residents of Kamilia will enjoy effortless access to
                everything they need. Spanning over 16 km, the new SkyTrain line
                will offer commuters fast connections to King George station in
                just 22 minutes and Downtown Vancouver in 59 minutes.
              </p>
              <p className='mx-auto text-[20px] mb-4 md:mb-8 font-["Arapey"] font-medium text-[#2f2f2f]'>
                As this vibrant community grows, future plans include
                park-and-ride spaces, expanded bus exchanges, and increased
                opportunities for work, education, recreation, and cultural
                experiences. Kamilia is your opportunity to invest in real
                estate that provides direct access to the in-demand Langley
                SkyTrain line, linking residents to all corners of the Lower
                Mainland in mere minutes.
              </p>
            </FadeInOnScroll>
          </div>
          <FadeInOnScroll direction='right'>
            <div className='relative w-full h-full'>
              <div className='absolute bg-[#accfbe] w-full h-full -translate-[20px] top-0 left-0 z-[-1]' />
              <div className='z-1'>
                <Image
                  src='/images/Asset-1.png'
                  alt='Amenities'
                  width={2000}
                  height={1183}
                  className='object-cover transition-all duration-500 h-fit'
                />
              </div>
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      <section
        id='local-amenities'
        className='max-w-[1360px] container mx-auto px-6 w-full'
      >
        <div className='max-w-[1360px] container mx-auto px-6 w-full'>
          <FadeInOnScroll direction='up'>
            <h2 className='text-[26px] lg:text-6xl tracking-[3px] font-medium md:mb-4 uppercase lg:leading-[84px] text-center'>
              Local Amenities
            </h2>
          </FadeInOnScroll>
          <FadeInOnScroll direction='down'>
            <h6 className='text-center uppercase text-[#42a394] text-[12px] font-bold tracking-wide py-2'>
              A walkable lifestyle awaits.
            </h6>
          </FadeInOnScroll>
          <div className='max-w-[753px] mx-auto'>
            <Image
              src='/images/20250311MAP-WALL_text-part-1-scaled.png'
              alt='Amenities'
              width={2000}
              height={1183}
              className='object-cover transition-all duration-500 h-fit'
            />
          </div>
        </div>
      </section>

      <section className='relative w-full h-fit bg-[url(/images/courtyard-scaled.jpg)] bg-cover bg-center text-white text-left overflow-x-hidden overflow-y-hidden'>
        <div className='absolute inset-0 bg-black/50' />
        <div className='container py-12 md:py-24 lg:py-32 px-4 md:px-6 text-center mx-auto flex flex-col items-center justify-center h-full'>
          <h2 className='text-[26px] tracking-[1.3px] md:text-[30px] md:tracking-[1.5px] lg:text-[60px] lg:tracking-[3px] font-medium text-white uppercase z-1'>
            Explore the Details
          </h2>
          <p className='max-w-3xl mx-auto text-[20px] text-white leading-relaxed font-["Arapey"] font-semibold z-1'>
            Take a closer look at Kamilia’s interiors and thoughtful finishes.
          </p>
          <div className='text-right py-4 z-1'>
            <FadeInOnScroll direction='up'>
              <Link
                href='/residences/#features'
                className='inline-block text-white px-6 py-3 transition-colors uppercase bg-[#42a394] hover:bg-[#accfbe] text-[10px] tracking-[2px] font-semibold'
              >
                View features
              </Link>
            </FadeInOnScroll>
          </div>
        </div>
      </section>

      <RegisterFormInCommonPage />
    </main>
  );
}

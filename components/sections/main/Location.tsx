import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import FadeInOnScroll from '@/components/custom-ui/face-in-on-scroll';
import Image from 'next/image';

export default function Location() {
  return (
    <section className='py-16 lg:py-32 px-12 bg-[#93624f] text-white text-left border-t-6 lg:border-t-28 border-[#eda574] overflow-x-hidden'>
      <div className='max-w-[1360px] container mx-auto grid lg:grid-cols-2 lg:place-items-center gap-8 lg:gap-16'>
        <div>
          <FadeInOnScroll direction='right'>
            <Image
              src='/images/Aerial-Angle-Option-2.jpg'
              alt='Kamilia Langley Logo'
              width={2000}
              height={1183}
              className='object-cover transition-all duration-500 aspect-square w-[650px] h-fit'
            />
          </FadeInOnScroll>
        </div>
        <div className=''>
          <FadeInOnScroll direction='down'>
            <h2 className='text-[26px] lg:text-6xl tracking-[3px] font-medium md:mb-4 uppercase lg:leading-20'>
              Prime Location
            </h2>
            <h2 className='text-[26px] lg:text-6xl tracking-[3px] md:mb-8 uppercase lg:leading-20'>
              A Walkable City Awaits
            </h2>
          </FadeInOnScroll>
          <FadeInOnScroll direction='zoom' className='z-1'>
            <Separator
              className='my-4 md:my-8 md:mb-8 bg-white h-2 w-full'
              orientation='horizontal'
            />
          </FadeInOnScroll>
          <FadeInOnScroll direction='up'>
            <p className='mx-auto text-[20px] mb-4 md:mb-8 font-["Arapey"] font-medium'>
              Embrace a new way of living and invest in a promising future.
              Kamilia’s prime location is situated steps from the future Langley
              Skytrain station, making transportation effortless and convenient.
              Spanning over 16 km, the new Skytrain line will offer commuters
              fast connections to King George station in just 22 minutes and
              Downtown Vancouver in 59 minutes.
            </p>
            <Link
              href='/neighbourhood'
              className='border border-white p-0.5 inline-block w-fit'
            >
              <span className='border border-white/60 block w-fit px-5 py-2 hover:border-white transition-colors uppercase text-xs tracking-wide font-medium'>
                The Neighbourhood
              </span>
            </Link>
          </FadeInOnScroll>
        </div>
      </div>
    </section>
  );
}

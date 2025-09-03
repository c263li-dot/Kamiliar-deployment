import Image from 'next/image';
import Link from 'next/link';
import FadeInOnScroll from '@/components/custom-ui/face-in-on-scroll';
import { Separator } from '@/components/ui/separator';

export default function Amenities() {
  return (
    <section className='py-16 lg:py-32 px-12 bg-white text-[#42a394] text-left border-t-6 lg:border-t-28 border-[#eda574] overflow-x-hidden'>
      <div className='max-w-[1360px] container mx-auto grid lg:grid-cols-2 lg:place-items-center gap-8 lg:gap-16'>
        <div>
          <FadeInOnScroll direction='right'>
            <h2 className='text-[26px] lg:text-6xl tracking-[3px] font-medium md:mb-4 uppercase lg:leading-[84px]'>
              Modern comforts, just steps from home
            </h2>
            <Separator className='my-4 md:my-8 md:mb-8 w-full h-2 bg-[#42a394]' />
            <p className='mx-auto text-[20px] mb-4 md:mb-8 font-["Arapey"] font-medium'>
              At Kamilia, everyday living is elevated with thoughtfully curated
              amenities designed to bring ease, connection, and enjoyment to
              your lifestyle. Whether you’re hosting friends in the lounge,
              finding focus in the office hub, staying active in the fitness
              centre, or enjoying fresh air in the landscaped courtyard, you’ll
              find everything you need—right at your doorstep.
            </p>

            <div className='text-right'>
              <Link
                href='/amenities'
                className='inline-block text-white px-6 py-3 transition-colors uppercase bg-[#42a394] hover:bg-[#accfbe] text-[10px] tracking-[2px] font-semibold'
              >
                Amenities
              </Link>
            </div>
          </FadeInOnScroll>
        </div>
        <FadeInOnScroll direction='down'>
          <Image
            src='/images/Blossom-Living02.jpg'
            alt='Amenities'
            width={2000}
            height={1183}
            className='object-cover transition-all duration-500 h-fit border-l-4 md:border-l-8 border-[#93624f]'
          />
        </FadeInOnScroll>
      </div>
    </section>
  );
}

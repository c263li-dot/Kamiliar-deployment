import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';
import FadeInOnScroll from '@/components/custom-ui/face-in-on-scroll';

export default function Residences() {
  return (
    <section className='py-16 lg:py-32 px-12 text-center mx-auto bg-[#accfbe] text-white md:h-[1360px] overflow-x-hidden'>
      <div className='max-w-[1360px] container mx-auto h-[1060px]'>
        <FadeInOnScroll direction='right'>
          <h2 className='text-[26px] lg:text-6xl font-medium mb-4 uppercase text-left'>
            The Residences
          </h2>
        </FadeInOnScroll>

        <Separator className='my-8 mb-16 sm:mb-32 bg-white' />

        <div className='relative flex flex-col items-start lg:justify-center h-3/4'>
          <FadeInOnScroll direction='right' className='z-1'>
            <div className='bg-[#42a394] px-[80px] py-20 sm:py-30 w-full lg:w-fit text-white lg:max-w-[568px] text-left'>
              <h3 className='uppercase text-normal md:text-xl font-medium mb-8 tracking-[5px]'>
                Thoughtfully crafted
              </h3>
              <Separator className='my-8 bg-white' />
              <p className='max-w-3xl mx-auto text-xl mb-8 font-["Arapey"] font-medium'>
                Designed with a perfect balance of warmth and sophistication,
                Kamilia offers thoughtfully crafted interiors where clean lines
                and soft finishes create a sense of effortless elegance. Every
                space is designed for both style and functionality, with
                meticulous attention to detail.
              </p>
              <div className='text-right'>
                <Link
                  href='/residences'
                  className='border border-white p-0.5 inline-block w-fit'
                >
                  <span className='border border-white/60 block w-fit px-5 py-2 hover:border-white transition-colors uppercase text-xs tracking-wide font-medium'>
                    View Residences & Features
                  </span>
                </Link>
              </div>
            </div>
          </FadeInOnScroll>

          <div className='lg:absolute right-0 top-0 z-0'>
            <Image
              src='/images/Living-02.jpg'
              alt='living room photo'
              width={1024}
              height={768}
              className='object-contain w-full md:max-w-[1024px]'
            />
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import FadeInOnScroll from '@/components/custom-ui/face-in-on-scroll';

export default function Developer() {
  return (
    <section className='py-16 lg:py-32 px-12 bg-[#42a394] text-white text-left flex justify-center overflow-x-hidden'>
      <div className='max-w-[1360px] container gap-8 lg:gap-16'>
        <FadeInOnScroll direction='right'>
          <h2 className='text-[26px] lg:text-6xl tracking-[3px] font-medium md:mb-4 uppercase lg:leading-[84px]'>
            Developer
          </h2>
        </FadeInOnScroll>

        <FadeInOnScroll direction='zoom' className='z-1'>
          <Separator className='my-4 md:my-8 md:mb-8 w-full h-2 bg-white' />
        </FadeInOnScroll>
        <FadeInOnScroll direction='right'>
          <p className='mx-auto text-[20px] mb-4 md:mb-8 font-["Arapey"] font-medium'>
            Founded in 2015 by Anhui Jin Da Di Group, Kingdom Property
            Investment Ltd. (KPI) operates under the Canadian-based Kingdom
            Development Ltd. KPI excels in delivering high-quality construction
            management services, ensuring efficient project execution, optimized
            costs, and consistent client satisfaction.
          </p>
        </FadeInOnScroll>
        <FadeInOnScroll direction='left'>
          <div className='text-right'>
            <Link
              href='/developer'
              className='border border-white p-0.5 inline-block w-fit'
            >
              <span className='border border-white/60 block w-fit px-5 py-2 hover:border-white transition-colors uppercase text-xs tracking-wide font-medium'>
                Meet KPI
              </span>
            </Link>
          </div>
        </FadeInOnScroll>
      </div>
    </section>
  );
}

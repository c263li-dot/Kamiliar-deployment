import FadeInOnScroll from '@/components/custom-ui/face-in-on-scroll';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';
import Link from 'next/link';

export default function DeveloperPage() {
  return (
    <main className='flex min-h-screen flex-col items-center justify-between'>
      <section className='relative bg-[#93624f] w-full py-30 md:py-36 lg:py-58 h-[233px] md:h-[386px] lg:h-[538px] overflow-x-hidden overflow-y-hidden'>
        <FadeInOnScroll direction='right'>
          <div className='container px-6 md:px-18 text-left'>
            <h1 className='text-[40px] md:text-[120px] font-normal tracking-[2.4px] md:tracking-[7.2px] leading-tight mb-4 text-white uppercase z-1'>
              Developer
            </h1>
          </div>
        </FadeInOnScroll>
        <Separator className='my-4 md:my-6 md:mb-8 w-full h-2 bg-white ml-6 md:ml-18' />
      </section>

      <section className='w-full py-16 lg:py-32 bg-white text-[#42a394] text-left overflow-x-hidden'>
        <div className='max-w-[1360px] container mx-auto grid lg:grid-cols-2 lg:place-items-center gap-8 lg:gap-16 px-6'>
          <div>
            <FadeInOnScroll direction='right'>
              <Link
                href='https://kingdomproperty.ca'
                target='_blank'
                rel='noreferrer'
              >
                <div className='w-[200px]'>
                  <Image
                    src='/images/kingdom-logo.jpg'
                    alt='Developer'
                    width={300}
                    height={139}
                    className='object-cover transition-all duration-500 h-fit'
                  />
                </div>
                <p className='text-[20px] font-medium text-[#2f2f2f] font-["Arapey"] mb-4'>
                  Founded in 2015 by Anhui Jin Da Di Group, Kingdom Property
                  Investment Ltd. (KPI) operates under the Canadian-based
                  Kingdom Development Ltd. KPI excels in delivering high-quality
                  construction management services, ensuring efficient project
                  execution, optimized costs, and consistent client
                  satisfaction. With a focus on professionalism and quality, KPI
                  manages projects to meet and exceed expectations.
                </p>
              </Link>
            </FadeInOnScroll>
          </div>

          <div>
            <FadeInOnScroll direction='left'>
              <Link
                href='https://everprosper.com'
                target='_blank'
                rel='noreferrer'
              >
                <div className='w-[200px]'>
                  <Image
                    src='/images/logo-2-1-2-scaled.png'
                    alt='Developer'
                    width={300}
                    height={139}
                    className='object-cover transition-all duration-500 h-fit'
                  />
                </div>
                <p className='text-[20px] font-medium text-[#2f2f2f] font-["Arapey"] mb-4'>
                  EverProsper Development is a forward-thinking property
                  developer shaping residential and commercial spaces across
                  Greater Vancouver. Focused on sustainability, innovation, and
                  community, our projects combine exceptional design, quality
                  construction, and prime locations to create lasting value. At
                  EverProsper, we do not just construct buildings; we craft
                  environments that enrich lives.
                </p>
              </Link>
            </FadeInOnScroll>
          </div>
        </div>
      </section>
    </main>
  );
}

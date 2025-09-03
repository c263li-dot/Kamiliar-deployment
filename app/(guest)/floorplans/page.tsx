import FadeInOnScroll from '@/components/custom-ui/face-in-on-scroll';
import RegisterFormInCommonPage from '@/components/sections/common/RegisterForm';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';
import Link from 'next/link';

export default function FloorplansPage() {
  return (
    <main className='flex min-h-screen flex-col items-center'>
      <section className='relative bg-[#accfbe] w-full py-30 md:py-36 lg:py-58 h-[233px] md:h-[386px] lg:h-[538px] overflow-x-hidden overflow-y-hidden'>
        <FadeInOnScroll direction='right'>
          <div className='container px-6 md:px-18 text-left'>
            <h1 className='text-[40px] md:text-[120px] font-normal tracking-[2.4px] md:tracking-[7.2px] leading-tight mb-4 text-white uppercase z-1'>
              Floorplans
            </h1>
          </div>
        </FadeInOnScroll>
        <Separator className='my-4 md:my-6 md:mb-8 w-full h-2 bg-white ml-6 md:ml-18' />
      </section>

      <section className='w-full py-16 lg:py-32 bg-white text-[#42a394] text-center overflow-x-hidden'>
        <div className='max-w-[1360px] container mx-auto px-6 md:mb-32'>
          <FadeInOnScroll direction='down'>
            <h2 className='text-[40px] tracking-[1.3px] md:tracking-[1.5px] lg:text-[58px] lg:tracking-[3px] font-medium text-[#42a394] mb-8 uppercase'>
              Preview Our Units
            </h2>
          </FadeInOnScroll>
        </div>

        <div className='max-w-[1360px] container mx-auto px-6'>
          <div>
            <Carousel opts={{ loop: true }}>
              <CarouselContent>
                <CarouselItem>
                  <div className='md:flex w-full items-start justify-center'>
                    <div className='flex-2 text-left'>
                      <FadeInOnScroll direction='left'>
                        <h2 className='text-[26px] tracking-[1.3px] md:text-[30px] md:tracking-[1.5px] lg:text-[60px] lg:tracking-[3px] font-medium text-[#42a394] mb-8 uppercase'>
                          Unit A
                        </h2>
                      </FadeInOnScroll>
                      <h6 className='text-[12px] font-bold text-[#2f2f2f] tracking-widest uppercase mb-4'>
                        1 Bedroom + Flex + 1 Bath
                      </h6>
                      <FadeInOnScroll direction='up'>
                        <p className='text-[20px] font-medium text-[#2f2f2f] tracking-widest uppercase mb-4'>
                          Interior{' '}
                          <span className='font-["Arapey"] font-medium'>
                            {' '}
                            569 Sq.Ft.
                          </span>
                        </p>
                        <p className='text-[20px] font-medium text-[#2f2f2f] tracking-widest uppercase mb-4'>
                          Balcony{' '}
                          <span className='font-["Arapey"] font-medium'>
                            74 Sq.Ft.
                          </span>
                        </p>
                        <p className='text-[20px] font-medium text-[#2f2f2f] tracking-widest uppercase mb-4'>
                          Patio{' '}
                          <span className='font-["Arapey"] font-medium'>
                            230 Sq.Ft.
                          </span>
                        </p>
                        <Link
                          href='#register'
                          className='inline-block text-white px-6 py-3 transition-colors uppercase bg-[#42a394] hover:bg-[#accfbe] text-[10px] tracking-[2px] font-semibold'
                        >
                          Register For Full Layouts
                        </Link>
                      </FadeInOnScroll>
                    </div>
                    <div className='flex-3'>
                      <FadeInOnScroll direction='left'>
                        <Image
                          src='/images/Unit-A.jpg'
                          alt='Kamilia Langley'
                          width={400}
                          height={300}
                          className='w-full h-auto transition-transform duration-300 hover:scale-105'
                        />
                      </FadeInOnScroll>
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className='md:flex w-full items-start justify-center'>
                    <div className='flex-2 text-left'>
                      <FadeInOnScroll direction='left'>
                        <h2 className='text-[26px] tracking-[1.3px] md:text-[30px] md:tracking-[1.5px] lg:text-[60px] lg:tracking-[3px] font-medium text-[#42a394] mb-8 uppercase'>
                          Unit C1
                        </h2>
                      </FadeInOnScroll>
                      <h6 className='text-[12px] font-bold text-[#2f2f2f] tracking-widest uppercase mb-4'>
                        2 Bedroom + Flex + 2 Bath
                      </h6>
                      <FadeInOnScroll direction='up'>
                        <p className='text-[20px] font-medium text-[#2f2f2f] tracking-widest uppercase mb-4'>
                          Living Area{' '}
                          <span className='font-["Arapey"] font-medium'>
                            {' '}
                            790 Sq.Ft.
                          </span>
                        </p>
                        <p className='text-[20px] font-medium text-[#2f2f2f] tracking-widest uppercase mb-4'>
                          Balcony{' '}
                          <span className='font-["Arapey"] font-medium'>
                            40 Sq.Ft.
                          </span>
                        </p>
                        <Link
                          href='#register'
                          className='inline-block text-white px-6 py-3 transition-colors uppercase bg-[#42a394] hover:bg-[#accfbe] text-[10px] tracking-[2px] font-semibold'
                        >
                          Register For Full Layouts
                        </Link>
                      </FadeInOnScroll>
                    </div>
                    <div className='flex-3'>
                      <FadeInOnScroll direction='left'>
                        <Image
                          src='/images/unit-c1-scaled.jpg'
                          alt='Kamilia Langley'
                          width={400}
                          height={300}
                          className='w-full h-auto transition-transform duration-300 hover:scale-105'
                        />
                      </FadeInOnScroll>
                    </div>
                  </div>
                </CarouselItem>
                <CarouselItem>
                  <div className='md:flex w-full items-start justify-center'>
                    <div className='flex-2 text-left'>
                      <FadeInOnScroll direction='left'>
                        <h2 className='text-[26px] tracking-[1.3px] md:text-[30px] md:tracking-[1.5px] lg:text-[60px] lg:tracking-[3px] font-medium text-[#42a394] mb-8 uppercase'>
                          Unit C6A2
                        </h2>
                      </FadeInOnScroll>
                      <h6 className='text-[12px] font-bold text-[#2f2f2f] tracking-widest uppercase mb-4'>
                        2 Bedroom + Flex + 2 Bath
                      </h6>
                      <FadeInOnScroll direction='up'>
                        <p className='text-[20px] font-medium text-[#2f2f2f] tracking-widest uppercase mb-4'>
                          Living Area{' '}
                          <span className='font-["Arapey"] font-medium'>
                            {' '}
                            790 Sq.Ft.
                          </span>
                        </p>
                        <p className='text-[20px] font-medium text-[#2f2f2f] tracking-widest uppercase mb-4'>
                          Balcony{' '}
                          <span className='font-["Arapey"] font-medium'>
                            133 Sq.Ft.
                          </span>
                        </p>
                        <Link
                          href='#register'
                          className='inline-block text-white px-6 py-3 transition-colors uppercase bg-[#42a394] hover:bg-[#accfbe] text-[10px] tracking-[2px] font-semibold'
                        >
                          Register For Full Layouts
                        </Link>
                      </FadeInOnScroll>
                    </div>
                    <div className='flex-3'>
                      <FadeInOnScroll direction='left'>
                        <Image
                          src='/images/c6a2-scaled.jpg'
                          alt='Kamilia Langley'
                          width={400}
                          height={300}
                          className='w-full h-auto transition-transform duration-300 hover:scale-105'
                        />
                      </FadeInOnScroll>
                    </div>
                  </div>
                </CarouselItem>
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </div>
      </section>

      <RegisterFormInCommonPage />
    </main>
  );
}

import FadeInOnScroll from '@/components/custom-ui/face-in-on-scroll';
import RegisterPageForm from '@/components/sections/common/RegisterPageForm';
import { ChevronRightIcon } from 'lucide-react';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <main className='flex flex-col items-center'>
      <div className='relative bg-[#42a394] w-full h-[100px]' />

      <section className='w-full bg-white text-[#42a394] text-left overflow-x-hidden'>
        <div className='mx-auto grid lg:grid-cols-2 lg:place-items-center'>
          <div className='bg-[#accfbe] w-full h-full px-18 md:px-20 text-white py-20 md:py-26'>
            <FadeInOnScroll direction='up'>
              <h1 className='text-[40px] tracking-[2.4px] font-semibold lg:text-[120px] lg:tracking-[7.2px] lg:font-normal'>
                REGISTER <br /> TODAY
              </h1>
            </FadeInOnScroll>
            <FadeInOnScroll direction='down'>
              <p className='text-[20px] mb-12 font-["Arapey"] font-medium'>
                Register today to receive exclusive access, floorplans and
                pricing, and launch details.
              </p>
            </FadeInOnScroll>

            <div className='text-xl font-semibold text-[#42a394] font-serif tracking-widest'>
              SALES CENTRE – BY APPOINTMENT
            </div>
            <div className='text-[20px] font-semibold mt-4 text-[#42a394] font-["Arapey"] hover:underline underline-offset-2 decoration-1'>
              <Link
                href='https://www.google.com/maps/place/20500+56+Ave,+Langley,+BC+V3A+4G3/data=!4m2!3m1!1s0x5485cfd2b0540465:0x3d3be06a42c0ba7f?sa=X&ved=1t:242&ictx=111'
                target='_blank'
                rel='noreferrer'
              >
                20500 56 Avenue, Langley, BC <br /> V3A 4G3
              </Link>
            </div>

            <FadeInOnScroll
              direction='down'
              className='flex items-end justify-end w-full pt-16'
            >
              <div className='h-[75px] w-[75px] rounded-full border-1 border-[#42a394] flex items-center justify-center'>
                <ChevronRightIcon className='text-[#42a394] stroke-1 w-full h-full p-4' />
              </div>
            </FadeInOnScroll>
          </div>

          <RegisterPageForm />
        </div>
      </section>
    </main>
  );
}
